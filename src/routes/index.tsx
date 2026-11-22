import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { industryPages } from "@/data/industries";
import { lazy, Suspense, useState } from "react";
import { ArrowRight, Building2, Cctv, Home, Sun, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { SectionHead, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { categoryBySlug } from "@/data/catalog-metadata";
import { useSuspenseQuery } from "@tanstack/react-query";
import { homeProductsQuery } from "@/lib/catalogue-queries";
import type { ProductCardData } from "@/lib/catalogue-selection";
import { guideDocs, isGuideIndexable } from "@/data/guide-docs";
import { industries, services } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { heroMedia } from '@/lib/hero-media';
import storeLogo from "@/assets/performance/store-mark.webp.asset.json";
import { isSpeedTestHost } from "@/lib/speed-provider";
import { speedHead } from '@/lib/speed-head';
import { SpeedTestBanner } from "@/components/speed-test-banner";
import { targetedPages } from '@/data/targeted-page-content';
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";

const currentHost = createIsomorphicFn()
  .server(() => getRequestHost())
  .client(() => window.location.host);

const SpeedTest = lazy(() => import('@/components/speed-test').then((module) => ({ default: module.SpeedTest })));

export const Route = createFileRoute("/")({
  loader: async ({ context }) => { if (!isSpeedTestHost(currentHost())) await context.queryClient.ensureQueryData(homeProductsQuery()); },
  errorComponent: () => <div role="alert" className="container-page py-10">Products could not be loaded. Please refresh this page.</div>,
  notFoundComponent: () => <div className="container-page py-10">WiFi Store page not found.</div>,
  head: () => isSpeedTestHost(currentHost()) ? speedHead() : (() => {
    const head = pageHead(
    targetedPages['/']?.title ?? 'WiFi Store Nigeria',
    targetedPages['/']?.description ?? '',
    "/",
    );
    return { ...head, links: [...head.links, { rel: 'preload', as: 'image', href: heroMedia.src, imageSrcSet: heroMedia.srcSet, imageSizes: heroMedia.sizes, fetchPriority: 'high' }] };
  })(),
  component: HomePage,
});

const popularCats = ["wifi-extenders", "4g-routers", "5g-routers", "mesh-wifi", "access-points", "starlink-accessories", "cctv-cameras", "solar-cctv", "nvrs", "hybrid-inverters", "lithium-batteries", "router-ups"];



function HomePage() {
  // fast.wifistore.ng serves the speed test at / with no path extension.
  if (isSpeedTestHost(currentHost())) return <Suspense><SpeedTest /></Suspense>;
  return <StoreHomePage />;
}

function StoreHomePage() {
  const { data: products } = useSuspenseQuery(homeProductsQuery());
  const pick = (slugs: string[]) => slugs.flatMap(slug => { const p = products.find(p => p.slug === slug); return p ? [p] : []; });
  return (
    <>
      <Hero />
      <div className="container-page space-y-20 py-16">
        <AiExpertInvitation />
        <PopularCategories />
        <SpeedTestBanner />
        <QuickFinder />
        <SolutionBand icon={Home} eyebrow="For homes" title="Home solutions" items={[
          { t: "Weak WiFi in some rooms", d: "Mesh or an extender, depending on the house", to: "/mesh-wifi" },
          { t: "Internet when fibre isn't available", d: "4G and 5G routers with a SIM", to: "/4g-routers" },
          { t: "Internet on the move", d: "MiFi and pocket WiFi", to: "/mifi" },
        ]} products={pick(["nodewave-mesh-3pack", "hexanet-4g-router-a12", "roam-pocket-mifi-m3"])} />
        <SolutionBand icon={Building2} eyebrow="For businesses" title="Business solutions" items={[
          { t: "Office WiFi for many staff", d: "Ceiling access points on PoE", to: "/access-points" },
          { t: "Stay online when a line fails", d: "Dual-WAN routers with failover", to: "/business-routers" },
          { t: "Connect two buildings", d: "Outdoor wireless bridges", to: "/outdoor-access-points" },
        ]} products={pick(["nodewave-ceiling-ap-6", "nodewave-dual-wan-router-b2", "nodewave-poe-switch-8"])} />
        <SolutionBand icon={Cctv} eyebrow="Security" title="Security solutions" items={[
          { t: "Watch my shop or home remotely", d: "WiFi and IP cameras", to: "/cctv-cameras" },
          { t: "CCTV with no electricity", d: "4G solar camera kits", to: "/solar-cctv" },
          { t: "Staff attendance and doors", d: "Biometric and access control", to: "/biometric-attendance" },
        ]} products={pick(["clearsight-wifi-bullet-3mp", "clearsight-4g-solar-cam", "clearsight-nvr-8-poe"])} />
        <SolutionBand icon={Sun} eyebrow="Power" title="Solar and backup solutions" items={[
          { t: "Keep the router on in outages", d: "12V mini UPS", to: "/router-ups" },
          { t: "Power Starlink off-grid", d: "Portable power stations", to: "/portable-power-stations" },
          { t: "Home or office solar", d: "Hybrid inverters, lithium, panels", to: "/hybrid-inverters" },
        ]} products={pick(["voltkeep-router-mini-ups", "powerpod-station-500", "sunvolt-hybrid-inverter-3-5kva"])} note="Actual solar performance depends on sunlight, load, battery condition, temperature, cable losses and installation quality." />
        <Industries />
        <section>
          <SectionHead eyebrow="Popular" title="Popular products" action={<Link to="/shop" className="text-sm font-medium underline underline-offset-4">Shop all</Link>} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pick(["hexanet-5g-home-router", "nodewave-mesh-3pack", "clearsight-ip-dome-4mp", "powerpod-station-500", "roam-pocket-mifi-m3", "idgate-fingerprint-f20", "sunvolt-lithium-24v-100ah", "nodewave-ceiling-ap-6"]).map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
        <Installation />
        <Guides />
        <EnterpriseCta />
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="surface-ink relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="container-page relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-signal">Internet · Security · Power · Installation</p>
          <h1 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold md:text-6xl">
            WiFi Store Nigeria — Internet, CCTV & <span className="text-signal-gradient">Solar</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink-muted">
            {targetedPages['/']?.intro}
          </p>
          <p className="mt-3 max-w-xl text-sm text-ink-muted">For mobile data, start with <Link to="/$category" params={{ category: 'mifi' }} className="underline">MiFi</Link> or a <Link to="/$category" params={{ category: '5g-routers' }} className="underline">5G router</Link>. For weak rooms, compare <Link to="/$category" params={{ category: 'mesh-wifi' }} className="underline">mesh WiFi</Link>. Camera storage and solar loads need their own installation plan.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-signal text-signal-foreground hover:bg-signal/90"><Link to="/find-my-solution">Find My Solution <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"><Link to="/shop">Shop Products</Link></Button>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <Link to="/business-enquiries" className="font-medium underline underline-offset-4">Request a Quote</Link>
            <WaButton size="sm" place="hero" message="Hello WiFi Store, I need advice.">Chat on WhatsApp</WaButton>
          </div>
        </div>
        <img src={heroMedia.src} srcSet={heroMedia.srcSet} sizes={heroMedia.sizes} alt="WiFi router, mesh unit and backup power device" width={1600} height={1200} loading="eager" fetchPriority="high" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
      </div>
    </section>
  );
}

function AiExpertInvitation() {
  return (
    <section aria-labelledby="ai-expert-heading" className="border-y py-8 md:py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <img src={storeLogo.url} alt="" width="48" height="48" className="size-12 shrink-0" />
          <div>
            <p className="eyebrow text-primary">Internet · Security · Power</p>
            <h2 id="ai-expert-heading" className="mt-2 font-display text-2xl font-bold md:text-3xl">AI Solution Expert</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">What do you need to fix? Ask about weak WiFi, CCTV or backup power for your home or business.</p>
            <p className="mt-2 text-sm text-muted-foreground">Our team confirms availability, compatibility and installation requirements before you order.</p>
          </div>
        </div>
        <Button asChild size="lg" className="h-auto min-h-12 w-full shrink-0 whitespace-normal md:w-auto">
          <Link to="/wifistore-solution-expert">Ask the AI Solution Expert <ArrowRight /></Link>
        </Button>
      </div>
    </section>
  );
}

function PopularCategories() {
  return (
    <section>
      <SectionHead eyebrow="Browse" title="Popular categories" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {popularCats.map((s) => {
          const c = categoryBySlug(s)!;
          return (
            <Link key={s} to="/$category" params={{ category: s }} className="rounded-lg border bg-card p-4 transition-colors hover:border-foreground">
              <span className="font-display text-sm font-semibold">{c.name}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{c.tagline}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

const goals = { Internet: ["Home", "Office", "Shop", "Remote location"], Security: ["Home", "Shop", "Warehouse", "Farm"], "Backup power": ["Router", "Starlink", "CCTV", "Home"] } as const;
const finderMap: Record<string, string> = {
  "Internet-Home": "/mesh-wifi", "Internet-Office": "/access-points", "Internet-Shop": "/4g-routers", "Internet-Remote location": "/starlink-accessories",
  "Security-Home": "/wifi-cameras", "Security-Shop": "/cctv-cameras", "Security-Warehouse": "/ip-cameras", "Security-Farm": "/solar-cctv",
  "Backup power-Router": "/router-ups", "Backup power-Starlink": "/portable-power-stations", "Backup power-CCTV": "/cctv-backup-power", "Backup power-Home": "/hybrid-inverters",
};

function QuickFinder() {
  const [goal, setGoal] = useState<keyof typeof goals | null>(null);
  const navigate = useNavigate();
  return (
    <section className="rounded-2xl border bg-card p-6 md:p-10">
      <p className="eyebrow text-muted-foreground">Find My Solution</p>
      <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">Two quick questions</h2>
      <p className="mt-6 text-sm font-semibold">1. What are you trying to achieve?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(goals) as (keyof typeof goals)[]).map((g) => (
          <button key={g} onClick={() => setGoal(g)} aria-pressed={goal === g} className={`rounded-full border px-4 py-2 text-sm font-medium ${goal === g ? "border-foreground bg-foreground text-background" : "hover:border-foreground"}`}>{g}</button>
        ))}
      </div>
      {goal && (
        <>
          <p className="mt-6 text-sm font-semibold">2. What is it for?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {goals[goal].map((w) => (
              <button key={w} onClick={() => { trackEvent("problem_selected", { goal, where: w }); navigate({ href: finderMap[`${goal}-${w}`]! }); }} className="rounded-full border bg-signal/30 px-4 py-2 text-sm font-medium hover:border-foreground">{w} →</button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function SolutionBand({ icon: Icon, eyebrow, title, items, products: prods, note }: {
  icon: typeof Home; eyebrow: string; title: string; items: { t: string; d: string; to: string }[]; products: ProductCardData[]; note?: string;
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <div>
        <Icon className="size-8" strokeWidth={1.5} />
        <p className="eyebrow mt-3 text-muted-foreground">{eyebrow}</p>
        <h2 className="mt-1 font-display text-2xl font-bold md:text-3xl">{title}</h2>
        <ul className="mt-5 divide-y border-y">
          {items.map((i) => (
            <li key={i.t}>
              <a href={i.to} className="group flex items-center justify-between gap-3 py-3">
                <span><span className="block text-sm font-semibold">{i.t}</span><span className="text-sm text-muted-foreground">{i.d}</span></span>
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
        {note && <p className="mt-3 text-xs text-muted-foreground">{note}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">{prods.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
    </section>
  );
}

function Industries() {
  return (
    <section className="rounded-2xl surface-ink p-6 md:p-10">
      <SectionHead eyebrow="Enterprise" title="Industry solutions" action={<Link to="/industries" className="text-sm font-medium text-signal underline underline-offset-4">All industries</Link>} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {industryPages.slice(0, 8).map((i) => (
          <Link key={i.slug} to="/industries/$slug" params={{ slug: i.slug }} className="rounded-lg border border-ink-foreground/15 p-4 transition-colors hover:border-signal">
            <span className="font-display font-semibold">{i.name}</span>
            <span className="mt-1 block text-sm text-ink-muted">{i.intro}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Installation() {
  return (
    <section>
      <SectionHead eyebrow="Services" title="Installation services" action={<Link to="/installation-services" className="text-sm font-medium underline underline-offset-4">All services</Link>} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.slice(0, 8).map((s) => (
          <div key={s.name} className="flex items-start gap-3 rounded-lg border bg-card p-4">
            <Wrench className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.from ? `From ₦${s.from.toLocaleString()}${s.unit ? ` ${s.unit}` : ""}` : "Quoted after survey"}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Guides() {
  return (
    <section>
      <SectionHead eyebrow="Learn" title="Guides" action={<Link to="/guides" className="text-sm font-medium underline underline-offset-4">All guides</Link>} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {guideDocs.filter(isGuideIndexable).sort((a, b) => a.rank - b.rank).slice(0, 4).map((g) => (
          <Link key={g.slug} to="/guides/$slug" params={{ slug: g.slug }} className="rounded-lg border bg-card p-5 transition-colors hover:border-foreground">
            <span className="eyebrow text-muted-foreground">Guide · reviewed</span>
            <span className="mt-2 block font-display font-semibold">{g.h1}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function EnterpriseCta() {
  return (
    <section className="flex flex-col gap-6 rounded-2xl bg-signal p-8 text-signal-foreground md:flex-row md:items-center md:justify-between md:p-12">
      <div>
        <h2 className="font-display text-2xl font-bold md:text-3xl">Planning a project across one or many sites?</h2>
        <p className="mt-2 max-w-xl">Banks, hotels, schools, warehouses, churches, telecoms and remote operations. Our team reviews every enquiry and prepares a quotation — no automatic prices.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button asChild size="lg"><Link to="/business-enquiries">Request a quote</Link></Button>
        <Button asChild size="lg" variant="outline" className="border-signal-foreground/40 bg-transparent hover:bg-signal-foreground/10"><Link to="/business-enquiries">Request site survey</Link></Button>
      </div>
    </section>
  );
}

