export type BudgetItem = { slug: string; price: number; quoteOnly?: boolean; hidden?: boolean; countries: readonly string[]; category: string };

export const budgetGoals = [
  { id: "portable", label: "Portable internet", categories: ["mifi"], caution: "Check local mobile signal, SIM compatibility and data-plan costs before buying." },
  { id: "router", label: "Home internet", categories: ["4g-routers", "5g-routers"], caution: "Confirm the exact network bands and signal at your address. Data subscriptions are separate." },
  { id: "wifi", label: "Improve existing WiFi", categories: ["wifi-extenders", "mesh-wifi"], caution: "Requires an existing internet connection. Placement, walls and wired connections affect coverage." },
  { id: "camera", label: "Home or shop security", categories: ["wifi-cameras", "4g-cctv-cameras", "solar-cctv"], caution: "Confirm power, recording storage, network access and mounting requirements. These are individual cameras, not a complete installed system." },
  { id: "router-power", label: "Router backup power", categories: ["router-ups"], caution: "Match your router’s voltage, connector polarity and power draw. Runtime is not guaranteed." },
  { id: "power", label: "Portable backup power", categories: ["portable-power-stations"], caution: "Confirm load, output rating and usable battery capacity. Solar panels may be sold separately; runtime needs load assessment." },
] as const;

export function budgetCandidates<T extends BudgetItem>(items: T[], budget: number, country: string, categories: readonly string[]): T[] {
  if (!Number.isFinite(budget) || budget <= 0) return [];
  return items.filter(p => !p.hidden && !p.quoteOnly && Number.isFinite(p.price) && p.price > 0 && p.price <= budget && p.countries.includes(country) && categories.includes(p.category))
    .sort((a, b) => a.price - b.price || a.slug.localeCompare(b.slug));
}

export function selectionTotal(items: BudgetItem[], quantities: Record<string, number>): number {
  return items.reduce((total, item) => total + item.price * Math.max(0, Math.floor(quantities[item.slug] ?? 0)), 0);
}

export function canIncrease(total: number, price: number, budget: number): boolean {
  return Number.isFinite(total) && Number.isFinite(price) && price > 0 && Number.isFinite(budget) && total + price <= budget;
}