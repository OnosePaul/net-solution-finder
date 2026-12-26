import { createFileRoute } from '@tanstack/react-router';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { products, categories } from '@/data/catalog';
import { brands, productsForBrand } from '@/data/brands';
import { guides } from '@/data/guides';
import { guideDocs, isGuideIndexable } from '@/data/guide-docs';
import { solutions } from '@/data/solutions';
import { industryPages } from '@/data/industries';
import { publicationIssues } from '@/lib/seo-quality';
import { historicalSitemapDates } from '@/data/sitemap-dates';
import { SITE_URL } from '@/components/page-bits';
import { readSitemapPages } from '@/lib/sitemap-pages';

export const Route = createFileRoute('/sitemap.xml')({ server: { handlers: { GET: async () => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) return new Response('Sitemap temporarily unavailable', { status: 503 });
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }); } } });
  let sources;
  try {
    sources = await Promise.all([
      readSitemapPages((from, to) => client.from('product_overrides').select('slug,hidden,noindex,redirect_to').order('slug').range(from, to)),
      readSitemapPages((from, to) => client.from('seo_pages').select('*').eq('status','published').order('slug').range(from, to)),
      readSitemapPages((from, to) => client.from('articles').select('slug,published_at').eq('status','published').order('slug').range(from, to)),
    ]);
  } catch {
    return new Response('Sitemap temporarily unavailable', { status: 503 });
  }
  const [overrides, pages, articles] = sources;
  const hidden = new Set(overrides.filter(o => o.hidden || o.redirect_to).map(o => o.slug));
  // Pages marked noindex stay live but are left out of the sitemap.
  const unlisted = new Set(overrides.filter(o => o.noindex).map(o => o.slug));
  const paths = new Map<string, string | null>();
  const add = (path: string, modified: string | null = null) => paths.set(path, modified ?? historicalSitemapDates[path] ?? null);
  ['/', '/shop', '/brands', '/solutions', '/industries', '/guides', '/articles', '/bundles', '/business-enquiries', '/contact', '/about', '/refund-policy', '/find-my-solution', '/cctv-builder', '/solar-calculator', '/installation-services', '/internet-networking', '/security-surveillance', '/solar-backup-power'].forEach(p => add(p));
  categories.filter(c => !c.canonical).forEach(c => add(`/${c.slug}`));
  products.filter(p => !hidden.has(p.slug) && !unlisted.has(p.slug)).forEach(p => add(`/product/${p.slug}`));
  brands.filter(b => productsForBrand(b).some(p => !hidden.has(p.slug))).forEach(b => add(`/brands/${b.slug}`));
  guides.forEach(g => { const d = guideDocs.find(x => x.slug === g.slug && isGuideIndexable(x)); add(`/guides/${g.slug}`, d?.updated ?? null); });
  guideDocs.filter(g => isGuideIndexable(g) && !g.upgrades).forEach(g => add(`/guides/${g.slug}`, g.updated));
  solutions.forEach(s => add(`/solutions/${s.slug}`));
  industryPages.forEach(i => add(`/industries/${i.slug}`));
  pages.filter(p => !publicationIssues(p, products).length && !p.product_slugs.some(slug => hidden.has(slug))).forEach(p => add(`/${p.kind === 'comparison' ? 'compare' : 'collections'}/${p.slug}`, p.updated_at.slice(0,10)));
  articles.forEach(a => add(`/articles/${a.slug}`, a.published_at?.slice(0,10) ?? null));
  const escape = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...paths].map(([path,lastmod]) => `<url><loc>${escape(`${SITE_URL}${path}`)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
} } } });