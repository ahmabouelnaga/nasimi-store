/* Node tests for catalog normalization + cart revalidation. No dependencies.
   Loads js/core.js + js/cart.js in a vm with minimal browser mocks. */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');

function loadStore(cartSeed) {
  const store = { nasimi_cart: JSON.stringify(cartSeed || []) };
  const sandbox = {
    console,
    URLSearchParams,
    location: { search: '', hash: '', origin: 'https://example.test', pathname: '/' },
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
    },
    document: {
      createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }),
      createElementNS: () => ({ style: {}, setAttribute() {} }),
      createTextNode: (t) => ({ text: t }),
      querySelector: () => null,
      querySelectorAll: () => [],
      head: { appendChild() {} },
    },
  };
  sandbox.window = sandbox;
  sandbox.window.NASIMI_CONFIG = {
    whatsappNumber: '201500059484',
    sheetCsvUrl: '',
    productImages: { 7: ['images/bl/slmf-1.svg'] },
    priceOverrides: { 67: 1550 },
    currency: 'EGP',
  };
  vm.createContext(sandbox);
  for (const f of ['js/core.js', 'js/cart.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), sandbox, { filename: f });
  }
  return sandbox.window.NS;
}

const NS = loadStore();
const { normalize, truthy, toList } = NS._test;

test('truthy is case-insensitive and trims', () => {
  for (const v of ['yes', 'Yes', 'YES', ' y ', 'true', 'TRUE', '1', 'in stock']) {
    assert.strictEqual(truthy(v), true, v);
  }
  for (const v of ['no', 'No', 'false', '0', '', undefined, null]) {
    assert.strictEqual(truthy(v), false, String(v));
  }
});

test('normalize: Yes stock/power, category/duration variants, inference', () => {
  const p = normalize({
    id: ' 25 ', title: 'Adore - 1 Day - Aqua', brand: ' Adore ',
    category: 'colored', price: '360', colors: '', duration: '',
    power: 'Yes', image: '', stock: 'YES',
  }, 0);
  assert.strictEqual(p.id, '25');
  assert.strictEqual(p.brand, 'Adore');
  assert.strictEqual(p.category, 'Colored Lenses');
  assert.strictEqual(p.duration, '1 Day'); // inferred from title
  assert.deepStrictEqual([...p.colors], ['Aqua']); // inferred from title
  assert.strictEqual(p.power, true);
  assert.strictEqual(p.stock, true);
});

test('normalize: Gray -> Grey, yearly duration, config photo fallback', () => {
  const p = normalize({
    id: '7', title: 'Multi Focal', brand: 'Bausch & Lomb',
    category: 'Clear Lenses', price: '1,300', colors: 'Gray|gold',
    duration: 'yearly', power: 'yes', image: '', stock: 'yes',
  }, 0);
  assert.strictEqual(p.price, 1300);
  assert.deepStrictEqual([...p.colors], ['Grey', 'Gold']);
  assert.strictEqual(p.duration, 'Yearly');
  assert.strictEqual(p.image, 'images/bl/slmf-1.svg');
  assert.strictEqual(NS.isMultifocal(p), true);
});

test('normalize: owner-confirmed price override wins over sheet price', () => {
  const p = normalize({ id: '67', title: 'Bella - Elite - Sandy Grey', brand: 'Bella', category: 'Colored Lenses', price: '7750', stock: 'yes' }, 0);
  assert.strictEqual(p.price, 1550);
});

test('normalize: invalid rows are dropped, unsafe image URLs rejected', () => {
  assert.strictEqual(normalize({ id: '', title: 'X', price: '10' }, 0), null);
  assert.strictEqual(normalize({ id: '1', title: '', price: '10' }, 0), null);
  assert.strictEqual(normalize({ id: '1', title: 'X', price: '' }, 0), null);
  assert.strictEqual(normalize({ id: '1', title: 'X', price: '0' }, 0), null);
  assert.strictEqual(normalize({ id: '1', title: 'X', price: 'abc' }, 0), null);
  const p = normalize({
    id: '2', title: 'Y', brand: 'B', category: 'Clear Lenses', price: '10',
    colors: '', duration: '', power: 'no', image: 'javascript:alert(1)', stock: 'yes',
  }, 0);
  assert.strictEqual(p.image, '');
});

test('toList: dedupes IDs (first wins) and skips bad rows', () => {
  const csv = [
    'id,title,brand,category,price,colors,duration,power,image,stock',
    '1,First,Acuvue,Clear Lenses,100,,,yes,,yes',
    '1,Duplicate,Acuvue,Clear Lenses,200,,,yes,,yes',
    '2,,Acuvue,Clear Lenses,100,,,yes,,yes',
    '3,Third,Bella,Colored Lenses,300,Grey,,Yes,,Yes',
    ',,,,,,,,,',
  ].join('\n');
  const list = toList(csv);
  assert.strictEqual(list.length, 2);
  assert.strictEqual(list[0].title, 'First');
  assert.strictEqual(list[1].stock, true);
  assert.throws(() => toList('id,title,price\n,,'), /empty/);
  assert.throws(() => toList(''), /empty/);
});

test('optional per-product fields: toric/multifocal/sph range/add values', () => {
  const p = normalize({
    id: '9', title: 'Some Lens', brand: 'B', category: 'Clear Lenses',
    price: '500', colors: '', duration: 'Monthly', power: 'no', image: '',
    stock: 'yes', toric: 'yes', sph_min: '-8', sph_max: '0',
    cyl_values: '-0.75|-1.25', add_values: '+1.00|+1.50',
  }, 0);
  assert.strictEqual(NS.isToric(p), true); // field, not title
  assert.strictEqual(p.power, true); // toric implies power
  const sphs = NS.sphValues(p.brand, p);
  assert.ok(sphs.includes('-8.00'));
  assert.ok(!sphs.includes('+0.50'));
  assert.deepStrictEqual([...NS.cylValues(p)], ['-0.75', '-1.25']);
  assert.deepStrictEqual([...NS.addValues(p)], ['+1.00', '+1.50']);
});

test('cart revalidation: refresh price/title, drop missing/out-of-stock', () => {
  const ns = loadStore([
    { key: '1|null', id: '1', title: 'Old Name', brand: 'Acuvue', price: 100, qty: 2, specs: null, image: '' },
    { key: '2|null', id: '2', title: 'Gone', brand: 'Bella', price: 300, qty: 1, specs: null, image: '' },
    { key: '3|null', id: '3', title: 'Out', brand: 'Bella', price: 300, qty: 1, specs: null, image: '' },
  ]);
  ns.state.products = [
    { id: '1', title: 'New Name', brand: 'Acuvue', price: 150, stock: true, image: 'images/x.svg', power: false },
    { id: '3', title: 'Out', brand: 'Bella', price: 300, stock: false, image: '', power: false },
  ];
  const rev = ns.Cart.revalidate();
  assert.deepStrictEqual([...rev.removed].sort(), ['Gone', 'Out']);
  assert.deepStrictEqual([...rev.updated], ['New Name']);
  assert.strictEqual(ns.state.cart.length, 1);
  assert.strictEqual(ns.state.cart[0].price, 150);
  assert.strictEqual(ns.Cart.total(), 300);
  // Second run is a no-op.
  const rev2 = ns.Cart.revalidate();
  assert.strictEqual(rev2.removed.length + rev2.updated.length, 0);
});

test('cart lineInvalid: toric needs CYL/AX, multifocal needs ADD', () => {
  const ns = loadStore([]);
  ns.state.products = [
    { id: '5', title: 'Acuvue Oasys Toric', brand: 'Acuvue', price: 800, stock: true, power: true },
    { id: '7', title: 'Multi Focal', brand: 'Bausch & Lomb', price: 1300, stock: true, power: true },
    { id: '312', title: 'Lens Box', brand: 'Accessories', price: 100, stock: true, power: false },
  ];
  const toricBad = { id: '5', title: 'Acuvue Oasys Toric', brand: 'Acuvue', specs: { R: { sph: '-1.00' }, L: { sph: '-1.00' } } };
  const toricOk = { id: '5', title: 'Acuvue Oasys Toric', brand: 'Acuvue', specs: { R: { sph: '-1.00', cyl: '-0.75', ax: '90' }, L: { sph: '-1.00', cyl: '-0.75', ax: '90' } } };
  const mfBad = { id: '7', title: 'Multi Focal', brand: 'Bausch & Lomb', specs: { R: { sph: '-1.00' }, L: { sph: '-1.00' } } };
  const mfOk = { id: '7', title: 'Multi Focal', brand: 'Bausch & Lomb', specs: { R: { sph: '-1.00', add: '+1.50' }, L: { sph: '-1.00', add: '+1.50' } } };
  const noSpecsPower = { id: '5', title: 'Acuvue Oasys Toric', brand: 'Acuvue', specs: null };
  const accessory = { id: '312', title: 'Lens Box', brand: 'Accessories', specs: null };
  assert.strictEqual(ns.Cart.lineInvalid(toricBad), true);
  assert.strictEqual(ns.Cart.lineInvalid(toricOk), false);
  assert.strictEqual(ns.Cart.lineInvalid(mfBad), true);
  assert.strictEqual(ns.Cart.lineInvalid(mfOk), false);
  assert.strictEqual(ns.Cart.lineInvalid(noSpecsPower), true);
  assert.strictEqual(ns.Cart.lineInvalid(accessory), false);
});

test('fallback catalog parses to 317 valid products', () => {
  const csv = fs.readFileSync(path.join(root, 'products-fallback.csv'), 'utf8');
  const list = toList(csv);
  assert.strictEqual(list.length, 317);
  assert.ok(list.every((p) => p.id && p.title && p.price > 0));
});
