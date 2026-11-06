import { referralChannel, pageType } from './referral';

/**
 * Client-side event log until analytics is connected. Stored locally so the
 * no-results report has data from day one.
 */
export type StoreEvent =
  | "search_performed" | "search_no_results" | "category_viewed" | "product_viewed" | "department_viewed"
  | "whatsapp_clicked" | "add_to_cart" | "checkout_started" | "order_submitted" | "quote_requested"
  | "installation_request_submitted" | "problem_selected"
  | "guide_viewed" | "diagnostic_started" | "diagnostic_completed" | "recommendation_clicked" | "bundle_added"
  | "speed_test_banner_click" | "page_view" | "lead_saved" | "guide_product_clicked";

const KEY = "wifistore.events.v1";

export function trackEvent(event: StoreEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const path = window.location.pathname.slice(0, 250);
  if (!path.startsWith('/admin') && !path.startsWith('/auth') && ['page_view','whatsapp_clicked','add_to_cart','checkout_started','lead_saved','guide_product_clicked'].includes(event)) {
    let channel = referralChannel(document.referrer);
    try {
      const stored = sessionStorage.getItem('wifistore.referral');
      if (stored && ['direct','search','ai','social','referral'].includes(stored)) channel = stored as typeof channel;
      else sessionStorage.setItem('wifistore.referral', channel);
    } catch { /* private browsing */ }
    const kind = typeof payload['page_type'] === 'string' && ['product','category','brand','guide','solution','collection','comparison','other'].includes(payload['page_type']) ? payload['page_type'] as ReturnType<typeof pageType> : pageType(path);
    void import('@/integrations/supabase/client').then(async ({ supabase }) => {
      await supabase.from('commerce_events').insert({ event, path, page_type: kind, channel });
    }).catch(() => { /* Analytics must not interrupt shopping. */ });
  }
  try {
    const log = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown[];
    log.push({ event, ...payload, path, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(log.slice(-500)));
  } catch {
    /* ignore */
  }
}

export function readEvents(): Record<string, unknown>[] & { event?: string }[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Record<string, unknown>[]; } catch { return []; }
}
