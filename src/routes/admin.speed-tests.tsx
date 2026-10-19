import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/speed-tests")({
  head: () => ({ meta: [{ title: 'Speed tests | WiFi Store staff' }, { name: 'description', content: 'Review contributed internet measurements.' }, { property: 'og:title', content: 'Speed tests | WiFi Store staff' }, { property: 'og:description', content: 'Review contributed internet measurements.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: SpeedAdmin,
});

function SpeedAdmin() {
  const q = useQuery({ queryKey: ["admin", "speed"], queryFn: async () => (await supabase.from("speed_readings").select("*").order("created_at", { ascending: false }).limit(5000)).data ?? [] });
  const [area, setArea] = useState("");
  const [provider, setProvider] = useState("all");
  const rows = q.data ?? [];
  const providers = [...new Set(rows.map((r) => r.provider))].sort();
  const shown = useMemo(() => rows.filter((r) => (provider === "all" || r.provider === provider) && (!area || `${r.area} ${r.city ?? ""}`.toLowerCase().includes(area.toLowerCase()))), [rows, provider, area]);
  const avg = (k: "download" | "upload" | "latency") => (shown.length ? shown.reduce((s, r) => s + r[k], 0) / shown.length : 0).toFixed(1);

  const download = () => {
    const head = ["date", "area", "city", "country", "provider", "connection", "download_mbps", "upload_mbps", "latency_ms", "feedback"];
    const csv = [head.join(","), ...shown.map((r) => [r.created_at, r.area, r.city, r.country, r.provider, r.connection, r.download, r.upload, r.latency, r.feedback].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "speed-tests.csv";
    a.click();
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Speed tests</h1>
      <p className="mt-1 text-sm text-muted-foreground">Results visitors chose to share. No names or contact details are stored.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        {[["Results", shown.length], ["Avg download", `${avg("download")} Mbps`], ["Avg upload", `${avg("upload")} Mbps`], ["Avg response", `${avg("latency")} ms`]].map(([k, v]) => (
          <div key={k} className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">{k}</p><p className="font-display text-xl font-bold tabular-nums">{v}</p></div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Input placeholder="Filter by area" value={area} onChange={(e) => setArea(e.target.value)} className="h-9 w-52 bg-background" />
        <select value={provider} onChange={(e) => setProvider(e.target.value)} className="h-9 rounded-md border bg-background px-3 text-sm">
          <option value="all">All providers</option>{providers.map((p) => <option key={p}>{p}</option>)}
        </select>
        <Button size="sm" variant="outline" onClick={download} disabled={!shown.length}>Download spreadsheet</Button>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">When</th><th className="p-3">Area</th><th className="p-3">Provider</th><th className="p-3">Connection</th><th className="p-3 text-right">Down</th><th className="p-3 text-right">Up</th><th className="p-3 text-right">Response</th></tr></thead>
          <tbody>
            {shown.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-muted-foreground">{q.isLoading ? "Loading…" : "No results yet."}</td></tr>}
            {shown.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="p-3">{new Date(r.created_at).toLocaleString()}</td><td className="p-3">{r.area}{r.city ? `, ${r.city}` : ""}</td>
                <td className="p-3">{r.provider}</td><td className="p-3">{r.connection}</td>
                <td className="p-3 text-right tabular-nums">{r.download.toFixed(1)}</td><td className="p-3 text-right tabular-nums">{r.upload.toFixed(1)}</td><td className="p-3 text-right tabular-nums">{Math.round(r.latency)} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
