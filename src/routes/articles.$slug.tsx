import { createFileRoute, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Crumbs, pageHead } from "@/components/page-bits";
import { getArticle } from "@/lib/articles.functions";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    const article = await getArticle({ data: { slug: params.slug } });
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const a = loaderData.article;
    return pageHead(`${a.title} | WiFi Store`, a.summary || a.title, `/articles/${a.slug}`, "article");
  },
  notFoundComponent: ArticleMissing,
  component: ArticlePage,
});

function ArticleMissing() {
  return <div className="container-page py-16"><h1 className="font-display text-2xl font-bold">Article not found</h1></div>;
}

function render(body: string): ReactNode[] {
  return body.split(/\n\s*\n/).map((block, i) => {
    const t = block.trim();
    if (t.startsWith("### ")) return <h3 key={i} className="mt-6 font-display text-lg font-semibold">{t.slice(4)}</h3>;
    if (t.startsWith("## ")) return <h2 key={i} className="mt-8 font-display text-2xl font-bold">{t.slice(3)}</h2>;
    if (t.startsWith("# ")) return <h2 key={i} className="mt-8 font-display text-2xl font-bold">{t.slice(2)}</h2>;
    const lines = t.split("\n");
    if (lines.every((l) => /^\s*[-*] /.test(l))) return <ul key={i} className="mt-4 list-disc space-y-1 pl-6">{lines.map((l, j) => <li key={j}>{l.replace(/^\s*[-*] /, "")}</li>)}</ul>;
    return <p key={i} className="mt-4 whitespace-pre-line leading-relaxed">{t}</p>;
  });
}

function ArticlePage() {
  const { article: a } = Route.useLoaderData();
  return (
    <article className="container-page max-w-3xl py-10">
      <Crumbs items={[{ label: "Articles", to: "/articles" }, { label: a.title }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">{a.title}</h1>
      {a.published_at && <p className="mt-2 text-sm text-muted-foreground">{new Date(a.published_at).toLocaleDateString("en-NG", { dateStyle: "long" })}</p>}
      {a.summary && <p className="mt-4 text-lg">{a.summary}</p>}
      <div>{render(a.body)}</div>
    </article>
  );
}
