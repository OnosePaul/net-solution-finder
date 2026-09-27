import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BatteryCharging, Building2, Cctv, Check, MessageCircle, Satellite, Sun, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product-card";
import heroImage from "@/assets/hero-devices.jpg";
import { categories, departments, productBySlug, type Product } from "@/data/catalog";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WiFi Store — Internet, CCTV and solar backup solutions" },
      {
        name: "description",
        content:
          "Shop routers, WiFi devices, CCTV cameras, inverters, solar batteries and networking equipment for homes, businesses and remote sites. Tell us the problem; we recommend the fix.",
      },
      { property: "og:title", content: "WiFi Store — Internet, security and power solutions" },
      {
        property: "og:description",
        content:
          "Routers, CCTV, solar and backup power for homes, businesses and remote sites, with honest advice and installation.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const problems = [
  { label: "WiFi doesn't reach every room", search: "mesh wifi" },
  { label: "I need internet with no fibre on my street", search: "4g router" },
  { label: "Internet dies when power goes out", search: "internet backup" },
  { label: "I need internet I can carry", search: "pocket wifi" },
  { label: "I need WiFi for an office", search: "access point" },
  { label: "Starlink WiFi won't reach the back rooms", search: "starlink" },
  { label: "I need to monitor my shop remotely", search: "cctv camera" },
  { label: "I need CCTV where there's no electricity", search: "solar cctv" },
  { label: "I need backup power for Starlink", search: "power station" },
];

const services = [
  "Installation and configuration",
  "Site survey before you buy",
  "Troubleshooting and relocation",
  "Office network expansion",
];

function Home() {
  const popular = ["mesh-wifi-3pack", "ip-dome-camera-4mp", "solar-4g-camera-kit", "portable-power-station-1kwh"]
    .map(productBySlug)
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      {/* Hero */}
      <section className="surface-ink">
        <div className="container-page grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div className="space-y-6">
            <Badge className="border-white/20 bg-white/10 text-ink-foreground">
              Internet · Security · Solar power
            </Badge>
            <h1 className="font-display text-4xl leading-[1.05] font-bold md:text-5xl">
              Find the right internet, security and{" "}
              <span className="text-signal-gradient">power solution.</span>
            </h1>
            <p className="max-w-lg text-base text-ink-muted md:text-lg">
              Shop routers, WiFi devices, CCTV, solar systems and professional networking equipment
              for homes, businesses and remote sites across Africa.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-signal text-signal-foreground hover:bg-signal/90">
                <Link to="/search" search={{ q: "mesh wifi" }}>
                  Find my solution <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-transparent text-ink-foreground hover:bg-white/10 hover:text-ink-foreground"
              >
                <Link to="/shop">Shop products</Link>
              </Button>
            </div>
            <a
              href={whatsappLink("Hello WiFi Store, I'd like to request a quote for a project.")}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { place: "hero_quote" })}
              className="mr-5 inline-flex items-center gap-2 text-sm font-medium text-signal underline-offset-4 hover:underline"
            >
              <ArrowRight className="size-4" /> Request a quote
            </a>
            <a
              href={whatsappLink("Hello WiFi Store, I'd like to speak to a network specialist.")}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { place: "hero" })}
              className="inline-flex items-center gap-2 text-sm font-medium text-signal underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-4" /> Chat on WhatsApp
            </a>
          </div>
          <div className="relative">
            <img
              src={heroImage}
              alt="A 5G home router, a mesh WiFi unit and a mini UPS on a dark desk"
              width={1600}
              height={1200}
              className="w-full rounded-2xl shadow-lift"
            />
          </div>
        </div>
      </section>

      {/* Quick problem selector */}
      <section className="container-page py-14">
        <span className="eyebrow text-primary">Start with the problem</span>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">What is going wrong right now?</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Pick the closest description and we'll show the devices that usually solve it.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => (
            <Link
              key={p.label}
              to="/search"
              search={{ q: p.search }}
              className="group flex items-center justify-between gap-3 rounded-xl border bg-card p-4 text-sm font-medium shadow-card transition-colors hover:border-primary"
            >
              {p.label}
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      {/* Popular categories */}
      <section className="border-y bg-secondary/40 py-14">
        <div className="container-page">
          <span className="eyebrow text-primary">Popular categories</span>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Shop by device type</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/$category"
                params={{ category: c.slug }}
                className="rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-card transition-colors hover:border-primary"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="container-page grid gap-5 py-14 md:grid-cols-3">
        {departments.map((d, i) => {
          const Icon = d.id === "networking" ? Wifi : d.id === "security" ? Cctv : Sun;
          return (
            <div key={d.id} className="flex flex-col rounded-2xl border bg-card p-6 shadow-card">
              <span
                className={`mb-4 grid size-11 place-items-center rounded-xl ${
                  i === 0 ? "tile-1" : i === 1 ? "tile-2" : "tile-3"
                } text-ink-foreground`}
              >
                <Icon className="size-5" />
              </span>
              <h3 className="text-lg font-semibold">{d.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d.tagline}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {categories
                  .filter((c) => d.groups.includes(c.group))
                  .slice(0, 5)
                  .map((c) => (
                    <li key={c.slug}>
                      <Link
                        to="/$category"
                        params={{ category: c.slug }}
                        className="text-primary underline-offset-4 hover:underline"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
              </ul>
              <Button asChild variant="outline" className="mt-5 self-start">
                <Link to={`/${d.slug}`}>
                  All {d.short.toLowerCase()} <ArrowRight />
                </Link>
              </Button>
            </div>
          );
        })}
      </section>

      {/* Popular products */}
      <section className="container-page py-4 pb-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow text-primary">Popular products</span>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">What people buy most</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/shop">See all products</Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Installation services */}
      <section className="border-y bg-secondary/40 py-14">
        <div className="container-page grid items-center gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow text-primary">Installation services</span>
            <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
              Buying the device is only half the job
            </h2>
            <p className="mt-3 text-muted-foreground">
              Our technicians survey, cable, mount and configure so the equipment performs the way it
              should. Currently serving Lagos, with more areas coming.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" /> {s}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/installation">Request installation</Link>
              </Button>
              <Button asChild variant="outline">
                <a
                  href={whatsappLink("Hello WiFi Store, I'd like to ask about installation.")}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent("whatsapp_clicked", { place: "installation_section" })}
                >
                  <MessageCircle /> Ask on WhatsApp
                </a>
              </Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: Wifi, title: "Honest coverage figures", text: "We quote realistic room and user numbers, never “covers the whole house”." },
              { icon: BatteryCharging, title: "Power-cut planning", text: "We size backup power so your router stays on when NEPA goes off." },
              { icon: Building2, title: "Office-ready design", text: "Access points, switches and cabling planned around your floor plan." },
              { icon: Satellite, title: "Starlink expertise", text: "Roof mounting, cable runs and whole-building WiFi extension." },
              { icon: Cctv, title: "CCTV by qualified technicians", text: "Camera placement planned for what you need to see, not just megapixels." },
              { icon: Sun, title: "Solar sized to your load", text: "We estimate runtime honestly and confirm it with a site survey." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border bg-card p-4 shadow-card">
                <item.icon className="size-5 text-primary" />
                <h3 className="mt-3 text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-page py-14">
        <span className="eyebrow text-primary">Customer feedback</span>
        <h2 className="mt-2 text-2xl font-semibold md:text-3xl">What buyers tell us</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            {
              name: "Tunde A., Lekki",
              text: "They talked me out of a second router and sold me mesh instead. Bedrooms upstairs finally work.",
            },
            {
              name: "Ngozi O., Ikeja",
              text: "The mini UPS keeps my router on through every power cut. Simple thing, big difference.",
            },
            {
              name: "Dara M., Yaba",
              text: "Office of 22 people. They surveyed first, then installed access points and a PoE switch.",
            },
          ].map((r) => (
            <figure key={r.name} className="rounded-2xl border bg-card p-6 shadow-card">
              <blockquote className="text-sm leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-medium text-muted-foreground">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="container-page pb-4">
        <div className="flex flex-col items-start gap-4 rounded-2xl surface-ink p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold md:text-2xl">Not sure what you need?</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Describe your space and your internet problem. We'll tell you the honest fix, even if it
              costs less than you expected.
            </p>
          </div>
          <Button asChild size="lg" className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
            <a
              href={whatsappLink("Hello WiFi Store, here is my internet problem: ")}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { place: "footer_cta" })}
            >
              <MessageCircle /> Chat with us
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
