import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { SafetyNotices } from "@/components/safety-notices";
import { Crumbs, breadcrumbLd, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import {
  categoryBySlug, departmentById, deptRoute, effectivePrice, filterFacets, productsInCategory,
} from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/$category")({
  loader: ({ params }) => {
    const category = categoryBySlug(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.category;
    const d = departmentById(c.dept);
    const base = pageHead(`${c.name} in Nigeria — ${c.tagline} | WiFi Store`, `${c.tagline}. Prices in naira, honest limits on every product, and installation in Lagos.`, c.canonical ?? `/${c.slug}`);
    return {
      ...base,
      scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: d.name, path: `/${d.slug}` }, { name: c.name, path: `/${c.slug}` }])],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const dept = departmentById(category.dept);
  const all = productsInCategory(category.slug);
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
    const f = all.filter((p) => active.every((t) => p.tags.includes(t))
      && (!brandSel.length || brandSel.includes(p.brand))
      && (!level || (level === "pro") === (p.quoteOnly || p.labels.some((l) => ["Enterprise-grade", "Best for offices", "Best for small business", "Installer favourite"].includes(l)))));
    if (sort === "low") return [...f].sort((a, b) => effectivePrice(a) - effectivePrice(b));
    if (sort === "high") return [...f].sort((a, b) => effectivePrice(b) - effectivePrice(a));
    return f;
  }, [all, active, sort, brandSel, level]);

  const toggle = (t: string) => setActive((a) => (a.includes(t) ? a.filter((x) => x !== t) : [...a, t]));
  const usable = facets.map((g) => ({ ...g, options: g.options.filter((o) => all.some((p) => p.tags.includes(o.tag))) })).filter((g) => g.options.length);

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
        <Link to={deptRoute[dept.slug]} className="hover:text-foreground">{dept.name}</Link> /{" "}
        <span className="text-foreground">{category.name}</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{category.name}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{category.tagline}.</p>
      <SafetyNotices dept={category.dept} className="mt-5 max-w-3xl" />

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
                    <button key={b} aria-pressed={brandSel.includes(b)} onClick={() => setBrandSel((x) => x.includes(b) ? x.filter((y) => y !== b) : [...x, b])}
                      className={`rounded-full border px-3 py-1 text-sm ${brandSel.includes(b) ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"}`}>{b}</button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <p className="eyebrow text-muted-foreground">For</p>
              <div className="mt-2 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                {([["home", "Home & personal"], ["pro", "Business & enterprise"]] as const).map(([v, l]) => (
                  <button key={v} aria-pressed={level === v} onClick={() => setLevel(level === v ? "" : v)}
                    className={`rounded-full border px-3 py-1 text-sm ${level === v ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"}`}>{l}</button>
                ))}
              </div>
            </div>
            {usable.map((g) => (
              <div key={g.heading}>
                <p className="eyebrow text-muted-foreground">{g.heading}</p>
                <div className="mt-2 flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
                  {g.options.map((o) => (
                    <button
                      key={o.tag}
                      onClick={() => toggle(o.tag)}
                      aria-pressed={active.includes(o.tag)}
                      className={`rounded-full border px-3 py-1 text-sm transition-colors ${active.includes(o.tag) ? "border-foreground bg-foreground text-background" : "bg-card hover:border-foreground"}`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {(active.length > 0 || brandSel.length > 0 || level) && <button onClick={() => { setActive([]); setBrandSel([]); setLevel(""); }} className="text-sm underline">Clear filters</button>}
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
              {list.map((p) => <ProductCard key={p.slug} product={p} />)}
            </div>
            {list.length === 0 && <p className="text-sm text-muted-foreground">No products match those filters.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
