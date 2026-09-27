/**
 * Lightweight client-side event log. Phase 1 stores events locally so the
 * "searches with no results" report has data to work with; swap for a real
 * analytics backend when Cloud is enabled.
 */
export type StoreEvent =
  | "search_performed"
  | "search_no_results"
  | "category_viewed"
  | "product_viewed"
  | "whatsapp_clicked"
  | "add_to_cart"
  | "checkout_started"
  | "order_submitted"
  | "installation_request_submitted";

const KEY = "wifistore.events.v1";

export function trackEvent(event: StoreEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  try {
    const log = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown[];
    log.push({ event, ...payload, at: new Date().toISOString() });
    localStorage.setItem(KEY, JSON.stringify(log.slice(-500)));
  } catch {
    /* ignore */
  }
}
