import { createFileRoute, notFound } from '@tanstack/react-router';
import { pageHead } from '@/components/page-bits';
import { SearchLanding } from '@/components/search-landing';
import { reviewedPage } from '@/lib/catalogue-views.functions';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
const reviewedQuery = (slug: string) => queryOptions({ queryKey: ['reviewed-page', 'collection', slug], queryFn: async () => { const data = await reviewedPage({ data: { slug, kind: 'collection' } }); if (!data) throw notFound(); return data; } });
export const Route = createFileRoute('/collections/$slug')({
  loader: ({ params, context }) => context.queryClient.ensureQueryData(reviewedQuery(params.slug)),
  errorComponent: () => <div role="alert" className="container-page py-10">Reviewed products could not be loaded. Please refresh.</div>,
  notFoundComponent: () => <div className="container-page py-10">Reviewed page not found.</div>,
  head: ({ loaderData }) => loaderData ? pageHead(`${loaderData.page.title} | WiFi Store`, loaderData.page.description, `/collections/${loaderData.page.slug}`) : { meta: [{ title: 'Unavailable | WiFi Store' }, { name: 'robots', content: 'noindex' }] },
  component: Page,
});
function Page() { const { slug } = Route.useParams(); const { data: { page, items } } = useSuspenseQuery(reviewedQuery(slug)); return <SearchLanding page={page} items={items} />; }
