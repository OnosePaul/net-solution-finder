import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { SafetyNotices } from "@/components/safety-notices";
import { industryBySlug } from "@/data/industries";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const i = industryBySlug(params.slug);
    if (!i) throw notFound();
    return { i };
  },
  head: ({ loaderData, params }) => loaderData
    ? pageHead(`${loaderData.i.name} — connectivity, CCTV and backup power across Africa | WiFi Store`, `${loaderData.i.intro} Networks, surveillance and solar for ${loaderData.i.name.toLowerCase()}.`, `/industries/${params.slug}`)
    : { meta: [{ title: "Industry not found | WiFi Store" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => <div className="container-page py-16"><h1 className="font-display text-3xl font-bold">Industry not found</h1><Link to="/industries" className="mt-4 inline-block underline">All industries</Link></div>,
  component: Page,
});

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-xl border bg-card p-5">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <ul className="mt-3 space-y-1.5 text-sm">{items.map((x) => <li key={x}>• {x}</li>)}</ul>
    </section>
  );
}

function Page() {
  const { i } = Route.useLoaderData();
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Industries", to: "/industries" }, { label: i.name }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">{i.name}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{i.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link to="/business-enquiries">Request a site survey</Link></Button>
        <Button asChild size="lg" variant="outline"><Link to="/business-enquiries">Request a quotation</Link></Button>
        <WaButton size="lg" place={`industry-${i.slug}`} message={`Hello WiFi Store, I'd like to discuss a ${i.name} project.`} />
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Block title="Industry challenges" items={i.challenges} />
        <Block title="Connectivity solutions" items={i.connectivity} />
        <Block title="Security & surveillance" items={i.security} />
        <Block title="Solar & backup power" items={i.power} />
        <Block title="Example equipment" items={i.equipment} />
        <Block title="Typical project scope" items={i.scope} />
      </div>
      <section className="mt-6 rounded-xl border bg-card p-5">
        <h2 className="font-display text-lg font-semibold">Installation requirements</h2>
        <p className="mt-2 text-sm">{i.install}</p>
      </section>
      <section className="mt-6 rounded-xl border border-dashed p-5">
        <h2 className="font-display text-lg font-semibold">Case studies</h2>
        <p className="mt-2 text-sm text-muted-foreground">Project examples will be published here once clients approve them.</p>
      </section>
      <SafetyNotices dept="security" className="mt-6" />
      <SafetyNotices dept="power" className="mt-4" />
    </div>
  );
}
