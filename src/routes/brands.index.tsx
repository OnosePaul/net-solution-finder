import { createFileRoute, Link } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { brands, productsForBrand, tierInfo, type BrandTier } from "@/data/brands";

export const Route = createFileRoute("/brands/")({
  head: () => pageHead("Brands we sell and install — TP-Link, Ubiquiti, Hikvision, Deye and more | WiFi Store", "Trusted, serviceable brands for internet, CCTV and solar in Africa — grouped into consumer, professional and enterprise tiers.", "/brands"),
  component: Page,
});

function Page() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Brands" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Networking, security and power equipment brands</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">We don't list every brand. Each one here is chosen because it can be supplied, supported and repaired locally — and each is placed in a tier so you know how it's sold.</p>
      {([1, 2, 3] as BrandTier[]).map((t) => {
        const list = brands.filter((b) => b.tier === t && b.launch);
        return (
          <section key={t} className="mt-10">
            <h2 className="font-display text-2xl font-bold">{tierInfo[t].name}</h2>
            <p className="text-sm text-muted-foreground">{tierInfo[t].sales}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((b) => (
                <Link key={b.slug} to="/brands/$slug" params={{ slug: b.slug }} className="rounded-xl border bg-card p-4 transition-shadow hover:shadow-lift">
                  <p className="font-display text-lg font-bold">{b.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{b.positioning}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{t === 3 ? "By quotation" : `${productsForBrand(b).length} listed models`}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
