import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import {
  categoryBySlug,
  effectivePrice,
  filterFacets,
  productsInCategory,
  type Product,
} from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";

type CategorySearch = { tags: string; sort: string };

export const Route = createFileRoute("/$category")({
  validateSearch: (search: Record<string, unknown>): CategorySearch => ({
    tags: typeof search.tags === "string" ? search.tags : "",
    sort: typeof search.sort === "string" ? search.sort : "popular",
  }),
  loader: ({ params }) => {
    const category = categoryBySlug(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Category not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    }
    const { category } = loaderData;
    const title = `${category.name} in Nigeria — prices & guidance | WiFi Store`;
    return {
      meta: [
        { title },
        { name: "description", content: `${category.tagline}. ${category.intro}` },
        { property: "og:title", content: title },
        { property: "og:description", content: category.intro },
        { property: "og:url", content: `/${category.slug}` },
      ],
      links: [{ rel: "canonical", href: `/${category.slug}` }],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const { tags, sort } = Route.useSearch();
  const navigate = useNavigate({ from: "/$category" });

  useEffect(() => {
    trackEvent("category_viewed", { category: category.slug });
  }, [category.slug]);

  const active = tags ? tags.split(",").filter(Boolean) : [];
  const facets = filterFacets[category.group] ?? [];

  let list: Product[] = productsInCategory(category.slug);
  if (active.length) list = list.filter((p) => active.every((t) => p.tags.includes(t)));
  if (sort === "price-asc") list = [...list].sort((a, b) => effectivePrice(a) - effectivePrice(b));
  if (sort === "price-desc") list = [...list].sort((a, b) => effectivePrice(b) - effectivePrice(a));

  const toggleTag = (tag: string) => {
    const next = active.includes(tag) ? active.filter((t) => t !== tag) : [...active, tag];
    navigate({ search: (prev) => ({ ...prev, tags: next.join(",") }) });
  };

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/shop" className="hover:text-foreground">
          Shop
        </Link>{" "}
        / <span className="text-foreground">{category.name}</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{category.name}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{category.intro}</p>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {facets.map((f) => {
          const on = active.includes(f.tag);
          return (
            <button
              key={f.tag}
              type="button"
              onClick={() => toggleTag(f.tag)}
              aria-pressed={on}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card hover:border-primary"
              }`}
            >
              {f.label}
            </button>
          );
        })}
        <div className="ml-auto flex gap-2">
          {[
            { id: "popular", label: "Popular" },
            { id: "price-asc", label: "Price ↑" },
            { id: "price-desc", label: "Price ↓" },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => navigate({ search: (prev) => ({ ...prev, sort: s.id }) })}
              className={`rounded-full border px-3 py-1.5 text-sm ${
                sort === s.id ? "border-primary text-primary" : "bg-card"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {list.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border bg-card p-8 text-center shadow-card">
          <h2 className="text-lg font-semibold">Nothing matches those filters yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Clear a filter, or message us and we'll source the exact device you need.
          </p>
          <Button
            className="mt-4"
            variant="outline"
            onClick={() => navigate({ search: (prev) => ({ ...prev, tags: "" }) })}
          >
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
