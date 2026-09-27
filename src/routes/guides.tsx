import { createFileRoute } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { guideTopics } from "@/data/site";

export const Route = createFileRoute("/guides")({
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
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Guides</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Honest buying advice — theoretical vs real speeds, maximum vs recommended users, and when you need a site survey. Articles are being written.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {guideTopics.map((g) => (
          <li key={g} className="rounded-lg border bg-card p-5">
            <span className="eyebrow text-muted-foreground">Coming soon</span>
            <span className="mt-2 block font-display font-semibold">{g}</span>
          </li>
        ))}
      </ul>
      <WaButton className="mt-8" place="guides" message="Hello WiFi Store, I have a question before buying.">Ask us instead</WaButton>
    </div>
  );
}
