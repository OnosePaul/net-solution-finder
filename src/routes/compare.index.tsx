import { createFileRoute, Link, type SearchSchemaInput } from '@tanstack/react-router';
import { useState } from 'react';
import { pageHead } from '@/components/page-bits';
import { Button } from '@/components/ui/button';
import { ComparisonTable } from '@/components/search-landing';
import { products, productBySlug, type Product } from '@/data/catalog';
import { publicCatalogueState } from '@/lib/catalogue.functions';
import { publicationIssues, withPrice } from '@/lib/seo-quality';

export const Route = createFileRoute('/compare/')({
  validateSearch: (s: SearchSchemaInput & { a?: unknown; b?: unknown }) => ({ a: typeof s.a === 'string' ? s.a.slice(0, 180) : '', b: typeof s.b === 'string' ? s.b.slice(0, 180) : '' }),
  loader: () => publicCatalogueState(),
  head: () => ({ ...pageHead('Compare networking, security and power products | WiFi Store', 'Compare exact models, buying limits, prices, power requirements and accessories before ordering.', '/compare'), meta: [...pageHead('Compare products | WiFi Store', 'Compare exact models and buying requirements.', '/compare').meta, { name: 'robots', content: 'noindex' }] }),
  component: Compare,
});
function Compare() {
  const search = Route.useSearch();
  const state = Route.useLoaderData();
  const [a, setA] = useState(search.a);
  const [b, setB] = useState(search.b);
  const usable = products.filter(p => !state.overrides.some(o => o.slug === p.slug && o.hidden));
  const items = [a, b].filter((s, i, all) => !!s && all.indexOf(s) === i).map(productBySlug).filter((p): p is Product => !!p).map(p => withPrice(p, state.overrides.find(o => o.slug === p.slug)?.price));
  const approved = state.pages.filter(p => p.kind === 'comparison' && publicationIssues(p, products).length === 0);
  return <div className="container-page py-10"><h1 className="font-display text-3xl font-bold">Compare products</h1><div className="mt-6 grid gap-4 sm:grid-cols-2">{[{ value: a, set: setA, label: 'First product' }, { value: b, set: setB, label: 'Second product' }].map(field => <label key={field.label} className="text-sm font-medium">{field.label}<select aria-label={field.label} className="mt-2 block w-full min-w-0 rounded-md border bg-card p-3" value={field.value} onChange={e => field.set(e.target.value)}><option value="">Select a model</option>{usable.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>)}</div>{items.length > 0 && <ComparisonTable items={items} />}{a && a === b && <p className="mt-3 text-sm text-warning">Choose a different second product.</p>}<p className="mt-5 text-sm text-muted-foreground">Catalogue details are not independent test results. Confirm exact hardware versions, compatibility and current availability before payment.</p>{approved.length > 0 && <section className="mt-10"><h2 className="font-display text-xl font-semibold">Reviewed comparisons</h2>{approved.map(p => <Button key={p.id} asChild variant="link"><Link to="/compare/$slug" params={{ slug: p.slug }}>{p.title}</Link></Button>)}</section>}</div>;
}