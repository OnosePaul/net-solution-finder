import { createFileRoute, Link, notFound, type SearchSchemaInput } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { Crumbs, breadcrumbLd, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { CataloguePagination } from "@/components/catalogue-pagination";
import { pageNumber, paginate, withPrice } from "@/lib/seo-quality";
import { brandProducts } from "@/lib/catalogue-views.functions";
import { categoryBySlug } from "@/data/catalog-metadata";
import { countryByCode } from "@/data/countries";
import { solutions } from "@/data/solutions";
import { targetedPages } from '@/data/targeted-page-content';
import { EditorialBuyingContent } from '@/components/editorial-buying-content';

const brandQuery = (slug: string, page: number) => queryOptions({ queryKey: ['brand-products', slug, page], queryFn: async () => {
  const data = await brandProducts({ data: { slug } });
  if (!data || page > paginate(data.items, page).pages) throw notFound();
  return { ...data, page };
} });

export const Route = createFileRoute("/brands/$slug")({
  validateSearch: (s: SearchSchemaInput & { page?: unknown }) => ({ ...(s.page == null ? {} : { page: pageNumber(s.page) }) }),
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: ({ params, deps, context }) => context.queryClient.ensureQueryData(brandQuery(params.slug, deps.page)),
  errorComponent: () => <div role="alert" className="container-page py-10">Brand could not be loaded. Please refresh.</div>,
  notFoundComponent: () => <div className="container-page py-10">Brand not found.</div>,
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Brand not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const b = loaderData.brand;
    const editorial = targetedPages[`/brands/${b.slug}`];
    const base = pageHead(editorial ? `${editorial.title}${loaderData.page > 1 ? ` — Page ${loaderData.page}` : ''}` : `${b.name} in Nigeria${loaderData.page > 1 ? ` — Page ${loaderData.page}` : ""} | WiFi Store`, editorial?.description ?? `${b.intro.slice(0, 150)}`, `/brands/${b.slug}${loaderData.page > 1 ? `?page=${loaderData.page}` : ""}`);
    return { ...base, scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Brands", path: "/brands" }, { name: b.name, path: `/brands/${b.slug}` }])] };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const { data: { brand: b, items, tier } } = useSuspenseQuery(brandQuery(slug, search.page ?? 1));
  const { page } = Route.useSearch();
  const paged = paginate(items, page ?? 1);
  const editorial = targetedPages[`/brands/${b.slug}`];

  const cats = b.categories.map(categoryBySlug).filter((c) => !!c);
  const sols = b.solutions.map((s) => solutions.find((x) => x.slug === s)).filter((s) => !!s);

  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Brands", to: "/brands" }, { label: b.name }]} />
      <p className="eyebrow mt-4 text-muted-foreground">{tier.name}</p>
      <h1 className="mt-1 font-display text-3xl font-bold md:text-5xl">{editorial?.h1 ?? b.name}</h1>
      <p className="mt-2 text-lg">{b.positioning}</p>
      <p className="mt-3 max-w-3xl text-muted-foreground">{editorial?.intro ?? b.intro}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <WaButton place="brand" message={`Hello WiFi Store, I'd like advice on ${b.name} products.`}>Ask about {b.name}</WaButton>
        <Button asChild variant="outline"><Link to="/business-enquiries">Request a quote</Link></Button>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <Info title="How it's sold">{tier.sales}</Info>
        <Info title="Best for">{b.customers.join(", ")}</Info>
        <Info title="Warranty">{b.warranty}</Info>
        <Info title="Installation">{b.installation}</Info>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Stock, delivery and installation availability are confirmed per exact model and country before payment.</p>
      {b.notes?.map((n) => <p key={n} className="mt-3 rounded-lg border border-warning/50 bg-warning/10 p-3 text-sm">{n}</p>)}

      <h2 className="mt-10 font-display text-2xl font-bold">Product categories</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {cats.map((c) => (
          <Link key={c.slug} to="/$category" params={{ category: c.slug }} className="rounded-full border bg-card px-3 py-1.5 text-sm hover:bg-accent">{c.name}</Link>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold">{b.tier === 3 ? "Project supply" : "Popular products"}</h2>
      {items.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{paged.items.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <p className="mt-3 text-muted-foreground">{b.tier === 3 ? "Models, licensing and support are specified in your quotation after we understand the project." : "Models are listed once supply and warranty are confirmed. Ask on WhatsApp for what's available today."}</p>
      )}

      <CataloguePagination current={paged.current} pages={paged.pages} />
      {editorial && <EditorialBuyingContent content={editorial} />}
      {b.slug === 'zte' && <div className="mt-6"><h2 className="font-display text-xl font-semibold">Explore individual ZTE models</h2><ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3 text-sm">{items.filter(p => ['mifi', '4g-routers', '5g-routers'].includes(p.category)).slice(0, 6).map(p => <li key={p.slug}><Link to="/product/$slug" params={{ slug: p.slug }} className="underline">{p.name}</Link></li>)}</ul></div>}
      {sols.length > 0 && (
        <>
          <h2 className="mt-10 font-display text-2xl font-bold">Related solutions</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {sols.map((s) => (
              <Link key={s.slug} to="/solutions/$slug" params={{ slug: s.slug }} className="rounded-xl border bg-card p-4 hover:shadow-lift">
                <p className="font-semibold">{s.title}</p>
              </Link>
            ))}
          </div>
        </>
      )}
      <p className="mt-10 text-sm text-muted-foreground">Related guides: <Link to="/guides" className="underline">browse all buying guides</Link>.</p>
    </div>
  );
}

function Info({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="eyebrow text-muted-foreground">{title}</p>
      <p className="mt-1 text-sm">{children}</p>
    </div>
  );
}
