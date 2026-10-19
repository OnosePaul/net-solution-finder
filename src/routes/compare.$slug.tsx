import { createFileRoute, notFound } from '@tanstack/react-router';
import { pageHead, breadcrumbLd } from '@/components/page-bits';
import { SearchLanding } from '@/components/search-landing';
import { publicCatalogueState } from '@/lib/catalogue.functions';
import { publicationIssues } from '@/lib/seo-quality';
import { products } from '@/data/catalog';
export const Route = createFileRoute('/compare/$slug')({
  loader: async ({ params }) => { const state = await publicCatalogueState(); const page = state.pages.find(p => p.kind === 'comparison' && p.slug === params.slug); if (!page || publicationIssues(page, products).length || page.product_slugs.some(slug => state.overrides.some(o => o.slug === slug && o.hidden))) throw notFound(); return { page, overrides: state.overrides }; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(`${loaderData.page.title} | WiFi Store`, loaderData.page.description, `/compare/${loaderData.page.slug}`), scripts: [breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Compare', path: '/compare' }, { name: loaderData.page.title, path: `/compare/${loaderData.page.slug}` }])] } : { meta: [{ title: 'Unavailable | WiFi Store' }, { name: 'robots', content: 'noindex' }] },
  component: Page,
});
function Page() { const { page, overrides } = Route.useLoaderData(); return <SearchLanding page={page} overrides={overrides} />; }