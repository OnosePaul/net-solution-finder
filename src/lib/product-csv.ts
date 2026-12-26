import type { Product } from '@/data/catalog-metadata';
import { mergedIntoProduct, stableProductKey } from '@/data/product-redirects';
import { parseProductPrice } from './product-price-edit';

/** Staff product CSV: one row per product, matched on the permanent product ID. */
export const CONTENT_COLUMNS = { best_for: 'bestFor', not_ideal_for: 'notIdealFor', before_you_buy: 'beforeYouBuy', problem_solved: 'problemSolved', who_its_for: 'whoFor', recommended_use: 'useCase', realistic_users: 'users', expected_coverage: 'coverage', power_input: 'voltage', specifications: 'specs', whats_included: 'inBox' } as const;
export const CSV_COLUMNS = ['id', 'name', 'brand', 'category', 'slug', 'sku', 'price', 'show_price', 'description', 'image_url', 'stock_status', 'noindex', 'redirect_to', ...Object.keys(CONTENT_COLUMNS) as (keyof typeof CONTENT_COLUMNS)[]] as const;
export type CsvColumn = (typeof CSV_COLUMNS)[number];
/** Identity columns come from the catalogue files; an import can read them but never change them. */
export const READ_ONLY_COLUMNS: readonly CsvColumn[] = ['brand', 'category', 'slug', 'sku'];
export const STOCK_STATUSES = ['in_stock', 'out_of_stock', 'on_request'] as const;
const SITE = 'https://wifistore.ng';

export type CsvProduct = Pick<Product, 'slug' | 'name' | 'brand' | 'category' | 'sku' | 'price' | 'discountPrice' | 'quoteOnly' | 'overview' | 'image'> & Partial<Pick<Product, (typeof CONTENT_COLUMNS)[keyof typeof CONTENT_COLUMNS]>>;
export type SavedEdit = { slug: string; price: number | null; hidden: boolean; note: string | null; content: unknown; show_price: boolean; noindex: boolean; redirect_to: string | null; stock_status: string | null };
export type ImportChange = { id: string; slug: string; name: string; fields: { column: CsvColumn; before: string; after: string }[]; next: SavedEdit };
export type ImportError = { line: number; id: string; message: string };
export type ImportPlan = { rows: number; columns: CsvColumn[]; changes: ImportChange[]; errors: ImportError[]; values: number; backupCsv: string };

/** The ID never changes, even when a product's address is renamed. */
export const productId = (slug: string) => stableProductKey(slug);

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = '', quoted = false;
  const src = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') { if (src[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const quote = (v: string) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
export const toCsv = (rows: string[][]) => `\uFEFF${rows.map((r) => r.map(quote).join(',')).join('\r\n')}\r\n`;

const asObject = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' && !Array.isArray(v) ? { ...(v as Record<string, unknown>) } : {});
const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const absolute = (src: string) => (src.startsWith('/') ? `${SITE}${src}` : src);
const standardPrice = (p: CsvProduct) => (p.quoteOnly ? 0 : (p.discountPrice ?? p.price));

/** Page edits saved for a product, falling back to edits saved under an address it replaced. */
export function savedContent(slug: string, edits: ReadonlyMap<string, SavedEdit>): Record<string, unknown> {
  const own = asObject(edits.get(slug)?.content);
  if (Object.keys(own).length) return own;
  for (const old of mergedIntoProduct(slug)) { const c = asObject(edits.get(old)?.content); if (Object.keys(c).length) return c; }
  return {};
}

/** What the store currently uses for each column. */
export function currentValues(p: CsvProduct, edit: SavedEdit | undefined, content: Record<string, unknown>): Record<CsvColumn, string> {
  const price = edit?.price ?? standardPrice(p);
  const extra = Object.fromEntries(Object.entries(CONTENT_COLUMNS).map(([column, key]) => {
    const value = content[key] ?? p[key];
    const encoded = Array.isArray(value) ? value.map((item) => typeof item === 'string' ? item : `${item.label}: ${item.value}`).join(' | ') : typeof value === 'string' ? value : '';
    return [column, encoded || 'n/a'];
  })) as Record<keyof typeof CONTENT_COLUMNS, string>;
  return {
    ...extra, id: productId(p.slug), name: text(content['name']) ?? p.name, brand: p.brand, category: p.category, slug: p.slug, sku: p.sku,
    price: price > 0 ? String(price) : '', show_price: String(edit?.show_price ?? true),
    description: text(content['overview']) ?? p.overview ?? '', image_url: absolute(text(content['image']) ?? p.image ?? ''),
    stock_status: edit?.stock_status ?? '', noindex: String(edit?.noindex ?? false), redirect_to: edit?.redirect_to ?? '',
  };
}

export function exportCsv(products: readonly CsvProduct[], edits: ReadonlyMap<string, SavedEdit>): string {
  return toCsv([[...CSV_COLUMNS], ...products.map((p) => { const v = currentValues(p, edits.get(p.slug), savedContent(p.slug, edits)); return CSV_COLUMNS.map((c) => v[c]); })]);
}

function yesNo(cell: string, fallback: boolean): boolean {
  const v = cell.toLowerCase();
  if (v === '') return fallback;
  if (['true', 'yes', 'y', '1'].includes(v)) return true;
  if (['false', 'no', 'n', '0'].includes(v)) return false;
  throw new Error('use true or false');
}

/** Works out what an import file would change. Nothing is saved here, and products are never created or deleted. */
export function planImport(csv: string, products: readonly CsvProduct[], edits: ReadonlyMap<string, SavedEdit>): ImportPlan {
  const errors: ImportError[] = [];
  const table = parseCsv(csv);
  const header = (table[0] ?? []).map((h) => h.trim().toLowerCase());
  const known = new Set<string>(CSV_COLUMNS);
  const columns = header.filter((h, i): h is CsvColumn => known.has(h) && header.indexOf(h) === i);
  header.forEach((h, i) => {
    if (h && !known.has(h)) errors.push({ line: 1, id: '', message: `Column "${h}" is not recognised and was ignored.` });
    else if (h && header.indexOf(h) !== i) errors.push({ line: 1, id: '', message: `Column "${h}" appears twice; only the first was used.` });
  });
  if (!columns.includes('id')) return { rows: 0, columns, changes: [], errors: [{ line: 1, id: '', message: 'The file needs an "id" column in its first row.' }], values: 0, backupCsv: '' };

  const byId = new Map(products.map((p) => [productId(p.slug), p]));
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const seen = new Set<string>();
  const planned: (ImportChange & { line: number; before: Record<CsvColumn, string> })[] = [];
  let rows = 0;

  table.slice(1).forEach((cells, index) => {
    const line = index + 2;
    if (cells.every((c) => !c.trim())) return;
    rows++;
    const cell = (c: CsvColumn) => (cells[header.indexOf(c)] ?? '').trim();
    const id = cell('id');
    const fail = (message: string) => { errors.push({ line, id, message }); };
    const p = byId.get(id);
    if (!id) return fail('This row has no product ID.');
    if (!p) return fail('No product has this ID. Imports never add new products.');
    if (seen.has(id)) return fail('This product ID appears more than once; only the first row was used.');
    seen.add(id);

    const edit = edits.get(p.slug);
    const inherited = savedContent(p.slug, edits);
    const before = currentValues(p, edit, inherited);
    const content = { ...inherited };
    const next: SavedEdit = { slug: p.slug, price: edit?.price ?? null, hidden: edit?.hidden ?? false, note: edit?.note ?? null, content, show_price: edit?.show_price ?? true, noindex: edit?.noindex ?? false, redirect_to: edit?.redirect_to ?? null, stock_status: edit?.stock_status ?? null };
    const problems: string[] = [];
    const page = (key: string, value: string, standard: string) => { if (!value || value === standard) delete content[key]; else content[key] = value; };

    for (const c of columns) {
      const v = cell(c);
      try {
        // A cell that already matches the store is left alone, so old values are never re-checked or rewritten.
        if (c === 'id' || v === before[c]) continue;
        if (c in CONTENT_COLUMNS) {
          if (!v) continue;
          const key = CONTENT_COLUMNS[c as keyof typeof CONTENT_COLUMNS];
          const hidden = v.toLowerCase() === 'n/a';
          if (c === 'specifications') {
            const rows = hidden ? [] : v.split(' | ').map((item) => {
              const colon = item.indexOf(':');
              const label = item.slice(0, colon).trim(), value = item.slice(colon + 1).trim();
              if (colon < 1 || !value) throw new Error('must use Label: Value for each item');
              return { label, value };
            });
            const existing = (inherited['specs'] ?? p.specs ?? []) as { label: string; value: string }[];
            content[key] = [...rows.filter((r) => r.label.toLowerCase() !== 'warranty' && r.value.toLowerCase() !== 'n/a' && r.label.toLowerCase() !== 'n/a'), ...existing.filter((r) => r.label.toLowerCase() === 'warranty')];
          } else if (['bestFor', 'notIdealFor', 'beforeYouBuy', 'inBox'].includes(key)) content[key] = hidden ? [] : v.split(' | ').filter((item) => item.trim().toLowerCase() !== 'n/a');
          else content[key] = hidden ? 'n/a' : v;
          continue;
        }
        if (READ_ONLY_COLUMNS.includes(c)) { if (v && v !== before[c]) throw new Error('cannot be changed by import'); }
        else if (c === 'name') { if (v.length > 200) throw new Error('is longer than 200 characters'); page('name', v, p.name); }
        else if (c === 'description') { if (v.length > 5000) throw new Error('is longer than 5,000 characters'); page('overview', v, p.overview ?? ''); }
        else if (c === 'image_url') {
          const src = v.startsWith(`${SITE}/`) ? v.slice(SITE.length) : v;
          if (src && !/^(https:\/\/|\/)\S+$/.test(src)) throw new Error('must be a link starting with https://');
          page('image', src, p.image ?? '');
        }
        else if (c === 'price') {
          const cleaned = v.replace(/[₦,\s]|NGN/gi, '');
          const typed = cleaned === '' ? null : Number(cleaned);
          next.price = typed === standardPrice(p) ? null : typed != null && typed === edit?.price ? typed : parseProductPrice(cleaned);
          if (next.price === standardPrice(p)) next.price = null;
        }
        else if (c === 'show_price') next.show_price = yesNo(v, true);
        else if (c === 'noindex') next.noindex = yesNo(v, false);
        else if (c === 'stock_status') {
          const s = v.toLowerCase().replace(/[\s-]+/g, '_');
          if (s && !(STOCK_STATUSES as readonly string[]).includes(s)) throw new Error(`must be blank or one of ${STOCK_STATUSES.join(', ')}`);
          next.stock_status = s || null;
        }
        else if (c === 'redirect_to') {
          const target = v.replace(/^https?:\/\/[^/]+/i, '').replace(/^\/?product\//, '').replace(/^\/+|\/+$/g, '');
          if (target && target === p.slug) throw new Error('cannot point to the same product');
          if (target && !bySlug.has(target)) throw new Error(`"${target}" is not the address of a product`);
          next.redirect_to = target || null;
        }
      } catch (e) { problems.push(`${c} ${e instanceof Error ? e.message.replace(/^Enter a price/, 'must be a price') : 'is not valid'}`); }
    }
    if (problems.length) return fail(`Row skipped: ${problems.join('; ')}.`);
    const after = currentValues(p, next, content);
    const fields = columns.filter((c) => before[c] !== after[c]).map((c) => ({ column: c, before: before[c], after: after[c] }));
    if (fields.length) planned.push({ id, slug: p.slug, name: p.name, fields, next, line, before });
  });

  // Every redirect must land on a page that stays where it is, so visitors only ever take one hop.
  const target = new Map<string, string>();
  for (const [slug, e] of edits) if (e.redirect_to) target.set(slug, e.redirect_to);
  for (const c of planned) { if (c.next.redirect_to) target.set(c.slug, c.next.redirect_to); else target.delete(c.slug); }
  const kept = planned.filter((c) => {
    const to = c.next.redirect_to;
    if (!to) return true;
    const pointing = [...target].find(([from, t]) => t === c.slug && from !== c.slug);
    const message = target.has(to) ? `Row skipped: "${to}" is itself redirected, which would take two hops.` : pointing ? `Row skipped: "${pointing[0]}" already redirects to this product, which would take two hops.` : '';
    if (message) errors.push({ line: c.line, id: c.id, message });
    return !message;
  });

  const backupColumns = columns.filter((c) => c === 'id' || !READ_ONLY_COLUMNS.includes(c));
  return {
    rows, columns, errors: errors.sort((a, b) => a.line - b.line),
    changes: kept.map(({ line: _line, before: _before, ...c }) => c),
    values: kept.reduce((n, c) => n + c.fields.length, 0),
    backupCsv: kept.length ? toCsv([backupColumns, ...kept.map((c) => backupColumns.map((col) => c.before[col]))]) : '',
  };
}
