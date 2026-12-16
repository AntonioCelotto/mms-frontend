const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const source = (path) => readFileSync(join(__dirname, "..", path), "utf8");
const syncSource = source("app-live-sync.js");

function harness({
  clock = { now: 100000 },
  storage = new Map(),
  held = new Set(),
  id = "operator-a",
  focused = true,
} = {}) {
  const events = {};
  const calls = [];
  const options = [{ value: "1" }];
  const picker = { options, add(option) { options.push(option); } };
  const tab = { clock, calls, options, redraws: 0, quoteUpdates: 0, pickerUpdates: 0, warningUpdates: 0, focused };
  tab.markers = { inventory: { id: 1 }, orders: { id: 1 }, tasks: { id: 1 }, quotes: { id: 1 } };
  const appState = { busy: false, currentView: "new-order", draftOrder: { client: "Bozza di Nicola" } };
  const document = {
    hidden: false,
    hasFocus: () => tab.focused,
    activeElement: { matches: () => true },
    addEventListener(name, callback) { events[name] = callback; },
    querySelectorAll: (selector) => selector === '[data-order-detail-material-field="inventory_item_id"]' ? [picker] : [],
  };
  const window = {
    mmsAuthProfile: { id, access_profile: "commerce" },
    addEventListener(name, callback) { events[name] = callback; },
    localStorage: { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) },
    navigator: { locks: { async request(key, options, callback) {
      assert.equal(options.ifAvailable, true);
      if (held.has(key)) return callback(null);
      held.add(key);
      try { return await callback({}); } finally { held.delete(key); }
    } } },
    mmsRefreshQuoteInventoryChoices() { tab.pickerUpdates += 1; },
    mmsRefreshMaterialAvailability() { tab.warningUpdates += 1; },
    async quoteDatabaseRefresh({ canApply, rerender }) {
      assert.equal(rerender, false);
      tab.quoteUpdates += 1;
      return !tab.quoteBusy && canApply();
    },
  };
  const context = {
    appState,
    appData: { inventory: [{ id: 1, name: "Vecchio", cost: 5 }], orders: [{ id: 1 }], orderTasks: {} },
    document,
    window,
    Date: { now: () => clock.now },
    Option: function (label, value) { this.label = label; this.value = value; },
    setInterval(callback) { tab.poll = callback; },
    setTimeout(callback) { callback(); },
    renderApp() { tab.redraws += 1; },
    console: { warn() {} },
    async fetch(path) {
      calls.push(path);
      if (tab.hold && path === tab.holdPath) await tab.hold;
      if (path === tab.failPath) return { ok: false, status: 503 };
      return {
        ok: true,
        json: async () => structuredClone(path === "/api/sync-state" ? tab.markers
          : path === "/api/inventory" ? { items: tab.items ?? [{ id: 1 }, { id: 2, name: "Nuovo", sku: "ART-2", cost: 10 }] }
          : { orders: [{ id: 1 }, { id: 2 }], inventory: [], orderTasks: { 2: [{ id: 9 }] } }),
      };
    },
  };
  Object.assign(tab, { context, events, document, window, appState });
  vm.runInNewContext(syncSource, context);
  return tab;
}

const settle = () => new Promise((resolve) => setImmediate(resolve));
const markerReads = (tab) => tab.calls.filter((path) => path === "/api/sync-state").length;
async function advance(tab, ms) { tab.clock.now += ms; await tab.poll(); }

test("foreground and profile changes respect a shared cooldown across tabs", async () => {
  const shared = { clock: { now: 100000 }, storage: new Map(), held: new Set() };
  const first = harness(shared);
  const second = harness(shared);
  await settle();
  assert.equal(markerReads(first) + markerReads(second), 1);
  assert.deepEqual([...shared.storage.values()], ["100000"]);
  const third = harness({ ...shared, id: "operator-b" });
  await settle();
  assert.equal(markerReads(third), 1, "other operators are independent");
  first.clock.now += 30000;
  first.document.hidden = true;
  second.focused = false;
  await Promise.all([first.poll(), second.poll()]);
  assert.equal(markerReads(first) + markerReads(second), 1);
  first.document.hidden = false;
  await first.events.visibilitychange();
  first.window.mmsAuthProfile = { ...first.window.mmsAuthProfile };
  await first.events["mms-auth-profile"]();
  await first.events.focus();
  assert.equal(markerReads(first) + markerReads(second), 2);
});

test("successful orders and quotes are not fetched again when inventory fails", async () => {
  const tab = harness();
  await settle();
  tab.markers = { ...tab.markers, orders: { id: 2 }, inventory: { id: 2 }, quotes: { id: 2 } };
  tab.failPath = "/api/inventory";
  await advance(tab, 30000);
  assert.equal(tab.context.appData.orders.length, 2);
  assert.equal(tab.context.appData.inventory[0].cost, 5);
  assert.equal(tab.quoteUpdates, 1);
  const attempts = tab.calls.length;
  await advance(tab, 30000);
  assert.equal(tab.calls.length, attempts, "failures do not retry immediately");
  tab.failPath = null;
  await advance(tab, 30000);
  assert.equal(tab.calls.filter((path) => path === "/api/bootstrap").length, 1);
  assert.equal(tab.quoteUpdates, 1);
  assert.equal(tab.context.appData.inventory[1].cost, 10);
  assert.equal(tab.options[1].value, "2");
  assert.equal(tab.pickerUpdates, 1);
  assert.equal(tab.warningUpdates, 1);
  assert.equal(tab.redraws, 0);
  assert.equal(tab.appState.draftOrder.client, "Bozza di Nicola");
});

test("updates the calendar when tasks change; quotes skipped during a save are retried", async () => {
  const tab = harness();
  await settle();
  tab.appState.currentView = "calendar";
  tab.document.activeElement = null;
  tab.window.mmsAuthProfile = { ...tab.window.mmsAuthProfile };
  tab.events["mms-auth-profile"]();
  tab.markers = { ...tab.markers, tasks: { id: 2 }, quotes: { id: 2 } };
  tab.quoteBusy = true;
  await advance(tab, 30000);
  assert.equal(tab.redraws, 1);
  assert.equal(tab.context.appData.orderTasks[2][0].id, 9);
  tab.appState.currentView = "quotes";
  tab.quoteBusy = false;
  await advance(tab, 30000);
  assert.equal(tab.redraws, 2);
  assert.equal(tab.quoteUpdates, 2);
});

test("in-flight updates from a signed-out profile are ignored", async () => {
  const tab = harness();
  await settle();
  let release;
  tab.hold = new Promise((resolve) => { release = resolve; });
  tab.holdPath = "/api/inventory";
  tab.markers.inventory = { id: 2 };
  const pending = advance(tab, 30000);
  await settle();
  assert.ok(tab.calls.includes(tab.holdPath));
  tab.window.mmsAuthProfile = null;
  tab.events["mms-auth-profile"]();
  release();
  await pending;
  assert.equal(tab.context.appData.inventory.length, 1);
  assert.equal(tab.pickerUpdates, 0);
});

test("unexpected empty inventory never replaces the visible catalog", async () => {
  const tab = harness();
  await settle();
  tab.markers.inventory = { id: 2 };
  tab.items = [];
  await advance(tab, 30000);
  assert.equal(tab.context.appData.inventory[0].cost, 5);
  assert.equal(tab.pickerUpdates, 0);
});

test("first focus catches up if the tab opened in the background", async () => {
  const tab = harness({ focused: false });
  assert.deepEqual(tab.calls, []);
  await advance(tab, 60000);
  tab.markers.orders = { id: 2 };
  tab.focused = true;
  await tab.events.focus();
  assert.equal(tab.context.appData.orders.length, 2);
  assert.equal(tab.context.appData.inventory[1].cost, 10);
  assert.equal(tab.redraws, 0);
  assert.equal(tab.calls.filter((path) => path === "/api/bootstrap").length, 1);
  await advance(tab, 30000);
  assert.equal(tab.calls.filter((path) => path === "/api/bootstrap").length, 1);
});

test("legacy startup modules remain callable but do not schedule extra reads", async () => {
  const calls = [];
  const context = {
    window: { setTimeout() { throw new Error("Unnecessary startup timer"); } },
    appState: { currentView: "dashboard" },
    appData: { orders: [], inventory: [] },
    refreshBootstrap() {},
    async fetch(path) {
      calls.push(path);
      return { ok: true, json: async () => ({ orders: [{ id: 2 }], items: [{ id: 4 }] }) };
    },
  };
  for (const script of ["app-empty-orders-stability.js", "app-inventory-empty-bootstrap-fix.js"]) {
    vm.runInNewContext(source(script), context);
  }
  assert.deepEqual(calls, []);
  await context.refreshBootstrap();
  assert.deepEqual(calls, ["/api/bootstrap"]);
  assert.equal(context.appData.orders[0].id, 2);
  assert.equal(typeof context.window.mmsRefreshDatabaseBackedState, "function");
});

test("the first bootstrap accepts an authorized empty archive without leaving fallback orders", async () => {
  const context = {
    appState: { selectedOrderId: 99 },
    appData: { orders: [{ id: 99 }] },
    fallbackAppData: { orders: [{ id: 99 }] },
    async fetch() { return { ok: true, json: async () => ({ orders: [], inventory: [{ id: 1 }] }) }; },
  };
  const app = source("app.js");
  vm.runInNewContext(app.slice(app.indexOf("async function refreshBootstrap()"), app.indexOf("async function saveDraftOrder()")), context);
  await context.refreshBootstrap();
  assert.equal(context.appData.orders.length, 0);
  assert.equal(context.appData.inventory.length, 1);
  assert.equal(context.appState.selectedOrderId, null);
});
