import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { SOLAR_DISCLAIMER } from "@/data/catalog";

export const Route = createFileRoute("/solar-calculator")({
  head: () => pageHead("Solar sizing calculator — inverter, battery and panel estimate | WiFi Store", "Estimate the inverter, battery and solar panels needed for Starlink, routers, CCTV, lights, fans and more.", "/solar-calculator"),
  component: Page,
});

type Row = { name: string; watts: number; qty: number; hours: number };
const presets: Row[] = [
  { name: "Starlink", watts: 60, qty: 0, hours: 12 }, { name: "Router", watts: 12, qty: 1, hours: 24 },
  { name: "Access point", watts: 12, qty: 0, hours: 24 }, { name: "CCTV camera", watts: 7, qty: 0, hours: 24 },
  { name: "NVR/DVR", watts: 25, qty: 0, hours: 24 }, { name: "Switch", watts: 15, qty: 0, hours: 24 },
  { name: "TV", watts: 100, qty: 1, hours: 5 }, { name: "Lights (LED)", watts: 10, qty: 6, hours: 6 },
  { name: "Fans", watts: 60, qty: 2, hours: 8 }, { name: "Computers (laptop)", watts: 65, qty: 1, hours: 6 },
  { name: "POS terminal", watts: 10, qty: 0, hours: 10 }, { name: "Refrigerator", watts: 150, qty: 0, hours: 10 },
];

function Page() {
  const [rows, setRows] = useState<Row[]>(presets);
  const [sunHours, setSun] = useState(4.5);
  const upd = (i: number, k: keyof Row, v: string) => setRows(rows.map((r, n) => (n === i ? { ...r, [k]: k === "name" ? v : Math.max(0, Number(v) || 0) } : r)));
  const active = rows.filter((r) => r.qty > 0);
  const load = active.reduce((s, r) => s + r.watts * r.qty, 0);
  const wh = active.reduce((s, r) => s + r.watts * r.qty * r.hours, 0);
  const inverterVA = Math.ceil((load * 1.25) / 0.8 / 500) * 500 || 0;
  const volts = wh > 4000 ? 48 : wh > 1500 ? 24 : 12;
  const batteryWh = Math.ceil(wh / 0.8 / 0.9); // 80% usable (lithium), 90% inverter efficiency
  const batteryAh = Math.ceil(batteryWh / volts);
  const panelW = Math.ceil(wh / sunHours / 0.75 / 50) * 50;
  const panels = Math.ceil(panelW / 450);
  const runtime = load ? ((batteryWh * 0.8 * 0.9) / load).toFixed(1) : "0";

  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Solar calculator" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Solar sizing calculator</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Set quantity, wattage and daily hours for what you want to power. Wattages are typical values — use your device labels if known.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="overflow-x-auto rounded-xl border bg-card">
          <table className="w-full text-sm">
            <thead><tr className="border-b text-left"><th className="p-3">Device</th><th className="p-3">Watts</th><th className="p-3">Qty</th><th className="p-3">Hours/day</th></tr></thead>
            <tbody>{rows.map((r, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="p-2">{i < presets.length ? r.name : <Input value={r.name} onChange={(e) => upd(i, "name", e.target.value)} />}</td>
                {(["watts", "qty", "hours"] as const).map((k) => <td key={k} className="p-2"><Input type="number" min={0} className="w-20" value={r[k]} onChange={(e) => upd(i, k, e.target.value)} /></td>)}
              </tr>
            ))}</tbody>
          </table>
          <div className="flex flex-wrap items-center gap-4 p-3">
            <Button size="sm" variant="outline" onClick={() => setRows([...rows, { name: "Custom device", watts: 50, qty: 1, hours: 4 }])}>Add custom device</Button>
            <label className="flex items-center gap-2 text-sm">Peak sun hours <Input type="number" step={0.5} className="w-20" value={sunHours} onChange={(e) => setSun(Math.max(1, Number(e.target.value) || 1))} /></label>
          </div>
        </div>
        <div className="space-y-3 rounded-xl border bg-card p-5">
          <h2 className="font-display text-xl font-semibold">Estimate</h2>
          {[["Total load", `${load} W`], ["Daily energy", `${(wh / 1000).toFixed(2)} kWh`], ["Inverter", inverterVA ? `${inverterVA} VA (${(inverterVA / 1000).toFixed(1)} kVA)` : "—"], ["Battery", `${(batteryWh / 1000).toFixed(1)} kWh ≈ ${batteryAh} Ah at ${volts} V (lithium)`], ["Solar panels", `${panelW} W ≈ ${panels} × 450 W panels`], ["Est. runtime on battery alone", `${runtime} h at full load`]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 border-b pb-2 text-sm last:border-0"><span className="text-muted-foreground">{k}</span><span className="text-right font-semibold">{v}</span></div>
          ))}
          <p className="text-sm"><strong>Accessories:</strong> charge controller (if not hybrid), MC4 connectors, solar cable, DC breakers, surge protection, mounting structure.</p>
          <p className="text-sm"><strong>Installation:</strong> required by a qualified solar installer.</p>
          <p className="rounded-md bg-warning/10 p-3 text-xs">{SOLAR_DISCLAIMER} This is an estimate, not a guarantee — exact runtime needs a verified site survey.</p>
          <div className="flex flex-col gap-2">
            <Button asChild><Link to="/business-enquiries">Request a site survey</Link></Button>
            <WaButton place="solar-calculator" message={`Hello WiFi Store, solar calculator: load ${load}W, ${(wh / 1000).toFixed(2)}kWh/day, inverter ~${inverterVA}VA, battery ~${(batteryWh / 1000).toFixed(1)}kWh, panels ~${panelW}W. Please advise.`}>Send estimate on WhatsApp</WaButton>
          </div>
        </div>
      </div>
    </div>
  );
}
