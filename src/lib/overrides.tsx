import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

export type Override = { slug: string; price: number | null; hidden: boolean; note: string | null };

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
    bump = () => setV((x) => x + 1);
    void supabase.from("product_overrides").select("slug, price, hidden, note").then(({ data }) => {
      if (data) applyOverrides(data as Override[], true);
    });
    return () => { bump = null; };
  }, []);
  return <VersionContext.Provider value={v}>{children}</VersionContext.Provider>;
}
