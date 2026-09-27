import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { categories, departments, products } from "@/data/catalog";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop internet, CCTV and solar products | WiFi Store" },
      {
        name: "description",
        content:
          "Browse routers, MiFi, mesh WiFi, access points, CCTV and IP cameras, NVRs, inverters, solar batteries and panels, with honest guidance.",
      },
      { property: "og:title", content: "Shop internet, security and power products | WiFi Store" },
      {
        property: "og:description",
        content: "Networking, surveillance and solar backup categories with realistic guidance.",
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
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">Shop all products</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Pick a category, or scroll down for the full list of devices we currently stock.
      </p>

      {departments.map((d) => (
        <section key={d.id} className="mt-10">
          <h2 className="text-xl font-semibold">
            <Link to={`/${d.slug}`} className="hover:text-primary">{d.name}</Link>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{d.tagline}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {categories
              .filter((c) => d.groups.includes(c.group))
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
        <h2 className="text-xl font-semibold">All products in stock</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
