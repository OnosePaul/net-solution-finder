import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { SafetyNotices } from "@/components/safety-notices";
import {
  categoryBySlug,
  departmentForGroup,
  effectivePrice,
  filterFacets,
  productsInCategory,
  type Product,
} from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/$category")({
  loader: ({ params }) => {
    const category = categoryBySlug(params.category);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Category not found | WiFi Store" }, { name: "robots", content: "noindex" }],
      };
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

type Sort = "popular" | "price-asc" | "price-desc";

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const [active, setActive] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("popular");

  useEffect(() => {
    trackEvent("category_viewed", { category: category.slug });
    setActive([]);
  }, [category.slug]);

  const facets = filterFacets[category.group] ?? [];
  const dept = departmentForGroup(category.group);

  const list = useMemo<Product[]>(() => {
    let items = productsInCategory(category.slug);
    if (active.length) items = items.filter((p) => active.every((t) => p.tags.includes(t)));
    if (sort === "price-asc") items = [...items].sort((a, b) => effectivePrice(a) - effectivePrice(b));
    if (sort === "price-desc") items = [...items].sort((a, b) => effectivePrice(b) - effectivePrice(a));
    return items;
  }, [category.slug, active, sort]);

  const toggleTag = (tag: string) =>
    setActive((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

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
        /{" "}
        <Link to={`/${dept.slug}`} className="hover:text-foreground">
          {dept.name}
        </Link>{" "}
        / <span className="text-foreground">{category.name}</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{category.name}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{category.intro}</p>
      <SafetyNotices group={category.group} className="mt-4 max-w-3xl" />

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
                on ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary"
              }`}
            >
              {f.label}
            </button>
          );
        })}
        <div className="ml-auto flex gap-2">
          {(
            [
              { id: "popular", label: "Popular" },
              { id: "price-asc", label: "Price ↑" },
              { id: "price-desc", label: "Price ↓" },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSort(s.id)}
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
          <Button className="mt-4" variant="outline" onClick={() => setActive([])}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
