import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { inferProvider, normalizeLocation, SPEED_PROVIDERS, SPEED_CONNECTIONS } from "@/lib/speed-provider";

const noStore = { "Cache-Control": "no-store" };
const DAY = 86400000;
const median = (a: number[]) => { a.sort((x, y) => x - y); const m = Math.floor(a.length / 2); return a.length % 2 ? a[m]! : (a[m - 1]! + a[m]!) / 2; };
const metric = z.number().finite().min(0).max(100000);

const body = z.object({
  consent: z.literal(true),
  id: z.string().uuid(),
  participant: z.string().uuid(),
  download: metric, upload: metric, latency: metric,
  area: z.string().max(120).optional().nullable(),
  areaSource: z.string().max(40).optional().nullable(),
  provider: z.enum(SPEED_PROVIDERS).optional().nullable(),
  connection: z.enum(SPEED_CONNECTIONS).optional().nullable(),
  coords: z.tuple([z.number().min(-90).max(90), z.number().min(-180).max(180)]).optional().nullable(),
  feedback: z.enum(["Yes", "No"]).optional().nullable(),
  networkHint: z.object({ organization: z.string().max(160).nullable().optional(), city: z.string().max(160).nullable().optional(), country: z.string().max(2).nullable().optional(), asn: z.number().int().min(1).max(4294967295).nullable().optional() }).optional().nullable(),
});

type Row = { participant: string; provider: string; connection: string; download: number; upload: number; latency: number; created_at: string };

export const Route = createFileRoute("/api/public/speed/readings")({
  server: {
    handlers: {
      // Local summaries: only groups with 3+ distinct devices are shown, so no single device is exposed.
      GET: async ({ request }) => {
        const q = new URL(request.url).searchParams;
        const grid = q.get("grid");
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        let query = supabaseAdmin.from("speed_readings").select("participant,provider,connection,download,upload,latency,created_at").gt("created_at", new Date(Date.now() - 90 * DAY).toISOString()).neq("provider", "Unknown").order("created_at", { ascending: false }).limit(2000);
        if (grid) {
          const p = grid.split(",").map(Number);
          if (p.length !== 2 || p.some((n) => !Number.isFinite(n)) || Math.abs(p[0]!) > 90 || Math.abs(p[1]!) > 180) return Response.json({ error: "Invalid location grid" }, { status: 400 });
          query = query.eq("grid", p.map((n) => n.toFixed(2)).join(","));
        } else {
          const area = normalizeLocation(q.get("area"));
          if (!area) return Response.json({ error: "Enter a city, neighbourhood or street, or add your GPS location" }, { status: 400 });
          query = query.ilike("area", area.replace(/[%_\\]/g, "\\$&")).not("location_source", "in", "(ip-city,gps-grid,unknown)");
        }
        const { data, error } = await query;
        if (error) return Response.json({ error: "Results unavailable right now" }, { status: 503 });
        const groups = new Map<string, Row[]>();
        for (const r of (data ?? []) as Row[]) { const k = r.provider + "|" + r.connection; groups.set(k, [...(groups.get(k) ?? []), r]); }
        let insufficient = false;
        const summaries = [...groups.values()].flatMap((rows) => {
          const devices = new Map<string, Row[]>();
          for (const r of rows) devices.set(r.participant, [...(devices.get(r.participant) ?? []), r]);
          if (devices.size < 3) { insufficient = true; return []; }
          const per = [...devices.values()].map((rs) => ({ download: median(rs.map((r) => r.download)), upload: median(rs.map((r) => r.upload)), latency: median(rs.map((r) => r.latency)) }));
          return [{ provider: rows[0]!.provider, connection: rows[0]!.connection, tests: rows.length, contributors: devices.size, download: median(per.map((r) => r.download)), upload: median(per.map((r) => r.upload)), latency: median(per.map((r) => r.latency)), latest: rows[0]!.created_at }];
        });
        return Response.json({ groups: summaries, insufficient }, { headers: noStore });
      },
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Invalid origin" }, { status: 403 });
        let b: z.infer<typeof body>;
        try { const raw = await request.text(); if (raw.length > 4096) throw Error(); b = body.parse(JSON.parse(raw)); }
        catch { return Response.json({ error: "Invalid result or contribution consent" }, { status: 400 }); }
        if (b.area && !normalizeLocation(b.area)) return Response.json({ error: "Invalid area" }, { status: 400 });
        const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(b.participant));
        const participant = Array.from(new Uint8Array(hash), (x) => x.toString(16).padStart(2, "0")).join("");
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: existing } = await supabaseAdmin.from("speed_readings").select("participant,created_at").eq("id", b.id).maybeSingle();
        if (existing && existing.participant !== participant) return Response.json({ error: "Result belongs to another device" }, { status: 403 });
        if (!existing) {
          const { count } = await supabaseAdmin.from("speed_readings").select("id", { count: "exact", head: true }).eq("participant", participant).gt("created_at", new Date(Date.now() - DAY).toISOString());
          if ((count ?? 0) >= 6) return Response.json({ error: "Six contributions per device per day. Your test still works; please contribute again tomorrow." }, { status: 429 });
        }
        const { resolveNetwork } = await import("@/lib/speed-network.server");
        let network = await resolveNetwork(request);
        let browserLookup = false;
        if (!network.organization && b.networkHint?.organization) {
          network = { ...network, organization: b.networkHint.organization, city: b.networkHint.city || network.city, country: b.networkHint.country || network.country, asn: b.networkHint.asn ?? null };
          browserLookup = true;
        }
        const grid = b.coords ? b.coords.map((n) => n.toFixed(2)).join(",") : null;
        const area = normalizeLocation(b.area);
        const provider = b.provider || inferProvider(network.organization);
        const locationSource = area ? (grid && (b.areaSource === "gps-locality" || b.areaSource === "gps-city") ? b.areaSource : "user-entered") : grid ? "gps-grid" : network.city ? "ip-city" : "unknown";
        const row = {
          id: b.id, participant, area: area || "Unknown", provider, connection: b.connection || "Unknown",
          download: b.download, upload: b.upload, latency: b.latency, grid,
          city: network.city, country: network.country, asn: network.asn, network_org: network.organization,
          provider_source: b.provider ? "user-confirmed" : provider === "Unknown" ? "unknown" : browserLookup ? "browser-ip-inferred" : "network-inferred",
          location_source: locationSource, feedback: b.feedback || null,
        };
        const { error } = await supabaseAdmin.from("speed_readings").upsert(row, { onConflict: "id" });
        if (error) return Response.json({ error: "Could not save right now" }, { status: 503 });
        return Response.json({ ok: true, id: b.id });
      },
    },
  },
});
