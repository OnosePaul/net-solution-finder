import { expect, test } from 'bun:test';
import { products, productBySlug } from './catalog';
import { cardData, visibleSelection, HOME_PRODUCT_SLUGS } from '../lib/catalogue-selection';

test('comparison responses contain at most 20 visible models and skip hidden models before the cap', () => {
  const rows = Array.from({ length: 100 }, (_, i) => ({ slug: `model-${i}` }));
  const result = visibleSelection(rows, new Set(['model-0', 'model-1']), 20);
  expect(result).toHaveLength(20);
  expect(result[0].slug).toBe('model-2');
  expect(result.at(-1).slug).toBe('model-21');
});

test('homepage selection preserves its 16 requested slugs and skips the existing missing model', () => {
  expect(HOME_PRODUCT_SLUGS).toHaveLength(16);
  expect(new Set(HOME_PRODUCT_SLUGS).size).toBe(16);
  expect(HOME_PRODUCT_SLUGS.filter(slug => !productBySlug(slug))).toEqual(['hexanet-5g-home-router']);
  expect(HOME_PRODUCT_SLUGS.flatMap(slug => productBySlug(slug) ? [cardData(productBySlug(slug))] : [])).toHaveLength(15);
  expect(products.length).toBeGreaterThan(HOME_PRODUCT_SLUGS.length);
});

test('card projection preserves exact identity, photo and pricing without transferring technical copy', () => {
  const product = productBySlug('tp-link-archer-ax55');
  if (!product) throw new Error('Missing model fixture');
  const card = cardData(product);
  expect(card.slug).toBe('tp-link-archer-ax55');
  expect(card.price).toBe(135000);
  expect(card.image).toBe(product.image);
  expect(card.benefit).toBe(product.benefit);
  expect('specs' in card).toBe(false);
  expect('faqs' in card).toBe(false);
});