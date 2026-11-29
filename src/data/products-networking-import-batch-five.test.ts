import { expect, test } from "bun:test";
import { networkingImportProducts } from "./products-networking-import";

const cases = [
  ["tp-link-c24", 74000, "Wireless class", "AC750 (Wi-Fi 5)"],
  ["tp-link-td-w9960", 67000, "Broadband interface", "VDSL2 / ADSL2+ DSL"],
  ["tp-link-tl-wa1201", 126000, "Ethernet", "1 × Gigabit RJ45"],
] as const;

for (const [slug, price, label, value] of cases) {
  test(`batch five preserves identifiers and verified guidance: ${slug}`, () => {
    const p = networkingImportProducts.find(item => item.slug === slug);
    expect(p).toBeDefined();
    if (!p) throw new Error(`Missing product: ${slug}`);
    expect(p.sku).toBe(`WS-NET-${slug.toUpperCase()}`);
    expect(p.price).toBe(price);
    expect(p.specs).toContainEqual({ label, value });
    expect(p.bestFor?.length).toBeGreaterThan(0);
    expect(p.notIdealFor?.length).toBeGreaterThan(0);
  });
}
