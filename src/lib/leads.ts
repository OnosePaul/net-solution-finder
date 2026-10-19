import { supabase } from "@/integrations/supabase/client";
import { trackEvent } from './analytics';

export type LeadKind = "quote" | "installation" | "order" | "survey";

/** Saves a lead for the sales team. Anyone can insert; only staff can read (RLS). */
export async function submitLead(kind: LeadKind, ref: string, data: Record<string, string>) {
  let sourceChannel = 'direct';
  try { sourceChannel = sessionStorage.getItem('wifistore.referral') ?? 'direct'; } catch { /* unavailable storage */ }
  const pick = (...k: string[]) => k.map((x) => data[x]).find((v) => v && v.trim()) || null;
  const { error } = await supabase.from("leads").insert({
    ref,
    kind,
    name: pick("contact", "name"),
    company: pick("company"),
    phone: pick("phone"),
    email: pick("email"),
    country: pick("country") ?? "Nigeria",
    city: pick("city", "location"),
    industry: pick("industry"),
    service: pick("service"),
    budget: pick("budget"),
    details: { ...data, source_path: typeof window === 'undefined' ? '' : window.location.pathname, source_channel: sourceChannel },
  });
  if (error) console.error("lead insert failed", error.message);
  if (!error) trackEvent('lead_saved', { kind });
  return !error;
}
