import type { Database } from '@/integrations/supabase/types';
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

export async function readPublicOverrides() {
  const client = await publicCatalogueClient();
  const { data, error } = await client.from('product_overrides').select(COLUMNS);
  if (error) throw new Error('Catalogue updates could not be loaded. Please retry.');
  return { overrides: listed(data) };
}

export async function readPublicCatalogueState() {
  const client = await publicCatalogueClient();
  const [overrides, evidence, pages] = await Promise.all([
    client.from('product_overrides').select(COLUMNS),
    client.from('product_evidence').select('*'),
    client.from('seo_pages').select('*').eq('status', 'published'),
  ]);
  if (overrides.error || evidence.error || pages.error) throw new Error('Catalogue updates could not be loaded. Please retry.');
  return { overrides: listed(overrides.data), evidence: evidence.data ?? [], pages: pages.data ?? [] };
}
