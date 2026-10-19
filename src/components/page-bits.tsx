import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export const SITE_URL = "https://net-solution-finder.lovable.app";

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <Link to="/" className="hover:text-foreground">Home</Link>
      {items.map((i) => (
        <span key={i.label}>
          {" / "}
          {i.to ? <a href={i.to} className="hover:text-foreground">{i.label}</a> : <span className="text-foreground">{i.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function SectionHead({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="eyebrow text-muted-foreground">{eyebrow}</p>}
        <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function pageHead(title: string, description: string, path: string, type = "website", image?: string) {
  const url = new URL(path, SITE_URL).href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith('https://') ? [{ property: 'og:image', content: image }, { name: 'twitter:image', content: image }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: new URL(i.path, SITE_URL).href })),
    }),
  };
}
