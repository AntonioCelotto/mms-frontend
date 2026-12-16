(function () {
  const INTERVAL_MS = 30000;
  const MAX_RETRY_MS = 120000;
  let previous = null;
  let scope = "";
  let generation = 0;
  let profileStarted = 0;
  let initialCatchup = false;
  let nextPoll = 0;
  let retryMs = INTERVAL_MS;
  let running = false;
  let pendingRender = false;

  function profileScope() {
    const profile = window.mmsAuthProfile;
    const id = profile?.auth_user_id || profile?.id;
    return id ? JSON.stringify([id, profile.access_profile]) : "";
  }

  function isForeground() {
    return !document.hidden && (typeof document.hasFocus !== "function" || document.hasFocus());
  }

  function reservePoll(key) {
    // Share timing only. Each tab still fetches and applies its own authorized data.
    const now = Date.now();
    try {
      const last = Number(window.localStorage.getItem(key));
      if (last > 0 && last <= now && now - last < INTERVAL_MS) {
        if (!previous) initialCatchup = true;
        nextPoll = last + INTERVAL_MS;
        return false;
      }
      window.localStorage.setItem(key, String(now));
    } catch {
      // Private/storage-limited browsers still have the in-tab throttle.
    }
    nextPoll = now + INTERVAL_MS;
    return true;
  }

  async function read(path) {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) throw new Error(`Sincronizzazione ${path}: HTTP ${response.status}`);
    return response.json();
  }

  function changed(next, key) {
    return JSON.stringify(previous?.[key] || null) !== JSON.stringify(next?.[key] || null);
  }

  function canRender() {
    if (!scope || appState.busy || !isForeground()) return false;
    if (["new-order", "order-create", "order-detail", "quote"].includes(appState.currentView)) return false;
    const active = document.activeElement;
    return !active?.matches?.("input, textarea, select, [contenteditable]");
  }

  function renderWhenSafe() {
    if (canRender()) {
      pendingRender = false;
      renderApp();
    } else {
      pendingRender = true;
    }
  }

  function refreshMaterialChoices() {
    // Update existing selectors in place; text fields and the draft stay intact.
    const items = Array.isArray(appData.inventory) ? appData.inventory : [];
    window.mmsRefreshQuoteInventoryChoices?.();
    document.querySelectorAll('[data-order-detail-material-field="inventory_item_id"]').forEach((select) => {
      const known = new Set(Array.from(select.options).map((option) => option.value));
      items.forEach((item) => {
        const value = String(item.id || "");
        if (value && !known.has(value)) select.add(new Option(`${item.name || item.product || "Elemento"} - ${item.sku || item.mms_code || ""}`, value));
      });
    });
    if (typeof window.mmsRefreshMaterialAvailability === "function") window.mmsRefreshMaterialAvailability();
  }

  async function synchronize(next, isCurrent) {
    if (!next?.orders || !next?.tasks) throw new Error("Versione dati gestionale non valida");
    if (!previous) {
      if (!initialCatchup && Date.now() - profileStarted < INTERVAL_MS) {
        previous = next;
        return;
      }
      // When the first probe was deferred, the startup data may already be stale.
      previous = {};
    }

    const jobs = [];
    const affectedViews = new Set();
    const canApply = () => isCurrent() && !appState.busy;
    if (changed(next, "orders") || changed(next, "tasks")) jobs.push((async () => {
      const payload = await read("/api/bootstrap");
      if (!canApply()) return;
      if (!Array.isArray(payload.orders)) throw new Error("Archivio ordini non valido");
      appData = { ...appData, ...payload, inventory: appData.inventory };
      previous.orders = next.orders;
      previous.tasks = next.tasks;
      affectedViews.add("calendar").add("orders");
      if (typeof invalidateOrderPhotoGalleries === "function") await invalidateOrderPhotoGalleries();
    })());
    if (changed(next, "inventory") && next.inventory) jobs.push((async () => {
      const payload = await read("/api/inventory");
      if (!canApply()) return;
      if (!Array.isArray(payload.items)) throw new Error("Magazzino non valido");
      if (!payload.items.length && appData.inventory?.length) throw new Error("Magazzino vuoto inatteso: dati precedenti conservati");
      appData.inventory = payload.items;
      previous.inventory = next.inventory;
      affectedViews.add("inventory");
      refreshMaterialChoices();
    })());
    if (changed(next, "quotes") && next.quotes && typeof window.quoteDatabaseRefresh === "function") jobs.push((async () => {
      const applied = await window.quoteDatabaseRefresh({ canApply, rerender: false });
      if (applied && isCurrent()) {
        previous.quotes = next.quotes;
        affectedViews.add("quotes");
      }
    })());
    const results = await Promise.allSettled(jobs);
    if (!isCurrent()) return;
    if (affectedViews.has(appState.currentView)) renderWhenSafe();
    const failed = results.filter((result) => result.status === "rejected");
    if (failed.length) throw new AggregateError(failed.map((result) => result.reason), "Aggiornamento incompleto");
  }

  async function tick() {
    if (running || !scope || !isForeground() || appState.busy || Date.now() < nextPoll) return;
    running = true;
    const activeScope = scope;
    const activeGeneration = generation;
    const isCurrent = () => activeGeneration === generation && activeScope === profileScope();
    const key = `mms-live-sync:${activeScope}`;
    const poll = async () => {
      if (!isCurrent() || !isForeground() || !reservePoll(key)) return;
      const next = await read("/api/sync-state");
      if (!isCurrent() || appState.busy) return;
      await synchronize(next, isCurrent);
      if (!isCurrent()) return;
      retryMs = INTERVAL_MS;
      if (pendingRender && canRender()) renderWhenSafe();
    };
    try {
      if (window.navigator?.locks?.request) {
        await window.navigator.locks.request(key, { ifAvailable: true }, (lock) => {
          if (lock) return poll();
          if (!previous && isCurrent()) initialCatchup = true;
        });
      } else {
        await poll();
      }
    } catch (error) {
      if (!isCurrent()) return;
      retryMs = Math.min(retryMs * 2, MAX_RETRY_MS);
      nextPoll = Date.now() + retryMs;
      console.warn("Aggiornamento tra operatori non disponibile", error);
    } finally {
      running = false;
    }
  }

  document.addEventListener("visibilitychange", tick);
  document.addEventListener("focusout", () => { if (pendingRender) setTimeout(() => { if (canRender()) renderWhenSafe(); }, 0); });
  window.addEventListener("focus", tick);
  function onProfile() {
    const nextScope = profileScope();
    if (scope === nextScope) return;
    scope = nextScope;
    generation += 1;
    profileStarted = Date.now();
    initialCatchup = !isForeground();
    previous = null;
    pendingRender = false;
    nextPoll = 0;
    retryMs = INTERVAL_MS;
    tick();
  }
  window.addEventListener("mms-auth-profile", onProfile);
  setInterval(tick, 5000);
  onProfile();
})();
