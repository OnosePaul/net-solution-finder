import { expect, test } from 'bun:test';
import { products, productBySlug } from './catalog';
import { applyRouterContent, routerContent } from './router-content';
import { productCardSummary } from '../lib/product-card-summary';

test('editorial improvements cannot overwrite inventory identity, prices, photos or order keys', () => {
  for (const slug of Object.keys(routerContent)) {
    const p = productBySlug(slug);
    if (!p) throw new Error(`Missing ${slug}`);
    const original = { ...p, price: 987000, discountPrice: 654000, image: '/original.webp', stock: 3, countries: ['NG'], sku: 'original-order-key' };
    const updated = applyRouterContent(original);
    for (const key of ['slug', 'name', 'model', 'price', 'discountPrice', 'image', 'stock', 'countries', 'sku', 'quoteOnly']) expect(updated[key]).toEqual(original[key]);
  }
});

test('all seven existing router URLs and sell prices are retained', () => {
  const prices = { 'tp-link-archer-mr200': 87000, 'tp-link-archer-mr400': 26000, 'hexanet-4g-router-a12': 162000, 'huawei-b311': 31000, 'huawei-b311-221': 31000, 'huawei-b535': 63000, 'huawei-b535-232': 63000 };
  for (const [slug, price] of Object.entries(prices)) expect(productBySlug(slug)?.price).toBe(price);
  expect(productBySlug('tp-link-archer-mr600')).toBeUndefined();
});

test('no new duplicate slugs or invalid alternative references are introduced', () => {
  expect(new Set(products.map(p => p.slug)).size).toBe(products.length);
  for (const slug of Object.keys(routerContent)) for (const other of productBySlug(slug)?.alternatives ?? []) expect(productBySlug(other)).toBeDefined();
});

test('uncertain Huawei variants do not acquire exact bands or operator certification', () => {
  for (const slug of ['huawei-b311', 'huawei-b535', 'huawei-b311-221', 'huawei-b535-232']) {
    const p = productBySlug(slug);
    if (!p) throw new Error(`Missing ${slug}`);
    expect(p.supportedNetworks).toEqual([]);
    expect(p.labels).not.toContain('MTN-compatible');
    expect(p.labels).not.toContain('Airtel-compatible');
  }
});

test('card facts are selected from records and never inferred from a category', () => {
  expect(productCardSummary({ benefit: 'Existing fallback', specs: [{ label: 'WiFi', value: 'AC750' }, { label: 'Brand', value: 'TP-Link' }, { label: 'Ports', value: 'Awaiting verification' }] })).toBe('WiFi: AC750');
  expect(productCardSummary({ benefit: 'Existing fallback', specs: [{ label: 'Brand', value: 'TP-Link' }] })).toBe('Existing fallback');
});