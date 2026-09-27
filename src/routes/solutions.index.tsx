import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { problemPrompts } from "@/data/site";
import { solutions } from "@/data/solutions";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/solutions/")({
  head: () => pageHead(
    "Find My Solution — internet, CCTV and power problems solved | WiFi Store",
    "Start from your problem: weak WiFi, internet backup, CCTV without power, office networks, Starlink power and more.",
    "/solutions",
  ),
  component: Solutions,
});

function Solutions() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Solutions" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Find My Solution</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Pick the problem closest to yours. We'll show the products that fit — and tell you when a site survey is the better first step.</p>
      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {problemPrompts.map((p) => (
          <a key={p.text} href={p.to} onClick={() => trackEvent("problem_selected", { problem: p.text })} className="group flex items-center justify-between gap-3 rounded-lg border bg-card px-4 py-4 text-sm font-medium hover:border-foreground">
            “{p.text}” <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
          </a>
        ))}
      </div>

      <h2 className="mt-14 font-display text-2xl font-bold">Detailed solution guides</h2>
      <p className="mt-1 text-sm text-muted-foreground">Causes, recommended products, costs, limits and FAQs for each problem. Or try <Link className="underline" to="/find-my-solution">Find My Solution</Link>, the <Link className="underline" to="/cctv-builder">CCTV builder</Link> or the <Link className="underline" to="/solar-calculator">solar calculator</Link>.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {(["Home", "Business", "Security", "Solar & backup"] as const).map((g) => (
          <div key={g}>
            <p className="eyebrow text-muted-foreground">{g}</p>
            <ul className="mt-2 space-y-1.5 text-sm">{solutions.filter((x) => x.group === g).map((x) => <li key={x.slug}><Link className="underline underline-offset-4" to="/solutions/$slug" params={{ slug: x.slug }}>{x.title}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <WaButton className="mt-8" size="lg" place="solutions" message="Hello WiFi Store, I need help choosing a solution.">Describe your problem on WhatsApp</WaButton>
    </div>
  );
}
