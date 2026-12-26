import type { Product } from '@/data/catalog-metadata';
import { sanitizeContent } from './product-content';

/** Catalogue-builder phrasing that describes our own data, rewritten for customers. Staff/CSV content is never passed through this. */
const INTERNAL = /listing|via supplier|verified selling price|import error|\.\./i;
const RULES: [RegExp, string][] = [
  [/\s*\(stated in listing\)/gi, ''],
  [/^Stated in listing$/i, 'Yes'],
  [/\s+stated in listing/gi, ''],
  [/\s*\(manufacturer, via supplier\)/gi, ' (manufacturer)'],
  [/ via supplier/gi, ''],
  [/The listing is not proof that optional parts are included\./g, 'Optional parts are included only when confirmed in writing before payment.'],
  [/A verified selling price has not been supplied for (.+?)\. Request/g, 'The price for $1 is given on request. Request'],
  [/; this (?:listing|model) is quotation-only\./g, '.'],
  [/named in the listing/g, 'named in the product title'],
  [/whether this listing is/g, 'whether this is'],
  [/This listing is for /g, 'This product is '],
  [/; the removed port count was an import error, not a verified specification\./g, ' before payment.'],
  [/(?<!\.)\.\.(?!\.)/g, '.'],
];
export function cleanCustomerText(s: string): string {
  if (!s || !INTERNAL.test(s)) return s;
  return RULES.reduce((t, [re, to]) => t.replace(re, to), s);
}
const TEXT = ['benefit', 'overview', 'problemSolved', 'whoFor', 'useCase', 'users', 'coverage', 'powerBackup', 'voltage', 'warranty', 'delivery'] as const;
const LISTS = ['bestFor', 'notIdealFor', 'beforeYouBuy', 'inBox'] as const;
export function cleanProductCopy<P extends Product>(p: P): P {
  const out: Record<string, unknown> = { ...p };
  for (const k of TEXT) { const v = p[k]; if (typeof v === 'string') out[k] = cleanCustomerText(v); }
  for (const k of LISTS) out[k] = p[k].map(cleanCustomerText);
  out['specs'] = p.specs.map((s) => ({ label: cleanCustomerText(s.label), value: cleanCustomerText(s.value) }));
  out['faqs'] = p.faqs.map((f) => ({ q: cleanCustomerText(f.q), a: cleanCustomerText(f.a) }));
  return out as P;
}

const WIFI_SIM_CATEGORIES = new Set(['4g-routers', '5g-routers', 'wifi-routers', 'mifi', 'pocket-wifi', 'usb-modems', 'mesh-wifi', 'wifi-extenders', 'wifi-adapters', 'access-points', 'outdoor-access-points', 'outdoor-wireless', 'wifi-cameras', '4g-cctv-cameras']);
const WIFI_SIM_TAGS = new Set(['wifi', 'wifi5', 'wifi6', 'wifi7', 'sim', '4g', '5g', 'lte', 'pocket-wifi', 'wifi-camera']);
/** Speed and range estimates only make sense for wireless and SIM equipment. */
export const isWifiOrSim = (p: Pick<Product, 'category' | 'tags'>) => WIFI_SIM_CATEGORIES.has(p.category) || p.tags.some((t) => WIFI_SIM_TAGS.has(t));

const SOLAR_CATEGORIES = new Set(['charge-controllers', 'hybrid-inverters', 'mc4-connectors', 'mounting-structures']);
export const isSolarCategory = (slug: string) => slug.startsWith('solar-') || SOLAR_CATEGORIES.has(slug);
export const isSolar = (p: Pick<Product, 'category' | 'tags' | 'name'>) => isSolarCategory(p.category) || p.tags.includes('solar') || /\bsolar\b/i.test(p.name);

const POWER_ROWS = new Set(['Power input', 'Power backup']);
export const powerOnly = (rows: readonly (readonly [string, string])[]) => rows.length > 0 && rows.every(([k]) => POWER_ROWS.has(k));

/** Joins sentences without leaving "..", "?." or a missing full stop. */
export const sentence = (s: string) => { const t = s.trim().replace(/[.\s]+$/, ''); return t ? (/[!?]$/.test(t) ? t : `${t}.`) : ''; };
export function shortText(s: string, max = 160): string {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const first = t.match(/^.+?[.!?](?=\s)/)?.[0];
  if (first && first.length <= max && first.length >= 40) return first;
  return `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

type Imported = ReturnType<typeof sanitizeContent>;
const has = (v: unknown) => (Array.isArray(v) ? v.length > 0 : typeof v === 'string' && v.trim() !== '');
/** FAQ answers built only from the sections staff imported or wrote for this product. */
export function importedFaqs(p: Pick<Product, 'name' | 'category'>, c: Imported): { q: string; a: string }[] {
  const n = p.name, list = (v?: string[]) => (v ?? []).map(sentence).filter(Boolean).join(' ');
  const rows: [unknown, string, string][] = [
    [c.useCase, `What is ${n} used for?`, sentence(c.useCase ?? '')],
    [c.problemSolved, `What problem does ${n} solve?`, sentence(c.problemSolved ?? '')],
    [c.whoFor, `Who is ${n} for?`, sentence(c.whoFor ?? '')],
    [c.bestFor, `What is ${n} best for?`, list(c.bestFor)],
    [c.notIdealFor, `What is ${n} not ideal for?`, list(c.notIdealFor)],
    [c.beforeYouBuy, `What should I check before buying ${n}?`, list(c.beforeYouBuy)],
    [c.users, `How many users or devices can ${n} serve?`, sentence(c.users ?? '')],
    [c.coverage, ['inverters', 'hybrid-inverters'].includes(p.category) ? `How long can ${n} run?` : `What coverage can I expect from ${n}?`, sentence(c.coverage ?? '')],
    [c.voltage, `What power does ${n} need?`, sentence(c.voltage ?? '')],
    [c.specs, `What are the key specifications of ${n}?`, sentence((c.specs ?? []).slice(0, 6).map((s) => `${s.label}: ${s.value}`).join('; '))],
    [c.inBox, `What is included with ${n}?`, list(c.inBox)],
  ];
  const built = rows.filter(([v, , a]) => has(v) && a).map(([, q, a]) => ({ q, a }));
  return built.length ? built : [{ q: `What is ${n}?`, a: sentence(c.overview ?? '') }];
}
/** A product with an imported description uses it for the intro, meta description, card blurb and FAQs. */
export function withImportedCopy<P extends Product>(p: P, raw: unknown): P & { importedIntro?: boolean; summary?: string } {
  const c = sanitizeContent(raw);
  if (!has(c.overview)) return p;
  const blurb = has(c.benefit) ? c.benefit! : shortText(c.overview!);
  return { ...p, benefit: blurb, summary: blurb, importedIntro: !has(c.benefit), faqs: c.faqs?.length ? c.faqs : importedFaqs(p, c) };
}
/** Listing cards: only the blurb changes, so cards never carry page-only fields. */
export function withImportedBlurb<P extends Product>(p: P, raw: unknown): P & { summary?: string } {
  const c = sanitizeContent(raw);
  if (!has(c.overview)) return p;
  const blurb = has(c.benefit) ? c.benefit! : shortText(c.overview!);
  return { ...p, benefit: blurb, summary: blurb };
}
