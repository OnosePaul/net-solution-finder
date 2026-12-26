import type { Product } from '@/data/catalog-metadata';

/** Product page fields staff can rewrite from the dashboard; commercial fields stay in price/hidden. */
export const TEXT_FIELDS = ['name', 'image', 'videoUrl', 'overview', 'benefit', 'problemSolved', 'whoFor', 'useCase', 'users', 'coverage', 'powerBackup', 'voltage', 'warranty', 'delivery'] as const;
export const LIST_FIELDS = ['bestFor', 'notIdealFor', 'beforeYouBuy', 'supportedNetworks', 'compatibleWith', 'inBox', 'requiredAccessories', 'recommendedAccessories', 'alternatives', 'relatedGuides', 'tags'] as const;
export const INSTALLATION = ['required', 'recommended', 'optional', 'not needed'] as const;

export type ProductContent = Partial<Pick<Product, (typeof TEXT_FIELDS)[number] | (typeof LIST_FIELDS)[number] | 'installation' | 'specs' | 'faqs'>>;

const str = (v: unknown, max = 5000) => (typeof v === 'string' ? v.trim().slice(0, max) : undefined);
const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => str(x, 500)).filter((x): x is string => !!x).slice(0, 50) : undefined);

/** Keeps only known, well-formed fields so a bad saved row can never break a product page. */
export function sanitizeContent(raw: unknown): ProductContent {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const r = raw as Record<string, unknown>, out: Record<string, unknown> = {};
  for (const k of TEXT_FIELDS) { const v = str(r[k]); if (v) out[k] = v.toLowerCase() === 'n/a' ? '' : v; }
  for (const k of LIST_FIELDS) { const v = list(r[k]); if (v) out[k] = v; }
  if (typeof r['installation'] === 'string' && (INSTALLATION as readonly string[]).includes(r['installation'])) out['installation'] = r['installation'];
  if (Array.isArray(r['specs'])) out['specs'] = r['specs'].flatMap((s) => { const label = str(s?.label, 200), value = str(s?.value, 1000); return label && value ? [{ label, value }] : []; }).slice(0, 80);
  if (Array.isArray(r['faqs'])) out['faqs'] = r['faqs'].flatMap((f) => { const q = str(f?.q, 500), a = str(f?.a, 3000); return q && a ? [{ q, a }] : []; }).slice(0, 30);
  return out as ProductContent;
}

export function applyContent<P extends Product>(p: P, raw: unknown): P {
  return { ...p, ...sanitizeContent(raw) };
}
