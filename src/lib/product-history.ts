/** Turns saved product change records into wording an admin can read. */
export type EditChange = { field: string; before: unknown; after: unknown };

const LABELS: Record<string, string> = {
  price: 'Dashboard price', hidden: 'Visibility', note: 'Staff note', show_price: 'Price display', noindex: 'Search engines', redirect_to: 'Redirect', stock_status: 'Stock status',
  name: 'Product name', image: 'Photo', videoUrl: 'Video link', overview: 'Overview', benefit: 'Main benefit',
  problemSolved: 'Problem solved', whoFor: 'Who it is for', useCase: 'Use case', users: 'Users', coverage: 'Coverage',
  powerBackup: 'Power backup', voltage: 'Voltage', warranty: 'Warranty', delivery: 'Delivery', installation: 'Installation',
  bestFor: 'Best for', notIdealFor: 'Not ideal for', beforeYouBuy: 'Before you buy', supportedNetworks: 'Supported networks',
  compatibleWith: 'Compatible with', inBox: 'In the box', requiredAccessories: 'Required accessories',
  recommendedAccessories: 'Recommended accessories', alternatives: 'Alternatives', relatedGuides: 'Related guides',
  tags: 'Tags', specs: 'Specifications', faqs: 'Questions and answers',
};

const key = (field: string) => field.replace(/^content\./, '');

export function fieldLabel(field: string): string {
  const k = key(field);
  return LABELS[k] ?? k;
}

const text = (v: unknown) => (typeof v === 'string' ? v : v == null ? '' : String(v));

export function formatValue(field: string, value: unknown): string {
  const k = key(field);
  if (k === 'hidden') return value === true ? 'Hidden from the store' : 'Shown on the store';
  if (k === 'show_price') return value === false ? 'Request price' : 'Price shown';
  if (k === 'noindex') return value === true ? 'Asked not to index' : 'Can be indexed';
  if (k === 'redirect_to' || k === 'stock_status') return typeof value === 'string' && value ? value : 'None';
  if (k === 'price') return typeof value === 'number' ? `₦${value.toLocaleString('en-NG')}` : 'Standard price';
  if (value == null || value === '') return k === 'note' ? 'None' : 'Original';
  if (Array.isArray(value)) {
    const lines = value.map((item) => {
      if (item && typeof item === 'object') {
        const o = item as Record<string, unknown>;
        if ('label' in o) return `${text(o['label'])}: ${text(o['value'])}`;
        if ('q' in o) return `${text(o['q'])} — ${text(o['a'])}`;
        return JSON.stringify(o);
      }
      return text(item);
    });
    return lines.length ? lines.join('\n') : 'Original';
  }
  if (typeof value === 'object') return JSON.stringify(value);
  return text(value);
}

export function parseChanges(raw: unknown): EditChange[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((c) => {
    if (!c || typeof c !== 'object') return [];
    const o = c as Record<string, unknown>;
    return typeof o['field'] === 'string' ? [{ field: o['field'], before: o['before'] ?? null, after: o['after'] ?? null }] : [];
  });
}

/** Search text made safe for a database filter: spaces match any characters. */
export function historySearchPattern(input: string): string | null {
  const cleaned = input.toLowerCase().replace(/[^a-z0-9@._\- ]/g, '').trim().replace(/\s+/g, '%');
  return cleaned.length >= 2 ? `%${cleaned}%` : null;
}
