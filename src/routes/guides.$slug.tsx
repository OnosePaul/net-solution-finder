import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { guideBySlug } from "@/data/guides";
import { trackEvent } from "@/lib/analytics";
import { useEffect } from "react";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const g = guideBySlug(params.slug);
    if (!g) throw notFound();
    return { g };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Guide not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const { g } = loaderData;
    return {
      ...pageHead(`${g.title} | WiFi Store`, g.summary, `/guides/${params.slug}`, "article"),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary }) },
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) },
      ],
    };
  },
  notFoundComponent: () => <div className="container-page py-16"><h1 className="font-display text-3xl font-bold">Guide not found</h1><Link to="/guides" className="mt-4 inline-block underline">All guides</Link></div>,
  component: Page,
});

function Page() {
  const { g } = Route.useLoaderData();
  useEffect(() => trackEvent("guide_viewed", { guide: g.slug }), [g.slug]);
  return (
    <article className="container-page max-w-3xl py-10">
      <Crumbs items={[{ label: "Guides", to: "/guides" }, { label: g.title }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">{g.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{g.summary}</p>
      {g.sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="font-display text-2xl font-semibold">{s.h}</h2>
          {s.p.map((p) => <p key={p} className="mt-3 leading-relaxed">{p}</p>)}
        </section>
      ))}
      <h2 className="mt-10 font-display text-2xl font-semibold">FAQs</h2>
      <dl className="mt-3 space-y-3">{g.faqs.map((f) => <div key={f.q}><dt className="font-semibold">{f.q}</dt><dd className="text-muted-foreground">{f.a}</dd></div>)}</dl>
      <div className="mt-10 rounded-xl border bg-card p-5">
        <p className="eyebrow text-muted-foreground">Related</p>
        <ul className="mt-2 space-y-1">{g.links.map((l) => <li key={l.to}><a className="underline" href={l.to}>{l.label}</a></li>)}</ul>
      </div>
      <WaButton className="mt-6" place={`guide-${g.slug}`} message={`Hello WiFi Store, I read "${g.title}" and have a question.`}>Ask a specialist</WaButton>
    </article>
  );
}
