import { createFileRoute, Link } from "@tanstack/react-router";
import { readAllRows } from "@/lib/paged-read";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { supabase } from "@/integrations/supabase/client";
import { formatNaira, products } from "@/data/catalog";
import { isOpenLead, label } from "@/lib/admin-context";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: 'Store overview | WiFi Store staff' }, { name: 'description', content: 'Review orders, product updates and speed tests.' }, { property: 'og:title', content: 'Store overview | WiFi Store staff' }, { property: 'og:description', content: 'Review orders, product updates and speed tests.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: Dashboard,
});

const SLIDES = ["At a glance", "Latest activity"];

function Dashboard() {
  const [api, setApi] = useState<CarouselApi>();
  const [slide, setSlide] = useState(0);
  useEffect(() => { if (!api) return; const f = () => setSlide(api.selectedScrollSnap()); api.on("select", f); return () => { api.off("select", f); }; }, [api]);

  const leads = useQuery({ queryKey: ["admin", "leads"], queryFn: async () => (await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(500)).data ?? [] });
  const speed = useQuery({ queryKey: ["admin", "speed"], queryFn: async () => (await supabase.from("speed_readings").select("*").order("created_at", { ascending: false }).limit(500)).data ?? [] });
  const articles = useQuery({ queryKey: ["admin", "articles"], queryFn: async () => (await supabase.from("articles").select("*").order("updated_at", { ascending: false })).data ?? [] });
  const overrides = useQuery({ queryKey: ["admin", "overrides"], queryFn: () => readAllRows((from, to) => supabase.from("product_overrides").select("*", { count: "exact" }).order("slug").range(from, to)) });

  const L = leads.data ?? [];
  const today = new Date().toISOString().slice(0, 10);
  const open = L.filter((l) => isOpenLead(l.status));
  const pipeline = open.reduce((s, l) => s + Number(l.estimated_value ?? 0), 0);
  const cards: [string, string | number, string][] = [
    ["New today", L.filter((l) => l.created_at.slice(0, 10) === today).length, "/admin/orders"],
    ["Open orders & enquiries", open.length, "/admin/orders"],
    ["Follow-ups due", open.filter((l) => l.follow_up_at && l.follow_up_at <= today).length, "/admin/orders"],
    ["Pipeline value", formatNaira(pipeline), "/admin/orders"],
    ["Products in catalogue", products.length, "/admin/products"],
    ["Hidden / repriced", `${(overrides.data ?? []).filter((o) => o.hidden).length} / ${(overrides.data ?? []).filter((o) => o.price != null).length}`, "/admin/products"],
    ["Published articles", (articles.data ?? []).filter((a) => a.status === "published").length, "/admin/articles"],
    ["Speed tests (stored)", (speed.data ?? []).length, "/admin/speed-tests"],
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">Dashboard</h1>
        <div className="flex rounded-full border bg-background p-1 text-sm" role="tablist">
          {SLIDES.map((s, i) => (
            <button key={s} role="tab" aria-selected={slide === i} onClick={() => api?.scrollTo(i)} className={`rounded-full px-3 py-1 ${slide === i ? "bg-foreground text-background" : "text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Swipe or tap the buttons to switch views.</p>

      <Carousel setApi={setApi} className="mt-5">
        <CarouselContent>
          <CarouselItem>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map(([k, v, to]) => (
                <Link key={k} to={to} className="rounded-xl border bg-card p-5 hover:border-foreground">
                  <p className="text-sm text-muted-foreground">{k}</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums">{v}</p>
                </Link>
              ))}
            </div>
            <div className="mt-4 rounded-xl border bg-card p-5">
              <h2 className="font-display font-semibold">Open by status</h2>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                {Object.entries(open.reduce<Record<string, number>>((m, l) => { m[l.status] = (m[l.status] ?? 0) + 1; return m; }, {})).map(([s, n]) => (
                  <li key={s} className="flex justify-between rounded-md bg-muted px-3 py-2"><span>{label(s)}</span><strong>{n}</strong></li>
                ))}
                {open.length === 0 && <li className="text-muted-foreground">Nothing open.</li>}
              </ul>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="grid gap-4 lg:grid-cols-3">
              <Panel title="Latest orders & enquiries" to="/admin/orders">
                {L.slice(0, 8).map((l) => <Row key={l.id} a={`${l.ref} · ${l.company || l.name || "—"}`} b={label(l.status)} />)}
                {L.length === 0 && <Empty />}
              </Panel>
              <Panel title="Latest speed tests" to="/admin/speed-tests">
                {(speed.data ?? []).slice(0, 8).map((r) => <Row key={r.id} a={`${r.area} · ${r.provider}`} b={`${r.download.toFixed(1)} Mbps`} />)}
                {(speed.data ?? []).length === 0 && <Empty />}
              </Panel>
              <Panel title="Articles" to="/admin/articles">
                {(articles.data ?? []).slice(0, 8).map((a) => <Row key={a.id} a={a.title} b={a.status === "published" ? "Published" : "Draft"} />)}
                {(articles.data ?? []).length === 0 && <Empty />}
              </Panel>
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}

function Panel({ title, to, children }: { title: string; to: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border bg-card p-5">
      <div className="flex items-center justify-between"><h2 className="font-display font-semibold">{title}</h2><Link to={to} className="text-sm underline">View all</Link></div>
      <ul className="mt-3 divide-y text-sm">{children}</ul>
    </div>
  );
}
const Row = ({ a, b }: { a: string; b: string }) => <li className="flex justify-between gap-3 py-2"><span className="truncate">{a}</span><span className="shrink-0 text-muted-foreground">{b}</span></li>;
const Empty = () => <li className="py-2 text-muted-foreground">Nothing yet.</li>;
