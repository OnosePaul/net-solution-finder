import type { Database } from '@/integrations/supabase/types';
import { readAllRows } from './paged-read';
export async function publicCatalogueClient() {
  const { createClient } = await import('@supabase/supabase-js');
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('Public catalogue configuration is unavailable');
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key);
      return fetch(input, { ...init, headers });
    } },
  });
  return client;
}

const COLUMNS = 'slug,price,hidden,content,show_price,noindex,redirect_to';
/** A redirected product leaves every listing, exactly like a hidden one. */
const listed = <T extends { hidden: boolean; redirect_to: string | null }>(rows: T[] | null) => (rows ?? []).map(o => ({ ...o, hidden: o.hidden || !!o.redirect_to }));

type Client = Awaited<ReturnType<typeof publicCatalogueClient>>;
/** Every saved product change, read in pages: one request stops at 1,000 rows. */
const allOverrides = (client: Client) => readAllRows((from, to) => client.from('product_overrides').select(COLUMNS, { count: 'exact' }).order('slug').range(from, to));
const FAILED = 'Catalogue updates could not be loaded. Please retry.';

export async function readPublicOverrides() {
  const client = await publicCatalogueClient();
  const data = await allOverrides(client).catch(() => { throw new Error(FAILED); });
  return { overrides: listed(data) };
}

export async function readPublicCatalogueState() {
  const client = await publicCatalogueClient();
  const [overrides, evidence, pages] = await Promise.all([
    allOverrides(client),
    readAllRows((from, to) => client.from('product_evidence').select('*', { count: 'exact' }).order('slug').range(from, to)),
    readAllRows((from, to) => client.from('seo_pages').select('*', { count: 'exact' }).eq('status', 'published').order('slug').range(from, to)),
  ]).catch(() => { throw new Error(FAILED); });
  return { overrides: listed(overrides), evidence, pages };
}
