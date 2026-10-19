import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/components/page-bits';
import { WaButton } from '@/components/wa-button';
import { publicCatalogueState } from '@/lib/catalogue.functions';
import { publicationIssues } from '@/lib/seo-quality';
import { products } from '@/data/catalog';
export const Route = createFileRoute('/collections/')({
  loader: () => publicCatalogueState(),
  head: ({ loaderData }) => { const head = pageHead('Reviewed product collections | WiFi Store', 'Evidence-led collections of networking, security and power products for specific requirements.', '/collections'); if (!loaderData?.pages.some(p => p.kind === 'collection')) head.meta.push({ name: 'robots', content: 'noindex' }); return head; },
  component: Page,
});
function Page() { const items = Route.useLoaderData().pages.filter(p => p.kind === 'collection' && !publicationIssues(p, products).length); return <div className="container-page py-10"><h1 className="font-display text-3xl font-bold">Product collections</h1>{items.length ? <div className="mt-8 grid gap-6 sm:grid-cols-2">{items.map(p => <Link key={p.id} to="/collections/$slug" params={{ slug: p.slug }} className="border-b py-5"><h2 className="font-display text-xl font-semibold">{p.title}</h2><p className="mt-2 text-sm text-muted-foreground">{p.description}</p></Link>)}</div> : <><p className="mt-4 text-muted-foreground">Tell us the exact feature, equipment and installation you need.</p><WaButton className="mt-5" place="collections" message="Hello WiFi Store, I need help finding equipment with a specific feature.">Find matching equipment</WaButton></>}</div>; }