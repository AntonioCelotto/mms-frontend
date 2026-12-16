const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const code = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
const material = (extra = {}) => ({ quantity: '2', source_type: 'mms', ...extra });
const selector = '[data-quote-inventory-pick]';
const searchSelector = '[data-quote-inventory-search]';

function fixture() {
  const search = { value: '', dataset: {}, closest: key => key === searchSelector ? search : cell };
  const status = {}, stock = {}, materialTotal = {}, articleTotal = {}, grandTotal = {};
  const summaryNodes = Object.fromEntries(['subtotal', 'discount', 'vat', 'total'].map(k => [k, {}]));
  const fields = Object.fromEntries(['material', 'product_code', 'price', 'quantity'].map(k => [k, {}]));
  const view = { querySelector: key => key === '[data-quote-grand-total]' ? grandTotal : key === '.quote-discount-summary'
    ? { querySelector: key => summaryNodes[key.match(/"(\w+)"/)[1]] } : null };
  const card = { querySelector: key => key === '[data-quote-article-total]' ? articleTotal : null };
  const row = { closest: key => key === '.quote-article' ? card : view,
    querySelector: key => key === '[data-quote-material-total]' ? materialTotal : key === '[data-quote-inventory-stock]' ? stock : fields[key.match(/"(\w+)"/)?.[1]] };
  const select = { value: '', options: [], dataset: { quoteInventoryPick: '0', quoteMaterialIndex: '0' },
    replaceChildren(...opts) { this.options = opts; }, closest: key => key === 'td' ? cell : row,
    addEventListener(_type, callback) { this.change = callback; }, focus() { this.focused = true; } };
  const cell = { querySelector: key => ({ [selector]: select, [searchSelector]: search,
    '[data-quote-inventory-stock]': stock, '[data-quote-inventory-result-status]': status })[key] };
  const listen = {};
  const appData = { inventory: Array.from({ length: 3465 }, (_, i) => ({
    id: i + 1, name: `Tessuto ${i + 1}`, sku: `MMS-${i + 1}`, retail_price: '19.50', available_quantity: 9, reserved_quantity: 2,
  })), clients: [] };
  Object.assign(appData.inventory[3464], { name: 'Caffè & cotone', supplier_material_code: 'FORN-UNICO' });
  const appState = { currentView: 'new-order', draftOrder: { client: 'Di prova' }, quoteDiscountDraft: {type: 'percentage', value: '10'},
    quoteArticles: [{name:'Articolo', quantity:'1', cost:'10', materials: Array.from({length:10}, () => material())}] };
  const syncVersions = [1, 2];
  const sandbox = { appData, appState, now: 100000,
    window: { addEventListener() {}, mmsAuthProfile: { id: 1, access_profile: "commerce" } }, console,
    Date: { now: () => sandbox.now },
    Option: class { constructor(text, value) { this.text = text; this.value = value; } },
    fetch: async target => ({ ok: true, json: async () => target === '/api/sync-state'
      ? { orders: { id: 1 }, tasks: { id: 1 }, inventory: { id: syncVersions.shift() || 2 } }
      : { items: sandbox.nextInventory || appData.inventory } }),
    document: { hidden: false, head: { appendChild() {} }, createElement: () => ({}),
      getElementById: () => null, querySelector: () => null,
      addEventListener(type, cb) { (listen[type] ||= []).push(cb); },
      querySelectorAll: key => key === selector || key === `section.view.active ${selector}` ? [select] : [] },
    renderCount: 0, attachEvents() {}, setFlashMessage() {}, setInterval: fn => { sandbox.syncTick = fn; },
    renderApp() { sandbox.renderCount++; },
  };
  const ctx=vm.createContext(sandbox);
  const load=name=>vm.runInContext(code(name),ctx);
  for (const n of ['app-quote-workspace.js','app-quote-inventory-picker.js','app-quote-inventory-search.js','app-discount-workflow.js']) load(n);
  ctx.attachQuoteEvents();
  const fire = (type,event) => listen[type]?.forEach(fn=>fn(event));
  const term = value => { search.value = value; fire('input',{target:search}); };
  return { ctx, sandbox, appState, appData, select, search, status, stock, materialTotal, articleTotal, grandTotal, summaryNodes, fields, term, fire, load };
}

test('3,465-item catalog is never copied into each row; search ranks exact SKU and includes remote-in-list items', () => {
  const f=fixture();
  const markup=f.ctx.renderQuoteMaterialRows(f.appState.quoteArticles[0],0);
  assert.equal((markup.match(/<option/g)||[]).length, 3 * f.appState.quoteArticles[0].materials.length); // Only two source choices and a placeholder per row before a search.
  f.term('tessuto');
  assert.equal(f.select.options.length,31);
  f.term('MMS-30');
  assert.equal(f.select.options[1].value,'30');
  f.term('CAFFE cotone');
  assert.deepEqual(f.select.options.map(o=>o.value),['','3465']);
  f.term('FORN-UNICO');
  assert.deepEqual(f.select.options.map(o=>o.value),['','3465']);
  f.term('nessun risultato presente');
  assert.equal(f.select.options.length,1);
  assert.match(f.status.textContent,/Nessun risultato/);
});

test('select updates the current row, stock, and discounted totals without a full render', () => {
  const f=fixture();
  f.term('MMS-3465');
  let prevented=false;
  f.fire('keydown',{target:f.search,key:'Enter',preventDefault(){prevented=true;}});
  assert.equal(prevented&&f.select.focused,true);
  f.select.value='3465';
  f.select.change({target:f.select});
  assert.equal(f.sandbox.renderCount,0);
  assert.equal(f.fields.material.value,'Caffè & cotone');
  assert.equal(f.fields.price.value,'19.50');
  assert.equal(f.fields.quantity.value,'2');
  assert.equal(f.appState.quoteArticles[0].materials[0].inventory_item_id,3465);
  assert.match(f.materialTotal.textContent,/39,00/);
  assert.match(f.articleTotal.textContent,/49,00/);
  assert.match(f.grandTotal.textContent,/53,80/);
  assert.match(f.summaryNodes.vat.textContent,/9,70/);
  assert.match(f.stock.innerHTML,/libero 7/);
  f.term('MMS-1');
  assert.equal(f.select.value,'3465');
});

test('catalog updates keep the search bounded and leave existing drafts and historical prices intact', async () => {
  const f=fixture();
  const draft=f.appState.quoteArticles[0];
  draft.materials[0]=material({ inventory_item_id:'99999', material:'Materiale storico', price:'25' });
  f.term('tessuto');
  assert.equal(f.select.value,'99999');
  assert.ok(f.select.options.find(o=>o.value==='99999')?.disabled);
  assert.equal(f.select.options.length,32);
  f.load('app-live-sync.js');
  await new Promise(setImmediate);
  f.sandbox.nextInventory=[...f.appData.inventory,{id:7000,name:'Nuovo materiale',sku:'NUOVO-CODICE'}];
  f.sandbox.now += 30000;
  await f.sandbox.syncTick();
  f.term('NUOVO-CODICE');
  assert.equal(f.select.options.at(-1).value,'7000');
  assert.equal(f.select.value,'99999');
  assert.equal(draft.materials[0].price,'25');
  assert.equal(f.sandbox.renderCount,0);
  draft.materials[0]=material({source_type:'cliente'});
  assert.doesNotMatch(f.ctx.renderQuoteMaterialRows({materials:[draft.materials[0]]},0),/data-quote-inventory-pick/);
});
