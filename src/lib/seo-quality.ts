import type { Product } from '@/data/catalog';
import type { Database } from '@/integrations/supabase/types';
import { shippingEstimates } from './commerce-policy';

export type Evidence = Database['public']['Tables']['product_evidence']['Row'];
export type SearchPage = Database['public']['Tables']['seo_pages']['Row'];
export const PAGE_SIZE = 24;
export function withPrice(p: Product, price?: number | null): Product {
  if (price == null) return p;
  const { discountPrice: _discount, ...rest } = p;
  return { ...rest, price };
}
/** Applies a staff price, or removes the price altogether when staff switched it off. */
export function withEdit(p: Product, edit?: { price?: number | null; show_price?: boolean | null } | null): Product {
  if (edit?.show_price !== false) return withPrice(p, edit?.price);
  const { discountPrice: _discount, ...rest } = p;
  // A hidden price cannot back a price claim, so the budget label goes with it.
  return { ...rest, price: 0, quoteOnly: true, priceHidden: true, labels: p.labels.filter((l) => l !== 'Best budget option') };
}
export function pageNumber(value: unknown) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 10000 ? n : 1;
}
export function paginate<T>(items: T[], page: number) {
  const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = Math.min(pageNumber(page), pages);
  return { items: items.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE), current, pages };
}
export function publicationIssues(page: Pick<SearchPage, 'title' | 'description' | 'primary_question' | 'short_answer' | 'conditions' | 'source_url' | 'reviewer' | 'verified_on' | 'distinct_value' | 'editorial_review' | 'technical_review' | 'product_slugs' | 'kind'>, catalogue: Product[], today = new Date().toISOString().slice(0, 10)) {
  const issues: string[] = [];
  if (page.title.trim().length < 5 || page.description.trim().length < 20) issues.push('Add a useful title and description');
  if (page.primary_question.trim().length < 10 || page.short_answer.trim().length < 40 || page.conditions.trim().length < 10) issues.push('Add the customer question, answer and limitations');
  if (!/^https:\/\//.test(page.source_url) || page.reviewer.trim().length < 2 || !page.verified_on || page.verified_on > today) issues.push('Add evidence, reviewer and a valid verification date');
  if (!page.distinct_value || !page.editorial_review || !page.technical_review) issues.push('Complete distinct-value, editorial and technical reviews');
  if (page.product_slugs.length < 2 || (page.kind === 'comparison' && page.product_slugs.length !== 2) || new Set(page.product_slugs).size !== page.product_slugs.length) issues.push('Select distinct products: exactly two for a comparison');
  if (page.product_slugs.some(slug => !catalogue.some(p => p.slug === slug))) issues.push('A selected product no longer exists');
  return issues;
}
export function verifiedEvidence(e?: Evidence | null) {
  return !!(e?.specification_source.startsWith('https://') && e.reviewer.trim() && e.verified_on && e.verified_on <= new Date().toISOString().slice(0, 10));
}
export function availability(p: Product, e?: Evidence | null, country = 'NG') {
  if (!p.countries.includes(country as Product['countries'][number])) return 'Request availability';
  if (p.stock != null) return p.stock > 0 ? 'In stock' : 'Out of stock';
  if (verifiedEvidence(e) && e?.supplier_confirmed_on && e.fulfilment === 'available_to_order') return 'Available to order';
  return 'Request availability';
}
export function productQuestions(p: Product, price: number, e?: Evidence | null) {
  const commercial = /how much|price|cost|deliver|stock|available|buy.*nigeria/i;
  const technical = p.faqs.filter(f => !commercial.test(f.q));
  if (!technical.length && p.icon === 'camera') technical.push(
    { q: `What do I need to record footage from ${p.name}?`, a: `Check the "Before you buy" notes: ${p.beforeYouBuy.join(' ')} Match the recorder or storage to the camera system, and size the hard drive to the number of cameras and days of recording you need.` },
    { q: `Does ${p.name} work during power cuts?`, a: 'Only if the camera, recorder, PoE switch and router are on backup power such as a UPS or inverter. Recording stops when any of them loses power.' },
    { q: `Can I view ${p.name} remotely?`, a: 'Remote viewing needs working internet at the site and the camera added to its compatible app or recorder. Local recording does not depend on the internet.' },
  );
  return [
    { q: `How much is ${p.name} in Nigeria?`, a: p.quoteOnly || price <= 0 ? 'Request a quotation for this exact model. Price, availability, warranty and delivery are confirmed on WhatsApp before payment.' : `The listed price for ${p.name} is ₦${price.toLocaleString('en-NG')}. Confirm availability, delivery and the final price before payment.` },
    ...(verifiedEvidence(e) && e?.primary_question && e.short_answer ? [{ q: e.primary_question, a: `${e.short_answer} ${e.conditions}` }] : []),
    ...technical,
    { q: `Can WiFi Store deliver ${p.name}?`, a: 'Send your country, city and exact model. Stock, delivery and any installation must be verified before an order is accepted.' },
  ];
}
export function productEnquiry(p: Pick<Product, 'name' | 'model' | 'sku' | 'slug'>, origin: string) {
  return `Hello WiFi Store, I have a question about ${p.name} (${p.model}, ${p.sku}). ${origin}/product/${p.slug}`;
}
/** Hosted (/__l5e/...) and site-relative photos become absolute wifistore.ng URLs; https URLs pass through. */
export function absoluteImage(src?: string) {
  if (!src) return undefined;
  if (src.startsWith('https://')) return src;
  if (src.startsWith('/')) return `https://wifistore.ng${src}`;
  return undefined;
}
export function productStructuredData(p: Product, price: number, category: string, url: string, e?: Evidence | null) {
  const status = availability(p, e);
  // Only verified states are declared. Unverified stock omits availability rather than claiming BackOrder;
  // BackOrder is reserved for supplier-confirmed "Available to order" evidence.
  const schemaStatus = status === 'In stock' ? 'https://schema.org/InStock' : status === 'Out of stock' ? 'https://schema.org/OutOfStock' : status === 'Available to order' ? 'https://schema.org/BackOrder' : undefined;
  const image = absoluteImage(p.image);
  const returnPolicy = {
    '@type': 'MerchantReturnPolicy', applicableCountry: 'NG',
    // Defect-only remedies and statutory rights are not a universal two-day return window.
    // Link the actual policy; omit unrepresentable/uncertain eligibility and fee promises.
    merchantReturnLink: 'https://wifistore.ng/refund-policy',
  };
  // Lagos 1-2 working days; rest of Nigeria 3-5 working days. Fee confirmed on WhatsApp.
  const shippingDetails = shippingEstimates();
  return {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, model: p.model, sku: p.sku,
    brand: { '@type': 'Brand', name: p.brand }, description: p.importedIntro ? p.overview : [p.benefit, p.overview].filter(Boolean).join(' '), category, url,
    additionalProperty: [...p.specs, ...(!p.specs.some((s) => s.label.toLowerCase() === 'warranty') && p.warranty ? [{ label: 'Warranty', value: p.warranty }] : []), ...([{ label: 'Best for', value: p.bestFor.join(' | ') }, { label: 'Not ideal for', value: p.notIdealFor.join(' | ') }, { label: 'Before you buy', value: p.beforeYouBuy.join(' | ') }, { label: 'Problem solved', value: p.problemSolved }, { label: "Who it's for", value: p.whoFor }, { label: 'Recommended use', value: p.useCase }, { label: 'Realistic users', value: p.users }, { label: ['inverters', 'hybrid-inverters'].includes(p.category) ? 'Estimated running time' : 'Expected coverage', value: p.coverage }, { label: 'Power input', value: p.voltage }, { label: 'What is included', value: p.inBox.join(' | ') }])].filter((s) => s.value?.trim() && s.value.trim() !== '—').map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
    ...(image ? { image: [image] } : {}),
    ...(verifiedEvidence(e) && e?.mpn ? { mpn: e.mpn } : {}),
    ...(verifiedEvidence(e) && e?.gtin && /^(\d{8}|\d{12}|\d{13}|\d{14})$/.test(e.gtin) ? { gtin: e.gtin } : {}),
    ...(!p.quoteOnly && price > 0 ? { offers: { '@type': 'Offer', priceCurrency: 'NGN', price, url, seller: { '@type': 'Organization', name: 'WiFi Store' }, ...(schemaStatus ? { availability: schemaStatus } : {}), hasMerchantReturnPolicy: returnPolicy, shippingDetails } } : {}),
  };
}