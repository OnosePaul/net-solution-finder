import { expect, test } from 'bun:test';
import { products, productBySlug, formatNaira, effectivePrice } from './catalog';
import { applyOverrides, removeOverride } from '../lib/overrides';

test('indexed catalogue lookup preserves every existing product and unknown-slug behavior', () => {
  for (const product of products) expect(productBySlug(product.slug)).toBe(product);
  expect(productBySlug('performance-test-nonexistent')).toBeUndefined();
});

test('reused naira formatter retains rounded currency output', () => {
  expect(formatNaira(135000)).toBe('₦135,000');
  expect(formatNaira(6000000)).toBe('₦6,000,000');
});

test('indexed products still read current staff price overrides', () => {
  const product = productBySlug('tp-link-archer-ax55');
  if (!product) throw new Error('Product fixture missing');
  const original = effectivePrice(product);
  try {
    applyOverrides([{ slug: product.slug, price: 136000, hidden: false, note: null }]);
    expect(effectivePrice(productBySlug(product.slug))).toBe(136000);
  } finally {
    removeOverride(product.slug);
  }
  expect(effectivePrice(product)).toBe(original);
});