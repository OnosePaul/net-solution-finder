import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Activity, ArrowDown, ArrowUp, ArrowUpRight, Globe, MapPin, Signal, Wifi, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { inferProvider, SPEED_CONNECTIONS, SPEED_PROVIDERS } from "@/lib/speed-provider";
import logo from "@/assets/wifistore-logo.png.asset.json";

const TITLE = "Internet Speed Test Nigeria — Free MTN, Airtel, Glo, Starlink Test | WiFi Store Fast";
const DESC = "Free internet speed test for Nigeria. Check your real download, upload and ping on MTN, Airtel, Glo, 9mobile, Spectranet, Starlink or fibre, and compare speeds in your area.";
const URL_FAST = "https://fast.wifistore.ng/";

export const SPEED_FAQ: [string, string][] = [
  ["What is a good internet speed in Nigeria?", "For one person browsing and streaming HD video, 10–25 Mbps download is comfortable. Video calls need about 3–5 Mbps upload. A home or small office with several people streaming at once should aim for 50 Mbps or more. Response time (ping) under 50 ms feels fast; over 150 ms makes calls and games lag."],
  ["How do I test my MTN, Airtel, Glo or 9mobile speed?", "Open fast.wifistore.ng on the phone or on a device connected to the router using that SIM, then press Start speed test. The page detects your provider automatically; you can also pick it manually."],
  ["Why is my speed test result lower than my plan?", "Common causes are weak signal indoors, a crowded cell tower at peak hours, distance from the WiFi router, old 4G-only devices, many devices sharing the connection, or a VPN. Test close to the router, then away from it, to see whether the problem is the network or the WiFi."],
  ["What do download, upload and response time mean?", "Download is how fast data reaches you (streaming, browsing). Upload is how fast you send data (video calls, posting files). Response time, also called ping or latency, is how long a round trip to the server takes, in milliseconds."],
  ["Is this speed test free and private?", "Yes. It is free with no sign-up. Sharing your result is optional and only stores speed, provider and area — never your name, phone number or exact address."],
  ["How much data does the test use?", "Up to about 15 MB per test, so it is safe to run on mobile data."],
  ["How can I improve my internet speed?", "Move the router to a central, raised spot; use a 5G or 4G+ router with an external antenna in weak-signal areas; add mesh WiFi for large homes; and keep the router powered during outages with a mini UPS. WiFi Store can advise on the right device."],
];

export function speedHead() {
  return {
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "internet speed test Nigeria, MTN speed test, Airtel speed test, Glo speed test, Starlink speed test Nigeria, wifi speed test, ping test Lagos" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_FAST },
      { property: "og:locale", content: "en_NG" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL_FAST }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "WiFi Store Fast — Internet Speed Test Nigeria",
          url: URL_FAST,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any (web browser)",
          description: DESC,
          inLanguage: "en-NG",
          areaServed: { "@type": "Country", name: "Nigeria" },
          offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
          publisher: { "@type": "Organization", name: "WiFi Store", url: "https://wifistore.ng" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: SPEED_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }),
      },
    ],
  };
}

export const Route = createFileRoute("/speed-test")({
  head: speedHead,
  component: SpeedTest,
});

type Result = { id: string; download: number; upload: number; latency: number };
type Network = { provider: string; organization: string | null; city: string | null; country: string | null; asn: number | null; source?: string; server?: { name: string; host: string; colo: string | null } };
type Group = { provider: string; connection: string; tests: number; contributors: number; download: number; upload: number; latency: number };
const unknownNetwork: Network = { provider: "Unknown", organization: null, city: null, country: null, asn: null };
const API = "/api/public/speed";
const fmt = (n: number) => (n >= 100 ? Math.round(n).toString() : n.toFixed(1));

export function SpeedTest() {
  const [phase, setPhase] = useState("Ready when you are");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [network, setNetwork] = useState<Network>(unknownNetwork);
  const [networkReady, setNetworkReady] = useState(false);
  const [provider, setProvider] = useState("");
  const [connection, setConnection] = useState<string>("Unknown");
  const [consent, setConsent] = useState(false);
  const [coords, setCoords] = useState<[number, number] | null>(null);
  const [area, setArea] = useState("");
  const [areaSource, setAreaSource] = useState("");
  const [draft, setDraft] = useState("");
  const [gps, setGps] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [groups, setGroups] = useState<Group[] | null>(null);
  const [insufficient, setInsufficient] = useState(false);
  const [feedback, setFeedback] = useState("");
  const participant = useRef("");

  function browserConnection() {
    const t = (navigator as Navigator & { connection?: { type?: string } }).connection?.type;
    setConnection(t === "wifi" ? "Wi-Fi" : t === "cellular" ? "Mobile data" : t === "ethernet" ? "Ethernet" : "Unknown");
  }

  async function detect() {
    setNetworkReady(false);
    let data: Network = { ...unknownNetwork };
    try { const r = await fetch(`${API}/context`, { cache: "no-store", signal: AbortSignal.timeout(8000) }); if (r.ok) data = (await r.json()) as Network; } catch { /* fall through */ }
    if (!data.organization) {
      try {
        const r = await fetch("https://ipwho.is/?fields=success,connection,city,country_code", { signal: AbortSignal.timeout(5000), referrerPolicy: "no-referrer" });
        const d = r.ok ? ((await r.json()) as { success?: boolean; connection?: { isp?: string; org?: string; asn?: number }; city?: string; country_code?: string }) : null;
        const org = d?.success ? d.connection?.isp || d.connection?.org : null;
        if (org) data = { ...data, organization: org.slice(0, 160), provider: inferProvider(org), asn: d?.connection?.asn ?? null, city: d?.city ?? null, country: d?.country_code ?? null, source: "browser-ip-lookup" };
      } catch { /* ignore */ }
    }
    setNetwork(data);
    setNetworkReady(true);
  }

  async function locationSuccess(p: GeolocationPosition) {
    setCoords([Number(p.coords.latitude.toFixed(2)), Number(p.coords.longitude.toFixed(2))]);
    if (!Number.isFinite(p.coords.accuracy) || p.coords.accuracy > 1500) { setGps("Your GPS position is too broad to name a neighbourhood. Add your area below."); return; }
    setGps("Finding your area…");
    try {
      const q = new URLSearchParams({ latitude: String(p.coords.latitude), longitude: String(p.coords.longitude), localityLanguage: "en" });
      const r = await fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?" + q, { signal: AbortSignal.timeout(8000), referrerPolicy: "no-referrer" });
      const d = (await r.json()) as { lookupSource?: string; city?: string; locality?: string; principalSubdivision?: string };
      const city = d.city?.trim() || "", loc = d.locality?.trim() || "", region = d.principalSubdivision?.trim() || "";
      const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
      if (d.lookupSource === "reverseGeocoding" && loc && (!city || !same(loc, city)) && (!region || !same(loc, region))) {
        setArea([loc, city || region].filter(Boolean).join(", ").slice(0, 120)); setAreaSource("gps-locality"); setGps("Approximate area from GPS. Change it if needed.");
      } else if (city || region) {
        setArea(city || region); setAreaSource("gps-city"); setGps("We found your city. Add your area for more local results.");
      } else setGps("GPS added, but we couldn’t name the area. Add it below.");
    } catch { setGps("Area lookup unavailable. Add your area below."); }
  }

  function locate() {
    if (!window.isSecureContext || !navigator.geolocation) { setGps("Location isn’t available in this browser. Add your area below."); return; }
    setGps("Asking for location permission…");
    navigator.geolocation.getCurrentPosition(locationSuccess, (e) => setGps(e.code === 1 ? (window.top !== window.self ? "Location is blocked in this embedded view. Open the page directly or add your area." : "Location permission was declined. Add your area below.") : "Couldn’t get your location. Add your area below."), { timeout: 15000, maximumAge: 60000, enableHighAccuracy: false });
  }

  useEffect(() => {
    try {
      setConsent(localStorage.getItem("wifi-contribution") === "yes");
      let id = localStorage.getItem("wifi-participant");
      if (!id) { id = crypto.randomUUID(); localStorage.setItem("wifi-participant", id); }
      participant.current = id;
    } catch { participant.current = crypto.randomUUID(); }
    browserConnection();
    void detect();
    void navigator.permissions?.query({ name: "geolocation" }).then((p) => { if (p.state === "granted") locate(); }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function measure() {
    if (!coords && !area) locate();
    setRunning(true); setResult(null); setError(""); setSaveStatus(""); setFeedback("");
    try {
      const get = async (n: number) => {
        const t = performance.now();
        const r = await fetch(`${API}/measure?bytes=${n}&nonce=${crypto.randomUUID()}`, { cache: "no-store", signal: AbortSignal.timeout(20000) });
        if (!r.ok) throw Error("The test server could not complete your test.");
        const buf = await r.arrayBuffer();
        if (buf.byteLength !== n) throw Error("Incomplete measurement. Please retry.");
        return performance.now() - t;
      };
      setPhase("Checking response time");
      await get(0);
      const pings: number[] = [];
      for (let i = 0; i < 5; i++) pings.push(await get(0));
      pings.sort((a, b) => a - b);
      const latency = pings[2]!;
      setPhase("Measuring download");
      let n = 262144, total = 0, elapsed = 0;
      for (let i = 0; i < 4; i++) { const ms = await get(n); total += n; elapsed += ms; if (ms > 3500) break; n = Math.min(n * 4, 8388608); }
      const download = (total * 8) / (elapsed * 1000);
      setPhase("Measuring upload");
      const bytes = new Uint8Array(1048576);
      for (let i = 0; i < bytes.length; i += 65536) crypto.getRandomValues(bytes.subarray(i, i + 65536));
      const start = performance.now();
      const r = await fetch(`${API}/measure`, { method: "POST", body: bytes, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw Error("Upload measurement failed.");
      const b = (await r.json()) as { bytes: number };
      if (b.bytes !== bytes.length) throw Error("Incomplete upload.");
      const upload = (bytes.length * 8) / ((performance.now() - start) * 1000);
      setResult({ id: crypto.randomUUID(), download, upload, latency });
      setPhase("Your connection snapshot");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Test failed. Check your connection and retry.");
      setPhase("Let’s try that again");
    } finally { setRunning(false); }
  }

  // Automatic contribution when the visitor opted in.
  useEffect(() => {
    if (!result || !consent || !networkReady) return;
    const ctrl = new AbortController();
    setSaveStatus("Saving automatically…");
    const t = setTimeout(() => {
      fetch(`${API}/readings`, {
        method: "POST", signal: ctrl.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consent: true, id: result.id, participant: participant.current, download: result.download, upload: result.upload, latency: result.latency, area: area || null, areaSource: areaSource || null, provider: provider || null, connection, coords, feedback: feedback || null, networkHint: network.source === "browser-ip-lookup" ? { organization: network.organization, city: network.city, country: network.country?.slice(0, 2) ?? null, asn: network.asn } : null }),
      }).then(async (r) => { const d = (await r.json()) as { error?: string }; setSaveStatus(r.ok ? "Shared — thank you" : d.error || "Could not save"); void loadLocal(); }).catch(() => {});
    }, 600);
    return () => { clearTimeout(t); ctrl.abort(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, consent, networkReady, area, provider, connection, feedback]);

  async function loadLocal() {
    const q = area ? `area=${encodeURIComponent(area)}` : coords ? `grid=${coords.join(",")}` : "";
    if (!q) return;
    try { const r = await fetch(`${API}/readings?${q}`, { cache: "no-store" }); if (r.ok) { const d = (await r.json()) as { groups: Group[]; insufficient: boolean }; setGroups(d.groups); setInsufficient(d.insufficient); } } catch { /* ignore */ }
  }
  useEffect(() => { void loadLocal(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [area, coords]);

  const shownProvider = provider || (network.provider !== "Unknown" ? network.provider + (network.organization && network.provider === "Other" ? ` (${network.organization})` : "") : "");

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-ink text-ink-foreground">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <span className="font-medium">Internet & Networking</span>
          <a href="https://wifistore.ng" className="inline-flex items-center gap-1 text-signal hover:underline">Visit WiFi Store <ArrowUpRight size={13} /></a>
        </div>
      </div>
      <header className="border-b bg-background">
        <div className="container-page flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <a href="https://wifistore.ng" className="flex shrink-0 items-center gap-2" aria-label="WiFi Store home">
            <img src={logo.url} alt="WiFi Store logo" width={32} height={32} className="size-8 shrink-0" />
            <span className="font-display text-lg font-bold tracking-normal">wifistore<span className="text-muted-foreground">.ng</span></span>
          </a>
          <Button asChild variant="outline" size="sm"><a href="https://wifistore.ng/internet-networking">Shop internet devices <ArrowUpRight /></a></Button>
        </div>
      </header>
      <main className="container-page max-w-4xl pb-16">
        <section className="py-10 text-center sm:py-14">
          <div className="mb-4 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-normal"><Wifi size={16} className="text-success" /> WiFi Store Fast</div>
          <h1 className="font-display text-3xl font-bold tracking-normal sm:text-5xl">Internet speed test</h1>
          <div className="mt-8 grid grid-cols-3 divide-x border-y py-6 sm:mt-10 sm:py-8">
            {[["Download", ArrowDown, result?.download, "Mbps"], ["Upload", ArrowUp, result?.upload, "Mbps"], ["Response", Activity, result?.latency, "ms"]].map(([label, Icon, v, unit]) => {
              const I = Icon as typeof Activity;
              return (
                <div key={label as string} className="min-w-0 px-2 sm:px-4">
                  <span className="flex items-center justify-center gap-1 text-xs text-muted-foreground">{label as string} <I size={13} /></span>
                  <strong className="mt-2 block font-display text-3xl tabular-nums tracking-normal sm:text-5xl">{typeof v === "number" ? fmt(v) : "—"}</strong>
                  <small className="text-xs text-muted-foreground">{unit as string}</small>
                </div>
              );
            })}
          </div>
          <Button onClick={measure} disabled={running} className="mx-auto mt-8 h-12 w-full max-w-xs rounded-md bg-signal font-display text-base font-bold text-signal-foreground shadow-none hover:bg-signal/90">
            <Activity className={running ? "motion-safe:animate-pulse" : ""} />{running ? "Testing connection…" : result ? "Test again" : "Start speed test"}
          </Button>
          <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{phase}</p>
          {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}

          <div className="mt-8 grid gap-5 border-b pb-6 text-left sm:grid-cols-2">
            <div className="flex min-w-0 items-center gap-3"><Globe size={18} className="shrink-0 text-success" /><div className="min-w-0 break-words"><span className="block text-xs text-muted-foreground">Your internet provider</span><strong className="text-sm">{networkReady ? shownProvider || network.organization || "Not detected" : "Detecting…"}</strong></div></div>
            <div className="flex min-w-0 items-center gap-3"><Signal size={18} className="shrink-0 text-success" /><div className="min-w-0 break-words"><span className="block text-xs text-muted-foreground">Test server</span><strong className="text-sm">{network.server?.name || "WiFi Store · Cloudflare"}{network.server?.colo ? " · " + network.server.colo : ""}</strong></div></div>
          </div>

          <div className="mt-6 text-left">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <MapPin size={16} className="shrink-0 text-success" />
              <span className="min-w-0 flex-1 break-words">{area ? `Your area: ${area}` : coords ? "GPS added" : network.city ? `${network.city} · estimated from your connection` : "Add your location for nearby results"}</span>
              <Button size="sm" variant="outline" className="ml-auto" onClick={locate}>Use my location</Button>
            </div>
            {gps && <p className="mt-2 text-xs text-muted-foreground" role="status">{gps}</p>}
            <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); const v = draft.trim(); if (v.length >= 2) { setArea(v.slice(0, 120)); setAreaSource("user"); setDraft(""); } }}>
              <Input value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={120} placeholder="City, area or street — e.g. Igbogbo, Ikorodu" aria-label="City, area or street" />
              <Button type="submit" variant="secondary">{area ? "Change" : "Add"}</Button>
            </form>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <label className="text-xs text-muted-foreground">Provider<select value={provider} onChange={(e) => setProvider(e.target.value)} className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm text-foreground"><option value="">Automatic</option>{SPEED_PROVIDERS.map((p) => <option key={p}>{p}</option>)}</select></label>
              <label className="text-xs text-muted-foreground">Connection<select value={connection} onChange={(e) => setConnection(e.target.value)} className="mt-1 h-9 w-full rounded-md border bg-background px-2 text-sm text-foreground">{SPEED_CONNECTIONS.map((c) => <option key={c}>{c}</option>)}</select></label>
            </div>
          </div>

          <label className="mt-4 flex items-start gap-2 text-left text-sm">
            <input type="checkbox" className="mt-1 accent-success" checked={consent} onChange={(e) => { setConsent(e.target.checked); try { localStorage.setItem("wifi-contribution", e.target.checked ? "yes" : "no"); } catch { /* ignore */ } }} />
            Help improve local internet advice — share this result (speed, provider and area only).
          </label>
          {result && consent && saveStatus && <p className="mt-1 text-left text-xs text-muted-foreground">{saveStatus}</p>}
          {result && (
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span>Is this the speed you expected?</span>
              {["Yes", "No"].map((f) => <Button key={f} size="sm" variant={feedback === f ? "default" : "outline"} onClick={() => setFeedback(f)}>{f}</Button>)}
            </div>
          )}
          <p className="mt-4 text-xs text-muted-foreground">Uses up to 15 MB. Measures transfers to the nearest Cloudflare server, so results are estimates. VPNs can change the detected provider.</p>
        </section>

        <section className="border-t py-8">
          <h2 className="font-display text-xl font-semibold tracking-normal">Internet in {area || "your area"}</h2>
          {!area && !coords ? <p className="mt-2 text-sm text-muted-foreground">Add your location to see shared results from people nearby.</p>
            : groups && groups.length ? (
              <div className="mt-3 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground"><th className="py-2">Provider</th><th>Connection</th><th>Download</th><th>Upload</th><th>Response</th><th>Devices</th></tr></thead>
                <tbody>{groups.map((g) => <tr key={g.provider + g.connection} className="border-t"><td className="py-2 font-medium">{g.provider}</td><td>{g.connection}</td><td>{fmt(g.download)} Mbps</td><td>{fmt(g.upload)} Mbps</td><td>{fmt(g.latency)} ms</td><td>{g.contributors}</td></tr>)}</tbody></table>
                <p className="mt-2 text-xs text-muted-foreground">Median per device over the last 90 days. Shown only when at least 3 devices have shared.</p></div>
            ) : <p className="mt-2 text-sm text-muted-foreground">{insufficient ? "A few results are in, but not enough devices yet to show a fair summary." : "No shared results here yet — be the first by ticking “share this result”."}</p>}
        </section>

        <section className="border-t py-8">
          <h2 className="font-display text-xl font-semibold tracking-normal">Free internet speed test for Nigeria</h2>
          <p className="mt-2 text-sm text-muted-foreground">WiFi Store Fast measures real download, upload and response time on any Nigerian connection — MTN, Airtel, Glo, 9mobile, Spectranet, Smile, ipNX, FiberOne, Tizeti, Starlink and fibre — from Lagos and Abuja to Port Harcourt, Ibadan, Kano and everywhere in between. No app, no sign-up, about 15 MB of data.</p>
        </section>

        <section className="border-t py-8">
          <h2 className="font-display text-xl font-semibold tracking-normal">Speed test questions</h2>
          <div className="mt-3 divide-y border-y">
            {SPEED_FAQ.map(([q, a]) => (
              <details key={q} className="group py-3">
                <summary className="cursor-pointer font-medium">{q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-4 text-sm">Need a faster connection? <a href="https://wifistore.ng/internet-networking" className="font-medium underline underline-offset-4">See routers, mesh WiFi and antennas on WiFi Store</a>.</p>
        </section>
      </main>
      <SpeedAdvicePopup resultId={result?.id ?? null} />
    </div>
  );
}

function SpeedAdvicePopup({ resultId }: { resultId: string | null }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
    if (!resultId) return;
    const t = setTimeout(() => setOpen(true), 5000);
    return () => clearTimeout(t);
  }, [resultId]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div role="dialog" aria-modal="true" aria-labelledby="speed-advice" className="relative w-full max-w-sm rounded-lg border bg-card p-6 text-center shadow-card" onClick={(e) => e.stopPropagation()}>
        <Button variant="ghost" size="icon" aria-label="Close" className="absolute right-2 top-2 text-muted-foreground" onClick={() => setOpen(false)}><X size={20} /></Button>
        <img src={logo.url} alt="WiFi Store logo" width={48} height={48} className="mx-auto size-12" />
        <h2 id="speed-advice" className="mt-4 font-display text-xl font-bold tracking-normal">See how you can improve your internet speed on wifistore</h2>
        <Button asChild className="mt-5 w-full bg-signal text-signal-foreground shadow-none hover:bg-signal/90"><a href="https://wifistore.ng" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Visit WiFiStore.ng <ArrowUpRight size={18} /></a></Button>
        <Button variant="link" className="mt-3 text-muted-foreground" onClick={() => setOpen(false)}>Not now</Button>
      </div>
    </div>
  );
}
