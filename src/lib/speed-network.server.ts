export type NetworkContext = { asn: number | null; organization: string | null; city: string | null; country: string | null; colo: string | null };

const clean = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 160) : null);
const cache = new Map<string, { expires: number; value: NetworkContext }>();

// Uses the edge's own visitor metadata first, then a free IP lookup. The raw IP is never stored.
export async function resolveNetwork(request: Request): Promise<NetworkContext> {
  const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
  const base: NetworkContext = {
    asn: typeof cf?.["asn"] === "number" ? cf["asn"] as number : null,
    organization: clean(cf?.["asOrganization"]),
    city: clean(cf?.["city"]),
    country: clean(cf?.["country"]) || clean(request.headers.get("cf-ipcountry")),
    colo: clean(cf?.["colo"]),
  };
  if (base.organization) return base;
  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  if (!ip || !/^[0-9a-f:.]+$/i.test(ip)) return base;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  const key = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return { ...hit.value, colo: base.colo };
  try {
    const r = await fetch("https://ipwho.is/" + encodeURIComponent(ip) + "?fields=success,connection,city,country_code", { signal: AbortSignal.timeout(4500) });
    if (!r.ok) return base;
    const d = (await r.json()) as { success?: boolean; connection?: { asn?: number; isp?: string; org?: string }; city?: string; country_code?: string };
    if (d.success !== true) return base;
    const value: NetworkContext = {
      ...base,
      asn: typeof d.connection?.asn === "number" ? d.connection.asn : base.asn,
      organization: clean(d.connection?.isp) || clean(d.connection?.org),
      city: clean(d.city) || base.city,
      country: clean(d.country_code) || base.country,
    };
    if (cache.size >= 500) cache.clear();
    cache.set(key, { expires: Date.now() + 15 * 60000, value });
    return value;
  } catch {
    return base;
  }
}
