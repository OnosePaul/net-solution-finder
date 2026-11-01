import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { marketplaceUsdBySlug } from "./marketplace-prices";
import { marketplaceSellingPrice } from "./marketplace-price-rules";

describe("verified exact-model marketplace prices", () => {
  test("Cisco PVDM4-128 new-unit price uses the verified 499 dollar offer", () => {
    expect(products.find((p) => p.slug === "cisco-pvdm4-128")?.price).toBe(958000);
  });
  test("MikroTik 3m cable uses the verified 74 dollar offer", () => {
    expect(products.find((p) => p.slug === "mikrotik-xq-da0003")?.price).toBe(142000);
  });
  test("every verified price is applied to an existing exact-slug listing", () => {
    for (const [slug, usd] of Object.entries(marketplaceUsdBySlug)) {
      const product = products.find((p) => p.slug === slug);
      expect(product).toBeDefined();
      expect(product.price).toBe(marketplaceSellingPrice(usd));
      expect(product.quoteOnly).toBeFalsy();
      expect(product.stock).toBeUndefined();
    }
  });
});