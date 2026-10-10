/**
 * Client-side event log until analytics is connected. Stored locally so the
 * no-results report has data from day one.
 */
export type StoreEvent =
  | "search_performed" | "search_no_results" | "category_viewed" | "product_viewed" | "department_viewed"
  | "whatsapp_clicked" | "add_to_cart" | "checkout_started" | "order_submitted" | "quote_requested"
  | "installation_request_submitted" | "problem_selected"
  | "guide_viewed" | "diagnostic_started" | "diagnostic_completed" | "recommendation_clicked" | "bundle_added"
  | "speed_test_banner_click";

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

export function readEvents(): Record<string, unknown>[] & { event?: string }[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]") as Record<string, unknown>[]; } catch { return []; }
}
