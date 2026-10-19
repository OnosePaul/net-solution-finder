import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ProductCard } from "@/components/product-card";
import { WaButton } from "@/components/wa-button";
import { Button } from "@/components/ui/button";
import { categories, searchProducts, suggestCategories } from "@/data/catalog";
import { guideTopics, solutionTopics } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({ meta: [{ title: 'Search | WiFi Store' }, { name: 'description', content: 'Search routers, CCTV and backup power products.' }, { property: 'og:title', content: 'Search | WiFi Store' }, { property: 'og:description', content: 'Search routers, CCTV and backup power products.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const results = searchProducts(q);
  const related = suggestCategories(q).slice(0, 8);

  useEffect(() => {
    if (!q) return;
    trackEvent("search_performed", { query: q, results: results.length });
    if (!results.length) trackEvent("search_no_results", { query: q });
  }, [q, results.length]);

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl font-bold md:text-3xl">{q ? <>Results for “{q}”</> : "Search products"}</h1>
      <p className="mt-2 text-muted-foreground">
        {q ? `${results.length} product${results.length === 1 ? "" : "s"} found.` : "Try “4G router”, “WiFi booster”, “CCTV camera” or “inverter”."}
      </p>

      {related.length > 0 && results.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {related.map((c) => (
            <Link key={c.slug} to="/$category" params={{ category: c.slug }} className="rounded-full border bg-card px-3 py-1 text-sm hover:border-foreground">{c.name}</Link>
          ))}
        </div>
      )}

      {results.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{results.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      )}

      {q && !results.length && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border bg-card p-6 lg:col-span-2">
            <h2 className="font-display text-lg font-semibold">We don't list that yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">We've noted your search so we can source it. Try a related category, or ask us — we may be able to get it.</p>
            <p className="eyebrow mt-5 text-muted-foreground">Related categories</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(related.length ? related : categories.slice(0, 8)).map((c) => (
                <Link key={c.slug} to="/$category" params={{ category: c.slug }} className="rounded-full border px-3 py-1 text-sm hover:border-foreground">{c.name}</Link>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <WaButton place="no_results" message={`Hello WiFi Store, do you have: ${q}?`}>WhatsApp consultation</WaButton>
              <Button asChild variant="outline"><Link to="/business-enquiries">Request help</Link></Button>
            </div>
          </div>
          <div className="space-y-5 rounded-xl border bg-card p-6 text-sm">
            <div>
              <p className="eyebrow text-muted-foreground">Solutions</p>
              <ul className="mt-2 space-y-1">{solutionTopics.flatMap((g) => g.items).slice(0, 5).map((s) => <li key={s}><Link to="/solutions" className="hover:underline">{s}</Link></li>)}</ul>
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Guides</p>
              <ul className="mt-2 space-y-1">{guideTopics.slice(0, 4).map((g) => <li key={g}><Link to="/guides" className="hover:underline">{g}</Link></li>)}</ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
