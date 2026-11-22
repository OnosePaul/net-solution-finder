import { test, expect } from 'bun:test';
import { products, productBySlug, categoryBySlug } from './catalog';
import { applyTargetedProductContent, targetedProductContent } from './targeted-product-content';
import { targetedProductMeta, targetedPages } from './targeted-page-content';
import { targetedVerificationIssues } from './targeted-product-verification';
import { productStructuredData } from '../lib/seo-quality';
import { solutions } from './solutions';
import { mifiPortCorrections, applyMifiPortCorrection } from './targeted-mifi-corrections';

const expectedPrices = {
  'synology-4-bay-diskstation-ds923-diskless': 1300000,
  'bread-3-5-kva-24v-hybrid-solar-inverter': 280000,
  'draytek-v2928be-k': 779000,
  'unicron-2-kva-12v-hybrid-solar-inverter': 180000,
};

test('five portable records omit invented model-number port counts and preserve commerce', () => {
  expect(Object.keys(mifiPortCorrections)).toHaveLength(5);
  for (const slug of Object.keys(mifiPortCorrections)) {
    const p = productBySlug(slug);
    if (!p) throw new Error('Missing existing portable product');
    expect(p.specs.find(s => s.label === 'Ports')).toBeUndefined();
    const updated = applyMifiPortCorrection(p);
    for (const key of ['slug','sku','name','model','price','stock','image','category','countries']) expect(updated[key]).toEqual(p[key]);
  }
});

test('targeted patches cannot alter product identity, commerce or relationships', () => {
  const allowed = new Set(['benefit','overview','problemSolved','whoFor','bestFor','notIdealFor','beforeYouBuy','users','coverage','powerBackup','supportedNetworks','compatibleWith','voltage','useCase','specs','inBox','faqs']);
  for (const [slug, copy] of Object.entries(targetedProductContent)) {
    const original = productBySlug(slug);
    if (!original) throw new Error(`Missing existing record: ${slug}`);
    expect(Object.keys(copy).every(key => allowed.has(key))).toBe(true);
    const result = applyTargetedProductContent(original);
    for (const key of ['slug','sku','model','name','price','discountPrice','quoteOnly','stock','image','countries','category','alsoIn','requiredAccessories','recommendedAccessories','alternatives','installation','warranty','delivery']) expect(result[key]).toEqual(original[key]);
  }
});

test('all four existing prices are retained in catalogue and Product offers', () => {
  for (const [slug, price] of Object.entries(expectedPrices)) {
    const p = productBySlug(slug);
    if (!p) throw new Error('Missing existing product');
    expect(p.price).toBe(price);
    const schema = productStructuredData(p, p.discountPrice ?? p.price, p.category, `https://wifistore.ng/product/${slug}`);
    expect(schema.offers?.price).toBe(price);
    expect(schema.offers?.priceCurrency).toBe('NGN');
  }
});

test('unknown stock never becomes a fabricated availability or review', () => {
  for (const slug of Object.keys(expectedPrices)) {
    const p = productBySlug(slug);
    if (!p) throw new Error('Missing product');
    const schema = productStructuredData(p, p.price, p.category, `https://wifistore.ng/product/${slug}`);
    expect(p.stock).toBeUndefined();
    expect(schema.offers?.availability).toBeUndefined();
    expect(schema).not.toHaveProperty('aggregateRating');
    expect(schema).not.toHaveProperty('review');
  }
});

test('Product schema image is the unchanged product photo or omitted, never a replacement', () => {
  for (const slug of Object.keys(expectedPrices)) {
    const p = productBySlug(slug);
    if (!p) throw new Error('Missing product');
    const schema = productStructuredData(p, p.price, p.category, `https://wifistore.ng/product/${slug}`);
    expect(schema.image).toEqual(p.image ? [p.image.startsWith('https://') ? p.image : `https://wifistore.ng${p.image}`] : undefined);
  }
});

test('unverified inverter models remain internally flagged rather than receiving another model identity', () => {
  expect(targetedVerificationIssues['bread-3-5-kva-24v-hybrid-solar-inverter'].status).toBe('needs_exact_model_documentation');
  expect(targetedVerificationIssues['unicron-2-kva-12v-hybrid-solar-inverter'].status).toBe('needs_exact_model_documentation');
  expect(productBySlug('unicron-2-kva-12v-hybrid-solar-inverter')?.model).toBe('2 kVA 12V Hybrid Solar Inverter');
  expect(targetedProductMeta['bread-3-5-kva-24v-hybrid-solar-inverter']?.sources).toEqual([]);
});

test('contextual editorial links reference existing catalogue or service URLs', () => {
  for (const entry of [...Object.values(targetedPages), ...Object.values(targetedProductMeta)]) {
    for (const link of entry.links) {
      const path = link.path;
      const valid = !!categoryBySlug(path.slice(1)) || ['/installation-services','/business-enquiries','/brands/huawei'].includes(path) || solutions.some(s => path === `/solutions/${s.slug}`) || products.some(p => path === `/product/${p.slug}`);
      expect(valid).toBe(true);
    }
  }
});