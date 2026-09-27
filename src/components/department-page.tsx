import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { SafetyNotices } from "@/components/safety-notices";
import { categories, categoryGroups, departments, products, type DepartmentId } from "@/data/catalog";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export function DepartmentPage({ id }: { id: DepartmentId }) {
  const dept = departments.find((d) => d.id === id)!;
  const groups = categoryGroups.filter((g) => dept.groups.includes(g.id));
  const catSlugs = new Set(categories.filter((c) => dept.groups.includes(c.group)).map((c) => c.slug));
  const items = products.filter((p) => catSlugs.has(p.category)).slice(0, 8);

  return (
    <div className="container-page py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
        <Link to="/shop" className="hover:text-foreground">Shop</Link> /{" "}
        <span className="text-foreground">{dept.name}</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold md:text-4xl">{dept.name}</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">{dept.intro}</p>
      <SafetyNotices group={dept.groups[0]!} className="mt-5 max-w-3xl" />

      {groups.map((group) => (
        <section key={group.id} className="mt-10">
          {groups.length > 1 && <h2 className="text-xl font-semibold">{group.name}</h2>}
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

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Popular in {dept.name}</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section className="mt-12 flex flex-col items-start gap-4 rounded-2xl surface-ink p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">Need a complete system?</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Tell us about the site and we'll prepare an equipment list and quotation.
          </p>
        </div>
        <Button asChild size="lg" className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
          <a
            href={whatsappLink(`Hello WiFi Store, I'd like a quote for ${dept.name.toLowerCase()}.`)}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("whatsapp_clicked", { place: `dept_${dept.id}` })}
          >
            <MessageCircle /> Request a quote
          </a>
        </Button>
      </section>
    </div>
  );
}

export function departmentHead(id: DepartmentId) {
  const d = departments.find((x) => x.id === id)!;
  const title = `${d.name} in Nigeria — ${d.tagline} | WiFi Store`;
  return {
    meta: [
      { title },
      { name: "description", content: d.intro },
      { property: "og:title", content: title },
      { property: "og:description", content: d.intro },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: `/${d.slug}` },
    ],
    links: [{ rel: "canonical", href: `/${d.slug}` }],
  };
}
