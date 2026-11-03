import { createFileRoute, Link } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { guides } from "@/data/guides";
import { guideDocs } from "@/data/guide-docs";

export const Route = createFileRoute("/guides/")({
  head: () => pageHead(
    "Guides — choosing routers, WiFi, CCTV and inverters | WiFi Store",
    "Plain-English buying guides for routers, mesh WiFi, CCTV and solar backup in Nigeria.",
    "/guides",
  ),
  component: Guides,
});

function Guides() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Guides" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Practical internet, security and power buying guides</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Honest buying advice — theoretical vs real speeds, maximum vs recommended users, and when you need a site survey.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[...guideDocs.filter((d) => !d.upgrades).map((d) => ({ slug: d.slug, title: d.h1, summary: d.description })), ...guides.map((g) => { const d = guideDocs.find((x) => x.slug === g.slug && x.review); return d ? { slug: g.slug, title: d.h1, summary: d.description } : g; })].map((g) => (
          <li key={g.slug}>
            <Link to="/guides/$slug" params={{ slug: g.slug }} className="block h-full rounded-lg border bg-card p-5 hover:border-foreground">
              <span className="block font-display font-semibold">{g.title}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{g.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
      <WaButton className="mt-8" place="guides" message="Hello WiFi Store, I have a question before buying.">Ask us instead</WaButton>
    </div>
  );
}
