import type { Product } from "./catalog";

/** Owner-approved item-only conversion; shipping and import charges are excluded. */
export const MARKETPLACE_USD_RATE = 1600;
export const MARKETPLACE_MARKUP = 0.20;

export function marketplaceSellingPrice(usd: number): number {
  if (!Number.isFinite(usd) || usd <= 0) {
    throw new Error("A verified positive USD item price is required");
  }
  return Math.max(1000, Math.round(usd * MARKETPLACE_USD_RATE * (1 + MARKETPLACE_MARKUP) / 1000) * 1000);
}

export function applyMarketplacePrice(product: Product, usd: number | undefined): Product {
  // The owner's exported list also includes quotation-only items with hidden legacy prices.
  // Only exact-slug researched entries can replace those; already displayed prices stay unchanged.
  if (usd === undefined || (product.price > 0 && !product.quoteOnly)) return product;
  const price = marketplaceSellingPrice(usd);
  const { quoteOnly: _quote, discountPrice: _discount, ...rest } = product;
  const answer = `The ${product.brand} ${product.model} costs ₦${price.toLocaleString("en-NG")} at WiFi Store. This is the item price only; delivery and import charges are excluded. Confirm the final total and availability on WhatsApp before payment by bank transfer.`;
  const hasPriceAnswer = product.faqs.some((faq) => /how much|\bprice\b|\bcost\b/i.test(faq.q));
  return {
    ...rest,
    price,
    labels: product.labels?.filter((label) => label !== "Available by quotation") ?? [],
    beforeYouBuy: [...product.beforeYouBuy, "This item price excludes delivery and import charges. Confirm the final total and availability before payment."],
    faqs: hasPriceAnswer
      ? product.faqs.map((faq) => /how much|\bprice\b|\bcost\b/i.test(faq.q) ? { ...faq, a: answer } : faq)
      : [{ q: `How much is the ${product.brand} ${product.model} in Nigeria?`, a: answer }, ...product.faqs],
  };
}