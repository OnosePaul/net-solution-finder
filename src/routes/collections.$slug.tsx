import { createFileRoute, notFound } from '@tanstack/react-router';
import { pageHead } from '@/components/page-bits';
import { SearchLanding } from '@/components/search-landing';
import { publicCatalogueState } from '@/lib/catalogue.functions';
import { publicationIssues } from '@/lib/seo-quality';
import { products } from '@/data/catalog';
export const Route = createFileRoute('/collections/$slug')({
  loader: async ({ params }) => { const state = await publicCatalogueState(); const page = state.pages.find(p => p.kind === 'collection' && p.slug === params.slug); if (!page || publicationIssues(page, products).length || page.product_slugs.some(slug => state.overrides.some(o => o.slug === slug && o.hidden))) throw notFound(); return { page, overrides: state.overrides }; },
  head: ({ loaderData }) => loaderData ? pageHead(`${loaderData.page.title} | WiFi Store`, loaderData.page.description, `/collections/${loaderData.page.slug}`) : { meta: [{ title: 'Unavailable | WiFi Store' }, { name: 'robots', content: 'noindex' }] },
  component: Page,
});
function Page() { const { page, overrides } = Route.useLoaderData(); return <SearchLanding page={page} overrides={overrides} />; }