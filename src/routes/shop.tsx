import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { categories, categoryGroups, products } from "@/data/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop internet devices — routers, MiFi, mesh WiFi | WiFi Store" },
      {
        name: "description",
        content:
          "Browse every category: 4G and 5G routers, MiFi, mesh WiFi, extenders, backup power, access points, switches and Starlink accessories.",
      },
      { property: "og:title", content: "Shop internet devices | WiFi Store" },
      {
        property: "og:description",
        content: "All home and business networking categories, with realistic coverage and user guidance.",
      },
      { property: "og:url", content: "/shop" },
    ],
    links: [{ rel: "canonical", href: "/shop" }],
  }),
  component: Shop,
});

function Shop() {
  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>{" "}
        / <span className="text-foreground">Shop</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">Shop all devices</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Pick a category, or scroll down for the full list of devices we currently stock.
      </p>

      {categoryGroups.map((group) => (
        <section key={group.id} className="mt-10">
          <h2 className="text-xl font-semibold">{group.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{group.blurb}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories
              .filter((c) => c.group === group.id)
              .map((c) => (
                <Link
                  key={c.slug}
                  to="/$category"
                  params={{ category: c.slug }}
                  className="rounded-xl border bg-card p-4 shadow-card transition-colors hover:border-primary"
                >
                  <h3 className="font-display text-sm font-semibold">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>
                </Link>
              ))}
          </div>
        </section>
      ))}

      <section className="mt-14">
        <h2 className="text-xl font-semibold">All devices in stock</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
