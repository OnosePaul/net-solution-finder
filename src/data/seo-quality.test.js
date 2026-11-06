import { describe, test, expect } from 'bun:test';
import { products, productBySlug } from './catalog';
import { paginate, productStructuredData, productQuestions, publicationIssues, availability, withPrice, productEnquiry } from '../lib/seo-quality';
import { referralChannel } from '../lib/referral';
import { SITE_URL, pageHead } from '../components/page-bits';

const sample = products[0];
if (!sample) throw new Error('Catalogue fixture is missing');
const reviewed = { title: 'Reviewed model comparison', description: 'A meaningful comparison for a real customer need.', primary_question: 'Which model suits this requirement?', short_answer: 'These exact models suit different requirements; check the installation and compatibility conditions before buying.', conditions: 'Verify the hardware revision and connected equipment.', source_url: 'https://example.com/specification', reviewer: 'Test fixture reviewer', verified_on: '2026-10-19', distinct_value: true, editorial_review: true, technical_review: true, product_slugs: products.slice(0, 2).map(p => p.slug), kind: 'comparison' };
describe('Evidence-led SEO rules', () => {
  test('store search addresses prioritize wifistore.ng and preserve page paths', () => {
    expect(SITE_URL).toBe('https://wifistore.ng');
    const head = pageHead('Access points', 'Wireless access points', '/access-points?page=2');
    expect(head.links[0].href).toBe('https://wifistore.ng/access-points?page=2');
    expect(head.meta.find(m => m.property === 'og:url')?.content).toBe('https://wifistore.ng/access-points?page=2');
  });
  test('product enquiries include the exact product and page URL', () => {
    const message = productEnquiry({ name: 'Starlink Gen 3 Standard Kit', model: 'Gen3', sku: 'WS-STAR', slug: 'starlink-gen-3-standard-kit' }, 'https://wifistore.ng');
    expect(message).toContain('Starlink Gen 3 Standard Kit');
    expect(message).toContain('https://wifistore.ng/product/starlink-gen-3-standard-kit');
  });
  test('quotation-only products never publish a zero-price offer', () => {
    expect(productStructuredData({ ...sample, price: 0, quoteOnly: true }, 0, 'Routers', 'https://example.com/product')).not.toHaveProperty('offers');
  });
  test('unknown stock is not represented as in stock', () => {
    const p = { ...sample, countries: [], stock: undefined };
    expect(availability(p)).toBe('Request availability');
    const offer = productStructuredData(p, 650000, 'Routers', 'https://example.com/product').offers;
    expect(offer).not.toHaveProperty('availability');
    expect(offer.shippingDetails[0].deliveryTime.transitTime.maxValue).toBe(2);
    expect(offer.shippingDetails[1].deliveryTime.transitTime.maxValue).toBe(5);
  });
  test('48-hour defect reporting is not advertised as a universal two-day return window', () => {
    const policy = productStructuredData(sample, 650000, 'Routers', 'https://example.com/product').offers.hasMerchantReturnPolicy;
    expect(policy.merchantReturnLink).toBe('https://wifistore.ng/refund-policy');
    expect(policy).not.toHaveProperty('merchantReturnDays');
    expect(policy).not.toHaveProperty('returnPolicyCategory');
    expect(policy).not.toHaveProperty('returnFees');
  });
  test('delivery estimates are 1–2 days Lagos and 3–5 outside, without overlapping regions or invented fees', () => {
    const details = productStructuredData(sample, 650000, 'Routers', 'https://example.com/product').offers.shippingDetails;
    expect(details[0].shippingDestination.addressRegion).toEqual(['Lagos']);
    expect(details[1].shippingDestination.addressRegion).not.toContain('Lagos');
    expect(details[1].shippingDestination.addressRegion).toHaveLength(36);
    expect(details[0].deliveryTime.transitTime).toMatchObject({ minValue: 1, maxValue: 2 });
    expect(details[1].deliveryTime.transitTime).toMatchObject({ minValue: 3, maxValue: 5 });
    for (const detail of details) {
      expect(detail).not.toHaveProperty('shippingRate');
      expect(detail.deliveryTime).not.toHaveProperty('handlingTime');
    }
    for (const p of products) expect(p.delivery).toContain('outside Lagos: 3–5 working days');
  });
  test('hosted product photos are published as absolute image URLs', () => {
    const ld = productStructuredData({ ...sample, image: '/__l5e/assets-v1/abc/photo.webp' }, 650000, 'Routers', 'https://example.com/product');
    expect(ld.image).toEqual(['https://wifistore.ng/__l5e/assets-v1/abc/photo.webp']);
  });
  test('NGN offer and buying answer use the same effective price', () => {
    const p = withPrice({ ...sample, discountPrice: 12000, quoteOnly: false }, 650000);
    expect(p.discountPrice).toBeUndefined();
    expect(productStructuredData(p, p.price, 'Routers', 'https://example.com/product').offers).toMatchObject({ price: 650000, priceCurrency: 'NGN' });
    expect(productQuestions(p, p.price)[0].a).toContain('₦650,000');
  });
  test('pagination exposes distinct products instead of filter combinations', () => {
    const all = Array.from({ length: 50 }, (_, i) => i);
    expect(paginate(all, 1).items).toHaveLength(24);
    expect(paginate(all, 2).items[0]).toBe(24);
    expect(paginate(all, 3).items).toEqual([48,49]);
  });
  test('programmatic publishing requires technical and editorial review', () => {
    expect(publicationIssues(reviewed, products, '2026-10-19')).toEqual([]);
    expect(publicationIssues({ ...reviewed, technical_review: false }, products, '2026-10-19')).not.toEqual([]);
    expect(publicationIssues({ ...reviewed, editorial_review: false }, products, '2026-10-19')).not.toEqual([]);
  });
  test('comparisons reject repeats, missing products and future verification', () => {
    expect(publicationIssues({ ...reviewed, product_slugs: [sample.slug, sample.slug] }, products, '2026-10-19')).not.toEqual([]);
    expect(publicationIssues({ ...reviewed, product_slugs: [sample.slug, 'nonexistent-model'] }, products, '2026-10-19')).not.toEqual([]);
    expect(publicationIssues({ ...reviewed, verified_on: '2027-01-01' }, products, '2026-10-19')).not.toEqual([]);
  });
  test('AI referrals are classified separately without trusting lookalike domains', () => {
    expect(referralChannel('https://chatgpt.com/')).toBe('ai');
    expect(referralChannel('https://www.google.com/search?q=router')).toBe('search');
    expect(referralChannel('https://chatgpt.com.attacker.invalid/')).toBe('referral');
  });
});