import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ProductCard } from "@/components/product-card";
import { SafetyNotices } from "@/components/safety-notices";
import { SpeedTestBanner } from "@/components/speed-test-banner";
import { Crumbs } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { Button } from "@/components/ui/button";
import { categories, departmentById, type DepartmentId } from "@/data/catalog-metadata";
import { useSuspenseQuery } from '@tanstack/react-query';
import { departmentQuery } from '@/lib/catalogue-queries';
import { trackEvent } from "@/lib/analytics";
import { pageHead } from "@/components/page-bits";

export function DepartmentPage({ id }: { id: DepartmentId }) {
  const d = departmentById(id);
  const { data: { counts, popular } } = useSuspenseQuery(departmentQuery(id));
  useEffect(() => trackEvent("department_viewed", { dept: id }), [id]);
  const inDept = categories.filter((c) => c.dept === id && !c.canonical);
  const shared = categories.filter((c) => d.shared.includes(c.slug));

  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Shop", to: "/shop" }, { label: d.name }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">{d.name}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{d.intro}</p>
      <SafetyNotices dept={id} className="mt-5 max-w-3xl" />

      {d.subgroups.map((g) => {
        const cats = [...inDept.filter((c) => c.sub === g.id)];
        if (!cats.length) return null;
        return (
          <section key={g.id} className="mt-10">
            <h2 className="font-display text-xl font-semibold">{g.name}</h2>
            <CategoryGrid cats={cats} counts={counts} />
          </section>
        );
      })}
      {shared.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold">Also used here</h2>
          <CategoryGrid cats={shared} counts={counts} />
        </section>
      )}

      {popular.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold">Popular in {d.name}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}

      <div className="mt-14"><SpeedTestBanner /></div>

      <section className="mt-14 flex flex-col items-start gap-4 rounded-2xl surface-ink p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">Need a complete system?</h2>
          <p className="mt-1 text-sm text-ink-muted">Tell us about the site and our team will prepare an equipment list and quotation.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="lg" className="bg-signal text-signal-foreground hover:bg-signal/90">
            <Link to="/business-enquiries">Request a quote</Link>
          </Button>
          <WaButton size="lg" place={`dept_${id}`} message={`Hello WiFi Store, I need help with ${d.name.toLowerCase()}.`} />
        </div>
      </section>
    </div>
  );
}

function CategoryGrid({ cats, counts }: { cats: typeof categories; counts: Record<string, number> }) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cats.map((c) => {
        const n = counts[c.slug] ?? 0;
        return (
          <Link key={c.slug} to="/$category" params={{ category: c.slug }} className="rounded-lg border bg-card p-4 transition-colors hover:border-foreground">
            <h3 className="font-display text-sm font-semibold">{c.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>
            <p className="mt-2 text-xs text-muted-foreground">{n ? `${n} product${n > 1 ? "s" : ""}` : "Available on request"}</p>
          </Link>
        );
      })}
    </div>
  );
}

export function departmentHead(id: DepartmentId) {
  const d = departmentById(id);
  return pageHead(`${d.name} — ${d.tagline} | WiFi Store`, d.intro, `/${d.slug}`);
}
