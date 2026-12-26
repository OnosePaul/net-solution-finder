import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Override = { slug: string; price: number | null; hidden: boolean; note: string | null; show_price?: boolean; redirect_to?: string | null };

/** Staff edits from the dashboard, applied on top of the catalogue files. */
const overrideMap = new Map<string, Override>();
export const getOverride = (slug: string) => overrideMap.get(slug);

const VersionContext = createContext(0);
export const useOverridesVersion = () => useContext(VersionContext);

let bump: (() => void) | null = null;
export function applyOverrides(rows: Override[], replace = false) {
  if (replace) overrideMap.clear();
  for (const r of rows) overrideMap.set(r.slug, { ...r, price: r.price == null ? null : Number(r.price) });
  bump?.();
}
export function removeOverride(slug: string) {
  overrideMap.delete(slug);
  bump?.();
}

export function OverridesProvider({ children }: { children: ReactNode }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let active = true;
    bump = () => setV((x) => x + 1);
    void import('@/integrations/supabase/client').then(async ({ supabase }) => {
      const { readAllRows } = await import('./paged-read');
      // Paged: a single read stops at 1,000 rows and would drop newer saved prices.
      const data = await readAllRows((from, to) => supabase.from("product_overrides").select("slug, price, hidden, show_price, redirect_to", { count: "exact" }).order("slug").range(from, to));
      if (active) applyOverrides(data.map((r) => ({ ...r, note: null })) as Override[], true);
    }).catch(() => { /* Preserve server-loaded prices if refresh fails. */ });
    return () => { active = false; bump = null; };
  }, []);
  return <VersionContext.Provider value={v}>{children}</VersionContext.Provider>;
}
