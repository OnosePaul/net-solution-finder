import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { categories, searchProducts, suggestCategories } from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: ({ search }) => ({
    meta: [
      { title: search.q ? `Search: ${search.q} | WiFi Store` : "Search devices | WiFi Store" },
      {
        name: "description",
        content: "Search routers, MiFi, mesh WiFi, extenders, switches, access points and Starlink accessories.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const results = searchProducts(q);
  const related = suggestCategories(q).slice(0, 6);

  useEffect(() => {
    if (!q) return;
    trackEvent("search_performed", { query: q, results: results.length });
    if (results.length === 0) trackEvent("search_no_results", { query: q });
  }, [q, results.length]);

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-2xl font-bold md:text-3xl">
        {q ? <>Results for “{q}”</> : "Search devices"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {q
          ? `${results.length} device${results.length === 1 ? "" : "s"} match. We also map everyday words — "WiFi booster" shows extenders and mesh systems.`
          : "Type in the search box above, for example “4G router”, “MiFi” or “WiFi booster”."}
      </p>

      {results.length > 0 && (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      {q && results.length === 0 && (
        <div className="mt-8 rounded-2xl border bg-card p-8 shadow-card">
          <h2 className="text-lg font-semibold">We don't stock that yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your search has been recorded so we can source it. In the meantime, try these categories or
            message us directly.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {(related.length ? related : categories.slice(0, 6)).map((c) => (
              <Link
                key={c.slug}
                to="/$category"
                params={{ category: c.slug }}
                className="rounded-full border px-3 py-1.5 text-sm hover:border-primary"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <Button asChild className="mt-6 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
            <a
              href={whatsappLink(`Hello WiFi Store, do you have: ${q}?`)}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { place: "no_results", query: q })}
            >
              <MessageCircle /> Ask us on WhatsApp
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}
