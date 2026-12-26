import { describe, expect, test } from 'bun:test';
import { exportCsv, parseCsv, planImport, productId, toCsv } from './product-csv';
import { resolveRedirect } from './product-flags';

const products = [
  { slug: 'router-a', name: 'Router A', brand: 'Acme', category: '4g-routers', sku: 'WS-A', price: 50000, overview: 'Standard text', image: '/img/a.webp' },
  { slug: 'router-b', name: 'Router B', brand: 'Acme', category: '4g-routers', sku: 'WS-B', price: 0, quoteOnly: true },
  { slug: 'router-c', name: 'Router C', brand: 'Acme', category: '4g-routers', sku: 'WS-C', price: 90000, discountPrice: 80000 },
];
const edit = (slug, extra = {}) => ({ slug, price: null, hidden: false, note: null, content: {}, show_price: true, noindex: false, redirect_to: null, stock_status: null, ...extra });
const none = new Map();
const csv = (...rows) => toCsv(rows);

describe('product CSV', () => {
  test('reads quoted cells, commas and line breaks', () => {
    expect(parseCsv('\uFEFFid,name\r\n1,"A ""big"", one\nhere"\r\n')).toEqual([['id', 'name'], ['1', 'A "big", one\nhere']]);
  });

  test('exports every product with the defaults: price shown, indexed, no redirect', () => {
    const rows = parseCsv(exportCsv(products, none));
    expect(rows[0]).toEqual(['id', 'name', 'brand', 'category', 'slug', 'sku', 'price', 'show_price', 'description', 'image_url', 'stock_status', 'noindex', 'redirect_to']);
    expect(rows).toHaveLength(4);
    expect(rows[1]).toEqual(['router-a', 'Router A', 'Acme', '4g-routers', 'router-a', 'WS-A', '50000', 'true', 'Standard text', 'https://wifistore.ng/img/a.webp', '', 'false', '']);
    expect(rows[2][6]).toBe('');
    expect(rows[3][6]).toBe('80000');
  });

  test('an unchanged export produces no changes', () => {
    const plan = planImport(exportCsv(products, none), products, none);
    expect(plan.changes).toEqual([]);
    expect(plan.errors).toEqual([]);
    expect(plan.rows).toBe(3);
  });

  test('updates only the columns and rows in the file', () => {
    const edits = new Map([['router-a', edit('router-a', { price: 60000, hidden: true, note: 'keep', content: { benefit: 'Kept' } })]]);
    const plan = planImport(csv(['id', 'show_price'], ['router-a', 'false']), products, edits);
    expect(plan.changes).toHaveLength(1);
    expect(plan.changes[0].fields).toEqual([{ column: 'show_price', before: 'true', after: 'false' }]);
    expect(plan.changes[0].next).toEqual(edit('router-a', { price: 60000, hidden: true, note: 'keep', content: { benefit: 'Kept' }, show_price: false }));
    expect(plan.values).toBe(1);
  });

  test('never creates products and skips rows with errors', () => {
    const plan = planImport(csv(['id', 'price', 'noindex', 'sku'], ['ghost', '5000', 'true', ''], ['router-a', 'cheap', 'true', 'WS-A'], ['router-c', '81000', 'maybe', 'WS-C'], ['router-b', '', '', 'CHANGED']), products, none);
    expect(plan.changes).toEqual([]);
    expect(plan.errors.map((e) => e.line)).toEqual([2, 3, 4, 5]);
    expect(plan.errors[0].message).toContain('never add new products');
    expect(plan.errors[3].message).toContain('sku cannot be changed');
  });

  test('prices round to the nearest 1,000 and a blank or standard price returns to standard', () => {
    const edits = new Map([['router-a', edit('router-a', { price: 60000 })]]);
    expect(planImport(csv(['id', 'price'], ['router-a', '₦61,400']), products, edits).changes[0].next.price).toBe(61000);
    expect(planImport(csv(['id', 'price'], ['router-a', '']), products, edits).changes[0].next.price).toBeNull();
    expect(planImport(csv(['id', 'price'], ['router-a', '50000']), products, edits).changes[0].next.price).toBeNull();
  });

  test('the backup holds the old values and importing it restores them', () => {
    const first = planImport(csv(['id', 'name', 'show_price', 'noindex', 'redirect_to'], ['router-a', 'New name', 'false', 'true', 'router-c']), products, none);
    expect(first.changes[0].fields.map((f) => f.column)).toEqual(['name', 'show_price', 'noindex', 'redirect_to']);
    expect(parseCsv(first.backupCsv)).toEqual([['id', 'name', 'show_price', 'noindex', 'redirect_to'], ['router-a', 'Router A', 'true', 'false', '']]);
    const saved = new Map([['router-a', first.changes[0].next]]);
    const restore = planImport(first.backupCsv, products, saved);
    expect(restore.changes[0].next).toEqual(edit('router-a'));
    expect(planImport(first.backupCsv, products, new Map([['router-a', restore.changes[0].next]])).changes).toEqual([]);
  });

  test('redirects must point to a real product and never chain', () => {
    const bad = planImport(csv(['id', 'redirect_to'], ['router-a', 'router-a'], ['router-b', 'nothing-here']), products, none);
    expect(bad.changes).toEqual([]);
    expect(bad.errors).toHaveLength(2);
    const chain = planImport(csv(['id', 'redirect_to'], ['router-a', 'router-b']), products, new Map([['router-b', edit('router-b', { redirect_to: 'router-c' })]]));
    expect(chain.changes).toEqual([]);
    expect(chain.errors[0].message).toContain('two hops');
    const reverse = planImport(csv(['id', 'redirect_to'], ['router-b', 'router-c']), products, new Map([['router-a', edit('router-a', { redirect_to: 'router-b' })]]));
    expect(reverse.changes).toEqual([]);
    expect(planImport(csv(['id', 'redirect_to'], ['router-a', 'https://wifistore.ng/product/router-c']), products, none).changes[0].next.redirect_to).toBe('router-c');
  });

  test('a renamed product keeps its ID', () => {
    expect(productId('tp-link-archer-mr600')).toBe('hexanet-4g-router-a12');
    expect(productId('router-a')).toBe('router-a');
  });

  test('redirects resolve to the final page in one hop and ignore loops', () => {
    const exists = (s) => ['a', 'b', 'c'].includes(s);
    expect(resolveRedirect('a', [{ slug: 'a', redirect_to: 'b' }, { slug: 'b', redirect_to: 'c' }], exists)).toBe('c');
    expect(resolveRedirect('a', [{ slug: 'a', redirect_to: 'b' }, { slug: 'b', redirect_to: 'a' }], exists)).toBeUndefined();
    expect(resolveRedirect('a', [{ slug: 'a', redirect_to: 'gone' }], exists)).toBeUndefined();
    expect(resolveRedirect('a', [], exists)).toBeUndefined();
  });
});
