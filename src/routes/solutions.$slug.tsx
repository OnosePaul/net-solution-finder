import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { ProductCard } from "@/components/product-card";
import { productBySlug, categoryBySlug, type Product } from "@/data/catalog";
import { solutionBySlug, solutions } from "@/data/solutions";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const s = solutionBySlug(params.slug);
    if (!s) throw notFound();
    return { s };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Solution not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const { s } = loaderData;
    const h = pageHead(`${s.title} — causes, solutions and costs | WiFi Store`, s.problem, `/solutions/${params.slug}`, "article");
    return {
      ...h,
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }],
    };
  },
  notFoundComponent: () => <div className="container-page py-16"><h1 className="font-display text-3xl font-bold">Solution not found</h1><Link to="/solutions" className="mt-4 inline-block underline">All solutions</Link></div>,
  component: Page,
});

const list = (slugs: string[]) => slugs.map(productBySlug).filter(Boolean) as Product[];

function Page() {
  const { s } = Route.useLoaderData();
  const related = solutions.filter((x) => x.group === s.group && x.slug !== s.slug).slice(0, 4);
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Solutions", to: "/solutions" }, { label: s.title }]} />
      <p className="eyebrow mt-4 text-muted-foreground">{s.group}</p>
      <h1 className="mt-1 font-display text-3xl font-bold md:text-5xl">{s.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{s.problem}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link to="/business-enquiries">Request a quote</Link></Button>
        <WaButton size="lg" place={`solution-${s.slug}`} message={`Hello WiFi Store, I need help with: ${s.title}.`} />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="font-display text-xl font-semibold">Likely causes</h2>
          <ul className="mt-3 space-y-2 text-sm">{s.causes.map((c) => <li key={c}>• {c}</li>)}</ul>
        </section>
        <section className="rounded-xl border bg-card p-5">
          <h2 className="font-display text-xl font-semibold">Recommended solution</h2>
          <p className="mt-3 text-sm">{s.solution}</p>
          <p className="mt-3 text-sm"><strong>Installation:</strong> {s.installation}</p>
          {s.cost && <p className="mt-1 text-sm"><strong>Estimated cost:</strong> {s.cost}</p>}
        </section>
      </div>

      <section className="mt-6 rounded-xl border border-warning/40 bg-warning/10 p-5">
        <h2 className="flex items-center gap-2 font-display text-lg font-semibold"><AlertTriangle className="size-5" /> Expected limitations</h2>
        <ul className="mt-2 space-y-1 text-sm">{s.limits.map((l) => <li key={l}>• {l}</li>)}</ul>
      </section>

      <h2 className="mt-12 font-display text-2xl font-bold">Required products</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list(s.required).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      {s.optional.length > 0 && <>
        <h2 className="mt-10 font-display text-2xl font-bold">Optional products</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list(s.optional).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </>}
      <p className="mt-4 text-sm text-muted-foreground">Recommendations are based on fit for the problem, not price.</p>

      <h2 className="mt-12 font-display text-2xl font-bold">FAQs</h2>
      <dl className="mt-4 space-y-4">{s.faqs.map((f) => <div key={f.q}><dt className="font-semibold"><CheckCircle2 className="mr-1 inline size-4" />{f.q}</dt><dd className="mt-1 text-sm text-muted-foreground">{f.a}</dd></div>)}</dl>
      {s.review && <div className="mt-8 rounded-lg border bg-card p-4 text-sm"><h2 className="font-display font-semibold">Sources and review</h2><p className="mt-1 text-muted-foreground">Technically reviewed by {s.review.by} on {s.review.on}.</p><ul className="mt-2 list-disc pl-5">{s.review.sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{x.label}</a></li>)}</ul></div>}

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div><h3 className="eyebrow text-muted-foreground">Related categories</h3><ul className="mt-2 space-y-1 text-sm">{s.categories.map((c) => <li key={c}><a className="underline" href={`/${c}`}>{categoryBySlug(c)?.name ?? c}</a></li>)}</ul></div>
        <div><h3 className="eyebrow text-muted-foreground">Related solutions</h3><ul className="mt-2 space-y-1 text-sm">{related.map((r) => <li key={r.slug}><Link className="underline" to="/solutions/$slug" params={{ slug: r.slug }}>{r.title}</Link></li>)}</ul></div>
        <div><h3 className="eyebrow text-muted-foreground">Tools</h3><ul className="mt-2 space-y-1 text-sm"><li><Link className="underline" to="/find-my-solution">Find My Solution</Link></li><li><Link className="underline" to="/cctv-builder">CCTV builder</Link></li><li><Link className="underline" to="/solar-calculator">Solar calculator</Link></li><li><Link className="underline" to="/guides">Guides</Link></li></ul></div>
      </div>
    </div>
  );
}
