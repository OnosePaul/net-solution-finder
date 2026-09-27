import { createFileRoute, Link } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { categories, departments, deptRoute, productsInCategory } from "@/data/catalog";

export const Route = createFileRoute("/shop")({
  head: () => pageHead(
    "Shop internet, CCTV and solar products | WiFi Store",
    "Browse every category: routers, MiFi, mesh WiFi, access points, CCTV, recorders, access control, inverters, batteries and solar.",
    "/shop",
  ),
  component: Shop,
});

function Shop() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Shop" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Shop all products</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Three departments, one place. Every product page explains who it's for and what it can't do.</p>
      {departments.map((d) => (
        <section key={d.id} className="mt-12">
          <div className="flex items-baseline justify-between gap-3 border-b pb-3">
            <h2 className="font-display text-2xl font-bold">{d.name}</h2>
            <Link to={deptRoute[d.slug]} className="text-sm font-medium underline underline-offset-4">View department</Link>
          </div>
          <div className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {d.subgroups.map((g) => (
              <div key={g.id}>
                <p className="eyebrow text-muted-foreground">{g.name}</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {categories.filter((c) => c.dept === d.id && c.sub === g.id && !c.canonical).map((c) => (
                    <li key={c.slug}>
                      <Link to="/$category" params={{ category: c.slug }} className="hover:underline">
                        {c.name} <span className="text-muted-foreground">({productsInCategory(c.slug).length})</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
