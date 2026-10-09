import { createContext, useContext } from "react";
import type { Session } from "@supabase/supabase-js";

export type AdminCtx = { session: Session; roles: string[]; isAdmin: boolean };
export const AdminContext = createContext<AdminCtx | null>(null);
export function useAdmin() {
  const c = useContext(AdminContext);
  if (!c) throw new Error("useAdmin outside admin layout");
  return c;
}

export const LEAD_STATUSES = ["new", "contacted", "site_survey_required", "survey_scheduled", "quotation_prepared", "quotation_sent", "awaiting_payment", "approved", "installation_scheduled", "installation_completed", "closed", "cancelled"] as const;
export const label = (s: string) => s.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
export const isOpenLead = (s: string) => !["closed", "cancelled"].includes(s);
export const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
