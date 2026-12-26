import { createFileRoute, Link, notFound, redirect, type SearchSchemaInput } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { SafetyNotices } from "@/components/safety-notices";
import { isSolarCategory } from "@/lib/customer-copy";
import { Crumbs, breadcrumbLd, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import {
  categoryBySlug, departmentById, deptRoute, filterFacets,
} from "@/data/catalog-metadata";
import { effectivePrice, isHidden } from "@/lib/product-pricing";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { CataloguePagination } from "@/components/catalogue-pagination";
import { pageNumber, paginate, withPrice } from "@/lib/seo-quality";
import { categoryProducts } from "@/lib/catalogue-views.functions";
import { trackEvent } from "@/lib/analytics";
import { ExtenderBuyingGuide, extenderDescription, extenderIntro } from '@/components/extender-buying-guide';
import { SITE_URL } from '@/components/page-bits';
import { CellularBuyingGuide, cellularGuides } from '@/components/cellular-buying-guide';
import { targetedPages } from '@/data/targeted-page-content';
import { EditorialBuyingContent } from '@/components/editorial-buying-content';

const categoryQuery = (slug: string, page: number) => queryOptions({ queryKey: ['category-products', slug, page], queryFn: async () => {
  const category = categoryBySlug(slug);
  if (!category) throw notFound();
  if (category.canonical) throw redirect({ to: '/$category', params: { category: category.canonical.slice(1) }, statusCode: 301 });
  const all = await categoryProducts({ data: { slug } });
  if (page > paginate(all, page).pages) throw notFound();
  return { category, all, page };
} });

export const Route = createFileRoute("/$category")({
  validateSearch: (s: SearchSchemaInput & { page?: unknown }) => ({ ...(s.page == null ? {} : { page: pageNumber(s.page) }) }),
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: ({ params, deps, context }) => context.queryClient.ensureQueryData(categoryQuery(params.category, deps.page)),
  errorComponent: () => <div role="alert" className="container-page py-10">Category could not be loaded. Please refresh.</div>,
  notFoundComponent: () => <div className="container-page py-10">Category not found.</div>,
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.category;
    const d = departmentById(c.dept);
    const extender = c.slug === 'wifi-extenders';
    const editorial = targetedPages[`/${c.slug}`];
    const path = `/${c.slug}${loaderData.page > 1 ? `?page=${loaderData.page}` : ""}`;
    const title = editorial || c.slug === 'mifi' ? `${editorial?.title ?? 'MiFi Prices in Nigeria | 4G & 5G Pocket WiFi'}${loaderData.page > 1 ? ` — Page ${loaderData.page}` : ''}` : extender ? `Buy WiFi Extenders in Nigeria | TP-Link, Tenda | WiFi Store${loaderData.page > 1 ? ` — Page ${loaderData.page}` : ''}` : `${c.name} in Nigeria${loaderData.page > 1 ? ` — Page ${loaderData.page}` : ""} | WiFi Store`;
    const cell = cellularGuides[c.slug];
    const description = editorial?.description ?? (extender ? extenderDescription : cell ? cell.description : `${c.tagline}. Prices in naira, honest limits on every product, and installation in Lagos.`);
    const base = pageHead(title, description, path);
    const items = paginate(loaderData.all.filter((p) => !isHidden(p)), loaderData.page).items;
    return {
      ...base,
      scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: d.name, path: `/${d.slug}` }, { name: c.name, path: `/${c.slug}` }]), ...(items.length ? [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: extender ? 'Buy WiFi Extenders & Repeaters in Nigeria' : `${c.name} in Nigeria`, description, url: `${SITE_URL}${path}`, mainEntity: { '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: (loaderData.page - 1) * 24 + i + 1, name: p.name, url: `${SITE_URL}/product/${p.slug}` })) } }) }] : []),
        ...(cell && c.slug !== 'mifi' ? [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: cell.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }] : [])],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const params = Route.useParams();
  const search = Route.useSearch();
  const { data: { category, all } } = useSuspenseQuery(categoryQuery(params.category, search.page ?? 1));
  const { page } = Route.useSearch();
  const dept = departmentById(category.dept);
  const editorial = targetedPages[`/${category.slug}`];

  const facets = filterFacets[category.facets];
  const [active, setActive] = useState<string[]>([]);
  const [sort, setSort] = useState("recommended");
  const [brandSel, setBrandSel] = useState<string[]>([]);
  const [level, setLevel] = useState<"" | "home" | "pro">("");
  const brandNames = [...new Set(all.map((p) => p.brand))].sort();

  useEffect(() => {
    trackEvent("category_viewed", { category: category.slug });
    setActive([]); setBrandSel([]); setLevel("");
  }, [category.slug]);

  const list = useMemo(() => {
    const f = all.filter((p) => !isHidden(p) && active.every((t) => p.tags.includes(t))
      && (!brandSel.length || brandSel.includes(p.brand))
      && (!level || (level === "pro") === (p.quoteOnly || p.labels.some((l) => ["Enterprise-grade", "Best for offices", "Best for small business", "Installer favourite"].includes(l)))));
    if (sort === "low") return [...f].sort((a, b) => effectivePrice(a) - effectivePrice(b));
    if (sort === "high") return [...f].sort((a, b) => effectivePrice(b) - effectivePrice(a));
    return f;
  }, [all, active, sort, brandSel, level]);

  const paged = paginate(list, page ?? 1);
  const toggle = (t: string) => setActive((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const usable = facets.map((g) => ({ ...g, options: g.options.filter((o) => all.some((p) => p.tags.includes(o.tag))) })).filter((g) => g.options.length);

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
        <Link to={deptRoute[dept.slug]} className="hover:text-foreground">{dept.name}</Link> /{" "}
        <span className="text-foreground">{category.name}</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{editorial?.h1 ?? (category.slug === 'mifi' ? '4G & 5G MiFi Prices in Nigeria' : category.slug === 'wifi-extenders' ? 'Buy WiFi Extenders & Repeaters in Nigeria' : category.name)}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{editorial?.intro ?? (category.slug === 'wifi-extenders' ? extenderIntro : cellularGuides[category.slug]?.intro ?? `${category.tagline}.`)}</p>
      {!editorial && !cellularGuides[category.slug] && <p className="mt-3 max-w-3xl text-sm text-muted-foreground">Choose by exact model, connected equipment and installation requirements. Compare power input, interfaces and compatibility; confirm regional variants and current availability before ordering.</p>}
      <Button asChild variant="link" className="px-0"><Link to="/compare">Compare products</Link></Button>
      <SafetyNotices dept={category.dept} solar={isSolarCategory(category.slug)} className="mt-5 max-w-3xl" />

      {all.length === 0 ? (
        <div className="mt-8 max-w-2xl rounded-xl border bg-card p-8">
          <h2 className="font-display text-lg font-semibold">Available on request</h2>
          <p className="mt-2 text-sm text-muted-foreground">We source {category.name.toLowerCase()} for customers and projects. Tell us what you need and we'll confirm stock, price and delivery.</p>
          <WaButton className="mt-5" place={`empty_${category.slug}`} message={`Hello WiFi Store, I'm looking for ${category.name}.`}>Ask for {category.name}</WaButton>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="space-y-5">
            {brandNames.length > 1 && (
              <div>
                <p className="eyebrow text-muted-foreground">Brand</p>
                <div className="mt-2 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                  {brandNames.map((b) => (
                    <Button variant="outline" size="sm" key={b} aria-pressed={brandSel.includes(b)} onClick={() => setBrandSel((x) => x.includes(b) ? x.filter((y) => y !== b) : [...x, b])}
                      className={`rounded-full border px-3 py-1 text-sm ${brandSel.includes(b) ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"}`}>{b}</Button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <p className="eyebrow text-muted-foreground">For</p>
              <div className="mt-2 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                {([["home", "Home & personal"], ["pro", "Business & enterprise"]] as const).map(([v, l]) => (
                  <Button variant="outline" size="sm" key={v} aria-pressed={level === v} onClick={() => setLevel(level === v ? "" : v)}
                    className={`rounded-full border px-3 py-1 text-sm ${level === v ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"}`}>{l}</Button>
                ))}
              </div>
            </div>
            {usable.map((g) => (
              <div key={g.heading}>
                <p className="eyebrow text-muted-foreground">{g.heading}</p>
                <div className="mt-2 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                  {g.options.map((o) => (
                    <Button variant="outline" size="sm"
                      key={o.tag}
                      onClick={() => toggle(o.tag)}
                      aria-pressed={active.includes(o.tag)}
                      className={`rounded-full border px-3 py-1 text-sm transition-colors ${active.includes(o.tag) ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"}`}
                    >
                      {o.label}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
            {(active.length > 0 || brandSel.length > 0 || level) && <Button variant="outline" size="sm" onClick={() => { setActive([]); setBrandSel([]); setLevel(""); }} className="text-sm underline">Clear filters</Button>}
          </aside>
          <div>
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{list.length} product{list.length === 1 ? "" : "s"}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border bg-card px-2 py-1.5" aria-label="Sort">
                <option value="recommended">Recommended</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {paged.items.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
            <CataloguePagination current={paged.current} pages={paged.pages} />
            {list.length === 0 && <p className="text-sm text-muted-foreground">No products match those filters.</p>}
          </div>
        </div>
      )}
      {category.slug === 'wifi-extenders' && <ExtenderBuyingGuide products={all} />}
      <CellularBuyingGuide slug={category.slug} products={all} />
      {editorial && <EditorialBuyingContent content={editorial} />}
    </div>
  );
}
