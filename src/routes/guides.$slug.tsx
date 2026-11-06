import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Crumbs, pageHead, breadcrumbLd, SITE_URL } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { EnquiryForm } from "@/components/enquiry-form";
import { guideBySlug } from "@/data/guides";
import { guideDocBySlug, isGuideIndexable, type GuideDoc } from "@/data/guide-docs";
import { products } from "@/data/catalog";
import { trackEvent } from "@/lib/analytics";
import { useEffect } from "react";

export const Route = createFileRoute("/guides/$slug")({
  validateSearch: (s: Record<string, unknown>): { draft?: 1 } => (s["draft"] === "1" || s["draft"] === 1 ? { draft: 1 } : {}),
  loaderDeps: ({ search }) => ({ draft: search.draft }),
  loader: ({ params, deps }) => {
    const legacy = guideBySlug(params.slug);
    const doc = guideDocBySlug(params.slug);
    if (!legacy && !doc) throw notFound();
    // An upgraded URL keeps its existing content until the new version is reviewed.
    const showDoc = doc && (doc.review || !legacy || deps.draft) ? doc : undefined;
    return { legacy, doc: showDoc };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Guide unavailable | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const path = `/guides/${params.slug}`;
    const crumbs = breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: "", path }]);
    const { doc, legacy } = loaderData;
    if (doc) {
      const h = pageHead(doc.seoTitle, doc.description, path, "article");
      const crumbsLd = breadcrumbLd([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: doc.h1, path }]);
      return {
        ...h,
        meta: [...h.meta, ...(isGuideIndexable(doc) ? [] : [{ name: "robots", content: "noindex" }])],
        scripts: [
          { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: doc.h1, description: doc.description, datePublished: doc.published, dateModified: doc.updated, author: { "@type": "Organization", name: doc.author }, ...(doc.review ? { reviewedBy: { "@type": "Person", name: doc.review.by, jobTitle: doc.review.role }, lastReviewed: doc.review.on } : {}), publisher: { "@type": "Organization", name: "WiFi Store", url: SITE_URL }, mainEntityOfPage: new URL(path, SITE_URL).href }) },
          ...(doc.faqs.length ? [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: doc.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }] : []),
          crumbsLd,
        ],
      };
    }
    const g = legacy!;
    return {
      ...pageHead(`${g.title} | WiFi Store`, g.summary, path, "article"),
      scripts: [
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary }) },
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) },
        { ...crumbs, children: crumbs.children.replace('"name":""', `"name":${JSON.stringify(g.title)}`) },
      ],
    };
  },
  notFoundComponent: () => <div className="container-page py-16"><h1 className="font-display text-3xl font-bold">Guide not found</h1><Link to="/guides" className="mt-4 inline-block underline">All guides</Link></div>,
  component: Page,
});

function Page() {
  const { doc, legacy } = Route.useLoaderData();
  const slug = doc?.slug ?? legacy!.slug;
  useEffect(() => trackEvent("guide_viewed", { guide: slug }), [slug]);
  if (doc) return <GuideTemplate g={doc} />;
  const g = legacy!;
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

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function GuideTemplate({ g }: { g: GuideDoc }) {
  const items = g.products.map((x) => ({ ...x, p: products.find((p) => p.slug === x.slug) })).filter((x) => x.p);
  const toc = [...g.sections.map((s) => ({ id: s.id, h: s.h })), ...(g.tariffs ? [{ id: "prices", h: "Verified plan prices" }] : []), { id: "products", h: "Recommended equipment" }, { id: "faqs", h: "Customer questions" }, { id: "sources", h: "Sources and review" }];
  return (
    <article className="container-page max-w-3xl py-10">
      <Crumbs items={[{ label: "Guides", to: "/guides" }, { label: g.h1 }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">{g.h1}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        By {g.author} · Published {fmt(g.published)}{g.updated !== g.published && <> · Updated {fmt(g.updated)}</>}
        {g.review ? <> · Technically reviewed by {g.review.by}, {g.review.role}, on {fmt(g.review.on)}</> : <> · Awaiting technical review</>}
      </p>
      <p className="mt-5 text-lg leading-relaxed">{g.answer}</p>

      <div tabIndex={0} role="region" aria-label={g.table.caption} className="mt-8 overflow-x-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring">
        <table className="w-full min-w-[520px] text-sm">
          <caption className="p-3 text-left font-display font-semibold">{g.table.caption}</caption>
          <thead><tr className="border-y bg-muted/50 text-left">{g.table.head.map((h, i) => <th key={i} scope="col" className="p-3">{h}</th>)}</tr></thead>
          <tbody>{g.table.rows.map((r) => <tr key={r[0]} className="border-b last:border-0">{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="p-3 text-left font-medium">{c}</th> : <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>

      <nav aria-label="Contents" className="mt-8 rounded-lg border bg-card p-4">
        <p className="eyebrow text-muted-foreground">On this page</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="underline underline-offset-4">{t.h}</a></li>)}</ol>
      </nav>

      {g.sections.map((s) => (
        <section key={s.id} id={s.id} className="mt-10 scroll-mt-24">
          <h2 className="font-display text-2xl font-semibold">{s.h}</h2>
          {s.p.map((p) => <p key={p} className="mt-3 leading-relaxed">{p}</p>)}
          {s.list && <ul className="mt-3 list-disc space-y-1 pl-5">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
        </section>
      ))}

      {g.tariffs && <section id="prices" className="mt-10 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold">Verified plan prices</h2>
        {g.tariffs.map((tb) => (
          <div key={tb.caption} className="mt-6">
            <div tabIndex={0} role="region" aria-label={tb.caption} className="overflow-x-auto rounded-lg border focus-visible:outline-2 focus-visible:outline-ring">
              <table className="w-full min-w-[520px] text-sm">
                <caption className="p-3 text-left font-display font-semibold">{tb.caption}</caption>
                <thead><tr className="border-y bg-muted/50 text-left">{tb.head.map((h) => <th key={h} scope="col" className="p-3">{h}</th>)}</tr></thead>
                <tbody>{tb.rows.map((r) => <tr key={r[0]} className="border-b last:border-0">{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="p-3 text-left font-medium">{c}</th> : <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{tb.note} Verified {fmt(tb.verified)} on <a href={tb.source.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{tb.source.label}</a>.</p>
          </div>
        ))}
      </section>}

      <section id="products" className="mt-10 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold">Recommended equipment</h2>
        <p className="mt-2 text-sm text-muted-foreground">Current price and availability are shown on each product page.</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">{items.map(({ p, why }) => (
          <li key={p!.slug}><Link to="/product/$slug" params={{ slug: p!.slug }} onClick={() => trackEvent("guide_product_clicked", { guide: g.slug, product: p!.slug, page_type: "guide" })} className="block h-full rounded-lg border bg-card p-4 hover:border-foreground">
            <span className="block font-semibold">{p!.name}</span><span className="mt-1 block text-sm text-muted-foreground">{why}</span>
          </Link></li>
        ))}</ul>
      </section>

      <section id="faqs" className="mt-10 scroll-mt-24">
        <h2 className="font-display text-2xl font-semibold">Customer questions</h2>
        <dl className="mt-3 space-y-4">{g.faqs.map((f) => <div key={f.q}><dt className="font-semibold">{f.q}</dt><dd className="mt-1 text-muted-foreground">{f.a}</dd></div>)}</dl>
      </section>

      <section id="sources" className="mt-10 scroll-mt-24 rounded-lg border bg-card p-5 text-sm">
        <h2 className="font-display text-xl font-semibold">Sources and review</h2>
        <p className="mt-1 text-muted-foreground">{g.review ? `Technical details checked by ${g.review.by} (${g.review.role}) on ${fmt(g.review.on)}.` : "This guide is awaiting sign-off by a named technical reviewer. Check plan terms with the provider before buying."}</p>
        <ul className="mt-2 list-disc pl-5">{g.sources.map((x) => <li key={x.url}><a href={x.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{x.label}</a></li>)}</ul>
      </section>

      <div className="mt-8 rounded-lg border p-5">
        <p className="eyebrow text-muted-foreground">Related</p>
        <ul className="mt-2 space-y-1">{g.related.map((l) => <li key={l.to}><a className="underline" href={l.to}>{l.label}</a></li>)}</ul>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">{g.next.label}</h2>
        <WaButton className="mt-4" place={`guide-${g.slug}`} message={g.next.message}>Chat on WhatsApp</WaButton>
        <div className="mt-6"><EnquiryForm kind={`consultation request from the guide "${g.h1}"`} prefix="GDE" fields={[{ name: "service", label: "I need", type: "select", options: ["Consultation", "Site survey", "Product quotation", "Installation"], required: true }, { name: "name", label: "Your name", required: true }, { name: "phone", label: "Phone or WhatsApp", type: "tel", required: true }, { name: "location", label: "Area / address", required: true }, { name: "need", label: "What do you need help with?", type: "textarea" }]} /></div>
      </section>
    </article>
  );
}
