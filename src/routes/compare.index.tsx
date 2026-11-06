import { createFileRoute, Link, useNavigate, type SearchSchemaInput } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { pageHead } from '@/components/page-bits';
import { Button } from '@/components/ui/button';
import { ComparisonTable } from '@/components/comparison-table';
import { ProductPicker } from '@/components/product-picker';
import { comparisonQuery } from '@/lib/catalogue-queries';

export const Route = createFileRoute('/compare/')({
  validateSearch: (s: SearchSchemaInput & { a?: unknown; b?: unknown }) => ({ a: typeof s.a === 'string' ? s.a.slice(0, 180) : '', b: typeof s.b === 'string' ? s.b.slice(0, 180) : '' }),
  loaderDeps: ({ search }) => ({ a: search.a, b: search.b }),
  loader: async ({ context, deps }) => { await context.queryClient.ensureQueryData(comparisonQuery(deps.a, deps.b)); },
  errorComponent: () => <div role="alert" className="container-page py-10">Comparison could not be loaded. Please refresh this page.</div>,
  notFoundComponent: () => <div className="container-page py-10">Comparison not found.</div>,
  head: () => ({ ...pageHead('Compare networking, security and power products | WiFi Store', 'Compare exact models, buying limits, prices, power requirements and accessories before ordering.', '/compare'), meta: [...pageHead('Compare products | WiFi Store', 'Compare exact models and buying requirements.', '/compare').meta, { name: 'robots', content: 'noindex' }] }),
  component: Compare,
});
function Compare() {
  const { a, b } = Route.useSearch();
  const { data: { items, approved } } = useSuspenseQuery(comparisonQuery(a, b));
  const navigate = useNavigate();
  return <div className="container-page py-10"><h1 className="font-display text-3xl font-bold">Compare products</h1><div className="mt-6 grid gap-4 sm:grid-cols-2">{([{ key: 'a', value: a, label: 'First product' }, { key: 'b', value: b, label: 'Second product' }] as const).map(field => <ProductPicker key={field.key} label={field.label} value={field.value} name={items.find(p => p.slug === field.value)?.name} onSelect={slug => void navigate({ to: '/compare', search: prev => ({ ...prev, [field.key]: slug }) })} />)}</div>{items.length > 0 && <ComparisonTable items={items} />}{a && a === b && <p className="mt-3 text-sm text-warning">Choose a different second product.</p>}<p className="mt-5 text-sm text-muted-foreground">Catalogue details are not independent test results. Confirm exact hardware versions, compatibility and current availability before payment.</p>{approved.length > 0 && <section className="mt-10"><h2 className="font-display text-xl font-semibold">Reviewed comparisons</h2>{approved.map(p => <Button key={p.id} asChild variant="link"><Link to="/compare/$slug" params={{ slug: p.slug }}>{p.title}</Link></Button>)}</section>}</div>;
}
