import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { ProductCard } from "@/components/product-card";
import { productBySlug, type Product } from "@/data/catalog";
import { solutionBySlug } from "@/data/solutions";
import { countries } from "@/data/countries";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/find-my-solution")({
  head: () => pageHead("Find My Solution — internet, CCTV and power recommendations | WiFi Store", "Answer a few questions and get an explained recommendation for WiFi, CCTV, backup power or solar.", "/find-my-solution"),
  component: Page,
});

type K = "goal" | "place" | "country" | "size" | "internet" | "portable" | "outdoor" | "cams" | "power" | "load" | "install" | "budget";
type A = Partial<Record<K, string>>;
type Q = { id: K; q: string; opts: string[]; when?: (a: A) => boolean };

const isNet = (a: A) => a.goal === "Internet" || a.goal === "Complete business setup";
const isSec = (a: A) => a.goal === "Security" || a.goal === "Complete business setup";
const isPow = (a: A) => a.goal === "Backup power" || a.goal === "Solar";

const questions: Q[] = [
  { id: "goal", q: "What are you trying to achieve?", opts: ["Internet", "Security", "Backup power", "Solar", "Complete business setup"] },
  { id: "place", q: "Is it for:", opts: ["Home", "Office", "Shop", "Warehouse", "School", "Hotel", "Church", "Farm", "Construction site", "Remote location"] },
  { id: "country", q: "Which country is the project in?", opts: countries.map((c) => c.name) },
  { id: "size", q: "How many users, rooms or buildings?", opts: ["1–5 users / 1–2 rooms", "6–20 users / one floor", "Two floors or more", "Several buildings"] },
  { id: "internet", q: "Do you already have an internet connection?", opts: ["MTN", "Airtel", "Glo", "9mobile", "Fibre", "Starlink", "No / not sure"] },
  { id: "portable", q: "Do you need it to be portable?", opts: ["Yes", "No"], when: isNet },
  { id: "outdoor", q: "Indoor or outdoor coverage?", opts: ["Indoor", "Outdoor / between buildings"], when: (a) => isNet(a) || isSec(a) },
  { id: "cams", q: "How many areas to monitor?", opts: ["1–2", "3–4", "5–8", "More than 8"], when: isSec },
  { id: "power", q: "Is electricity reliable?", opts: ["Yes", "Frequent outages", "No grid power"] },
  { id: "load", q: "What needs power?", opts: ["Router only", "Starlink", "CCTV", "Home or office essentials"], when: isPow },
  { id: "install", q: "Do you need installation?", opts: ["Yes", "No", "Not sure"] },
  { id: "budget", q: "Budget range?", opts: ["Under ₦100k", "₦100k–₦500k", "₦500k–₦2m", "Over ₦2m"] },
];

type Rec = { solution: string; why: string; products: string[]; accessories: string[]; coverage: string; users: string; runtime?: string; install: string; limits: string[]; alts: string[] };

function recommend(a: A): Rec {
  const install = a.install === "No" ? "Self-install possible; professional setup available." : "Installation recommended — we'll confirm after reviewing your site.";
  const alts: string[] = [];
  if (a.goal === "Security") {
    const off = a.power === "No grid power";
    if (off) return { solution: "solar-cctv", why: "There is no grid power, so a solar camera with its own battery and 4G avoids running power and internet cables.", products: ["clearsight-4g-solar-cam"], accessories: ["Data SIM"], coverage: "One view per camera", users: "Viewed on your phone", install, limits: ["Needs mobile signal and direct sunlight"], alts: ["warehouse-surveillance"] };
    if (a.cams === "1–2" && a.place !== "Warehouse") return { solution: a.place === "Home" ? "home-security" : "shop-security", why: "For one or two areas, WiFi cameras are the simplest system — no recorder needed.", products: ["clearsight-wifi-bullet-3mp"], accessories: ["MicroSD card", "Router mini UPS"], coverage: "1–2 areas", users: "Phone viewing", install, limits: ["Needs strong WiFi at each camera spot"], alts: ["office-cctv"] };
    return { solution: a.place === "Warehouse" ? "warehouse-surveillance" : "office-cctv", why: "Several areas are best covered by PoE cameras recording to an NVR — one cable per camera for power and data.", products: ["clearsight-ip-dome-4mp", "clearsight-nvr-8-poe", "purple-drive-2tb"], accessories: ["Cat6 cable", "Junction boxes", "Backup power"], coverage: `${a.cams} areas`, users: "Multiple viewers", install: "Installation required.", limits: ["Use the CCTV builder for exact camera and storage counts"], alts: ["cctv-backup-power"] };
  }
  if (isPow(a)) {
    const map: Record<string, Rec> = {
      "Router only": { solution: "router-backup-power", why: "A router uses little power; a DC mini UPS is the cheapest way to keep it running.", products: ["voltkeep-router-mini-ups"], accessories: ["Correct DC cable"], coverage: "—", users: "—", runtime: "A few hours (estimate)", install: "Not needed.", limits: ["Check router voltage first"], alts: ["internet-backup"] },
      Starlink: { solution: "solar-for-starlink", why: "Starlink draws much more than a router, so it needs a power station or inverter with battery.", products: ["powerpod-station-500", "sunvolt-mono-450w"], accessories: ["MC4 cables"], coverage: "—", users: "—", runtime: "Use the solar calculator for an estimate", install, limits: ["Runtime varies with sunlight and kit"], alts: [] },
      CCTV: { solution: "cctv-backup-power", why: "An inverter with a battery keeps cameras, NVR and switch recording through outages.", products: ["sunvolt-inverter-2-5kva", "sunvolt-lithium-24v-100ah"], accessories: ["Surge protector"], coverage: "—", users: "—", runtime: "Use the solar calculator", install: "Installation required.", limits: ["Needs site survey for exact sizing"], alts: [] },
    };
    return map[a.load ?? ""] ?? { solution: "cctv-backup-power", why: "Essentials need a properly sized inverter, battery and, if needed, solar panels.", products: ["sunvolt-hybrid-inverter-3-5kva", "sunvolt-lithium-24v-100ah", "sunvolt-mono-450w"], accessories: ["Breakers", "Surge protection"], coverage: "—", users: "—", runtime: "Use the solar calculator", install: "Installation required by a qualified installer.", limits: ["Never guaranteed without a site survey"], alts: [] };
  }
  // internet
  if (a.portable === "Yes") return { solution: "portable-internet", why: "You need to move around, so a battery MiFi on your mobile network suits best.", products: ["roam-pocket-mifi-m3"], accessories: ["Data SIM"], coverage: "A room or small space", users: "Recommended up to ~5–8 light users", install: "Not needed.", limits: ["Speed depends on mobile signal where you are"], alts: ["internet-backup"] };
  if (a.outdoor?.startsWith("Outdoor") || a.size === "Several buildings") return { solution: "connect-multiple-buildings", why: "Linking buildings needs an outdoor wireless bridge with clear line of sight.", products: ["nodewave-outdoor-bridge-5", "nodewave-poe-switch-8"], accessories: ["Outdoor Cat6", "Mounting poles"], coverage: "Point-to-point link", users: "Depends on network behind it", install: "Installation required — site survey.", limits: ["Obstructions break the link"], alts: ["office-network"] };
  if (a.goal === "Complete business setup" || ["Office", "School", "Hotel", "Church", "Warehouse"].includes(a.place ?? "")) { alts.push("internet-backup"); return { solution: "office-network", why: `A ${a.place?.toLowerCase()} has many users; business router, PoE switch and ceiling access points handle the load better than a home router.`, products: ["nodewave-dual-wan-router-b2", "nodewave-poe-switch-8", "nodewave-ceiling-ap-6"], accessories: ["Cat6 cable", "Router UPS"], coverage: "Depends on AP count", users: "Roughly 25–40 active users per access point", install: "Installation required.", limits: ["AP count confirmed after survey"], alts }; }
  const noNet = a.internet === "No / not sure";
  const prods = noNet ? ["hexanet-4g-router-a12"] : [];
  if (a.size === "Two floors or more") return { solution: "wifi-for-two-storey-house", why: "Floors block WiFi; one mesh node per floor spreads it evenly.", products: [...prods, "nodewave-mesh-3pack"], accessories: ["Cat6 cable"], coverage: "One node per floor", users: "Household", install, limits: ["Results depend on building materials"], alts: ["wifi-for-large-house"] };
  if (a.power !== "Yes") alts.push("router-backup-power");
  if (a.internet === "Starlink") return { solution: "starlink-wifi-extension", why: "You have Starlink; extending it with mesh improves coverage.", products: ["nodewave-mesh-3pack", "linkline-cat6-5m"], accessories: ["Starlink ethernet adapter"], coverage: "Depends on layout", users: "Household", install, limits: ["Check kit for ethernet adapter"], alts };
  return { solution: noNet ? "internet-backup" : "weak-wifi", why: noNet ? `A 4G router works on ${a.internet === "No / not sure" ? "the strongest local network" : a.internet}; test signal with your phone first.` : "For a smaller space, an extender fixes a weak room cheaply.", products: noNet ? ["hexanet-4g-router-a12", "voltkeep-router-mini-ups"] : ["roam-extender-ac1200"], accessories: ["SIM with data"], coverage: "A flat or small house", users: "Up to ~10 light users", install, limits: ["Speed depends on your provider signal"], alts };
}

function Page() {
  const [a, setA] = useState<A>({});
  const [step, setStep] = useState(0);
  const visible = questions.filter((q) => !q.when || q.when(a));
  const done = step >= visible.length;
  const q = visible[step];
  const pick = (v: string) => {
    if (step === 0) trackEvent("diagnostic_started", {});
    const next = { ...a, [q!.id]: v };
    setA(next);
    const n = step + 1;
    setStep(n);
    if (n >= questions.filter((x) => !x.when || x.when(next)).length) trackEvent("diagnostic_completed", next);
  };
  const rec = done ? recommend(a) : null;
  const sol = rec ? solutionBySlug(rec.solution) : null;
  const prods = rec ? (rec.products.map(productBySlug).filter(Boolean) as Product[]) : [];
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Find My Solution" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Find My Solution</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Answer a few quick questions. We'll recommend products and explain why — based on fit, not price.</p>
      {!done && q && (
        <div className="mt-8 max-w-2xl rounded-xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">Question {step + 1} of {visible.length}</p>
          <h2 className="mt-2 font-display text-xl font-semibold">{q.q}</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {q.opts.map((o) => <Button key={o} variant="outline" className="h-auto justify-start py-3 text-left whitespace-normal" onClick={() => pick(o)}>{o}</Button>)}
          </div>
          {step > 0 && <button className="mt-4 text-sm underline" onClick={() => setStep(step - 1)}>Back</button>}
        </div>
      )}
      {rec && (
        <div className="mt-8 space-y-6">
          <div className="rounded-xl border bg-card p-6">
            <p className="eyebrow text-muted-foreground">Recommended solution</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{sol?.title}</h2>
            <p className="mt-2">{rec.why}</p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="font-semibold">Expected coverage</dt><dd>{rec.coverage}</dd></div>
              <div><dt className="font-semibold">Estimated users</dt><dd>{rec.users}</dd></div>
              {rec.runtime && <div><dt className="font-semibold">Estimated runtime</dt><dd>{rec.runtime}</dd></div>}
              <div><dt className="font-semibold">Accessories</dt><dd>{rec.accessories.join(", ")}</dd></div>
              <div><dt className="font-semibold">Installation</dt><dd>{rec.install}</dd></div>
              <div><dt className="font-semibold">Limitations</dt><dd>{rec.limits.join("; ")}</dd></div>
            </dl>
            {a.country && a.country !== "Nigeria" && <p className="mt-4 rounded-md bg-warning/10 p-3 text-sm">We don't sell online in {a.country} yet. Send an enquiry and we'll confirm local availability.</p>}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{prods.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
          <div className="flex flex-wrap gap-3">
            {sol && <Button asChild variant="outline"><Link to="/solutions/$slug" params={{ slug: sol.slug }} onClick={() => trackEvent("recommendation_clicked", { solution: sol.slug })}>Read the full solution guide</Link></Button>}
            {rec.alts.map((s) => { const x = solutionBySlug(s); return x && <Button key={s} asChild variant="ghost"><Link to="/solutions/$slug" params={{ slug: s }}>Alternative: {x.title}</Link></Button>; })}
            <Button asChild><Link to="/business-enquiries">Request a quote</Link></Button>
            <WaButton place="find-my-solution" message={`Hello WiFi Store, Find My Solution suggested "${sol?.title}". My answers: ${Object.entries(a).map(([k, v]) => `${k}: ${v}`).join("; ")}`} />
            <Button variant="ghost" onClick={() => { setA({}); setStep(0); }}>Start again</Button>
          </div>
        </div>
      )}
    </div>
  );
}
