import type { findCatalogueItems } from "./catalogue-search";

export type AdviserProduct = ReturnType<typeof findCatalogueItems>[number];
export type Recommendation = AdviserProduct & { reason: string; quantity?: number };

export function packageQuantity(p: Recommendation) {
  return Number.isInteger(p.quantity) && (p.quantity ?? 0) > 0 ? Math.min(p.quantity ?? 1, 20) : 1;
}

export function packageTotal(products: Recommendation[]) {
  return products.reduce((sum, p) => sum + (p.price ?? 0) * packageQuantity(p), 0);
}

export function canCartPackage(products: Recommendation[]) {
  return (
    products.length > 0 &&
    products.every((p) => p.countryVerified && p.price !== null && p.price > 0)
  );
}

export function selectRecommendations(
  catalogue: AdviserProduct[],
  selections: { slug: string; reason: string; quantity?: number }[],
  budget: number | null = null,
): Recommendation[] {
  const seen = new Set<string>();
  let total = 0;
  return selections.flatMap(({ slug, reason, quantity }) => {
    const product = catalogue.find((p) => p.slug === slug);
    if (!product || seen.has(slug) || !reason.trim()) return [];
    const recommendation = { ...product, reason: reason.trim(), quantity: quantity ?? 1 };
    const qty = packageQuantity(recommendation);
    const cost = (product.price ?? 0) * qty;
    if (budget !== null && (product.price === null || total + cost > budget)) return [];
    total += cost;
    seen.add(slug);
    return [{ ...recommendation, quantity: qty }];
  });
}

export function readRecommendations(output: unknown): Recommendation[] {
  if (!output || typeof output !== "object" || !("products" in output)) return [];
  if (!Array.isArray(output.products)) return [];
  return output.products.filter(
    (p): p is Recommendation =>
      p &&
      typeof p === "object" &&
      typeof p.slug === "string" &&
      typeof p.name === "string" &&
      typeof p.reason === "string" &&
      (p.price === null || typeof p.price === "number") &&
      Array.isArray(p.limits) &&
      typeof p.countryVerified === "boolean",
  );
}

export function adviserHandoff(
  kind: "support" | "assessment",
  context: { adviser: string; country: string; budget: string; transcript: string },
  recommendations: Recommendation[],
) {
  const request =
    kind === "assessment"
      ? "I would like a technician site assessment. Please confirm service coverage, assessment fees and an appointment before arranging a visit."
      : "I would like human support to review the AI advice and help resolve my problem.";
  return [
    `Hello WiFi Store, ${request}`,
    `Topic: ${context.adviser}. Country: ${context.country}. Budget: ${context.budget || "not specified"}.`,
    recommendations.length ? "Products discussed (not a confirmed compatible bundle):" : "",
    ...recommendations.map(
      (p) =>
        `${packageQuantity(p)} × ${p.name} — ${p.price === null ? "Request price" : `₦${p.price.toLocaleString("en-NG")} each`}\nhttps://wifistore.ng/product/${p.slug}`,
    ),
    "Conversation:",
    context.transcript.slice(-6000),
  ]
    .filter(Boolean)
    .join("\n\n");
}
