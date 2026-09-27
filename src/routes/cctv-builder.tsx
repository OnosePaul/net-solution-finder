import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { SafetyNotices } from "@/components/safety-notices";

export const Route = createFileRoute("/cctv-builder")({
  head: () => pageHead("CCTV system builder — cameras, NVR, storage and power | WiFi Store", "Work out how many cameras, which recorder, how much storage and what backup power your CCTV system needs.", "/cctv-builder"),
  component: Page,
});

function Page() {
  const [indoor, setIndoor] = useState(2);
  const [outdoor, setOutdoor] = useState(4);
  const [future, setFuture] = useState(2);
  const [days, setDays] = useState(14);
  const [res, setRes] = useState<"2" | "4" | "8">("4");
  const [cableM, setCableM] = useState(25);
  const [backup, setBackup] = useState(true);

  const cams = indoor + outdoor;
  const need = cams + future;
  const channels = [4, 8, 16, 32].find((c) => c >= need) ?? 64;
  // H.265 continuous recording, approx GB/day per camera
  const gbDay = { "2": 11, "4": 20, "8": 40 }[res];
  const tb = Math.ceil(((cams * gbDay * days) / 1000) * 1.1 * 10) / 10;
  const disk = [1, 2, 4, 6, 8, 10, 12].find((d) => d >= tb) ?? Math.ceil(tb);
  const poeOnNvr = channels <= 16;
  const cable = Math.ceil((cams * cableM * 1.15) / 305);
  const watts = cams * 7 + 25;

  const items = [
    { item: `${indoor} indoor dome + ${outdoor} outdoor bullet cameras (${res} MP)`, why: `${cams} areas to cover now. Outdoor bullets are weather-rated; domes are harder to tamper with indoors.` },
    { item: `${channels}-channel ${poeOnNvr ? "PoE " : ""}NVR`, why: `You need ${cams} cameras now plus ${future} future additions (${need}), so the next size up is ${channels} channels.` },
    { item: `${disk} TB surveillance hard drive`, why: `${cams} cameras × ~${gbDay} GB/day at ${res} MP × ${days} days ≈ ${tb} TB with 10% headroom (H.265, continuous recording).` },
    ...(poeOnNvr ? [] : [{ item: "PoE switch", why: "Large NVRs usually don't power cameras themselves; a PoE switch supplies power over the network cable." }]),
    { item: `${cable} × 305 m box${cable > 1 ? "es" : ""} of Cat6 (outdoor-rated for external runs)`, why: `${cams} runs × ~${cableM} m average + 15% waste. Keep each run under 100 m.` },
    { item: `${cams} junction boxes and mounts`, why: "Protect connections from rain and give a clean install." },
    ...(backup ? [{ item: `Backup power ≈ ${watts} W load`, why: "Cameras (~7 W each) plus NVR. Use the solar calculator to size an inverter or UPS." }] : []),
    { item: "Professional installation", why: `${cams} cameras with cabling and configuration. Priced per camera after a survey.` },
  ];

  const num = (v: string) => Math.max(0, Number(v) || 0);
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "CCTV builder" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">CCTV system builder</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Enter your requirements. Every recommended item is explained. Final design is confirmed after a site survey.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr]">
        <div className="space-y-4 rounded-xl border bg-card p-5">
          {[["Indoor areas", indoor, setIndoor], ["Outdoor areas", outdoor, setOutdoor], ["Future cameras", future, setFuture], ["Recording days", days, setDays], ["Avg cable run (m)", cableM, setCableM]].map(([l, v, s]) => (
            <div key={l as string}><Label>{l as string}</Label><Input type="number" min={0} value={v as number} onChange={(e) => (s as (n: number) => void)(num(e.target.value))} className="mt-1" /></div>
          ))}
          <div><Label>Resolution</Label><div className="mt-1 flex gap-2">{(["2", "4", "8"] as const).map((r) => <Button key={r} size="sm" variant={res === r ? "default" : "outline"} onClick={() => setRes(r)}>{r} MP</Button>)}</div></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={backup} onChange={(e) => setBackup(e.target.checked)} /> Include backup power</label>
        </div>
        <div>
          <ol className="space-y-3">{items.map((x, n) => (
            <li key={n} className="rounded-xl border bg-card p-4"><p className="font-semibold">{x.item}</p><p className="mt-1 text-sm text-muted-foreground">{x.why}</p></li>
          ))}</ol>
          <p className="mt-4 text-sm text-muted-foreground">Higher resolution helps identification at distance but uses more storage. Night vision range and lens choice depend on each spot.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild><a href="/ip-cameras">Shop cameras</a></Button>
            <Button asChild variant="outline"><Link to="/installation-services">Book installation</Link></Button>
            <WaButton place="cctv-builder" message={`Hello WiFi Store, CCTV builder: ${cams} cameras (${indoor} indoor/${outdoor} outdoor), ${res}MP, ${days} days, ${channels}ch NVR, ${disk}TB. Please quote.`}>Send to WhatsApp for a quote</WaButton>
          </div>
          <SafetyNotices dept="security" className="mt-6" />
        </div>
      </div>
    </div>
  );
}
