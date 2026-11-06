import { createServerFn } from '@tanstack/react-start';
import type { Database } from '@/integrations/supabase/types';

export const publicCatalogueState = createServerFn({ method: 'GET' }).handler(async () => {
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
  const [overrides, evidence, pages] = await Promise.all([
    client.from('product_overrides').select('slug,price,hidden,note'),
    client.from('product_evidence').select('*'),
    client.from('seo_pages').select('*').eq('status', 'published'),
  ]);
  if (overrides.error || evidence.error || pages.error) throw new Error('Catalogue updates could not be loaded. Please retry.');
  return { overrides: overrides.data ?? [], evidence: evidence.data ?? [], pages: pages.data ?? [] };
});