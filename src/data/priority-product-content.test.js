import { test, expect } from 'bun:test';
import { productBySlug } from './catalog';
import { applyPriorityProductContent } from './priority-product-content';

test('small enrichment batch preserves existing prices, URLs, SKUs and photos', () => {
  for (const [slug, price] of [['fortinet-fortigate-90g-next-generation-firewall-ngfw', 3347000], ['synology-4-bay-diskstation-ds923-diskless', 1300000]]) {
    const p = productBySlug(slug);
    if (!p) throw new Error('Missing batch product');
    expect(p.price).toBe(price);
    const updated = applyPriorityProductContent(p);
    for (const key of ['price','slug','sku','image','countries','quoteOnly']) expect(updated[key]).toEqual(p[key]);
  }
});

test('DS923+ networking upgrade is optional rather than supplied 10GbE', () => {
  const p = productBySlug('synology-4-bay-diskstation-ds923-diskless');
  expect(p.specs.find(s => s.label === 'Ethernet')?.value).toBe('2 × 1GbE');
  expect(p.specs.find(s => s.label === 'Network upgrade')?.value).toContain('Optional');
});

test('FortiGate 90G is identified by model rather than generic NGFW', () => {
  expect(productBySlug('fortinet-fortigate-90g-next-generation-firewall-ngfw')?.model).toBe('FortiGate 90G');
});