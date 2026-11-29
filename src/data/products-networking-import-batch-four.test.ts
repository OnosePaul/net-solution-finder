import { expect, test } from "bun:test";
import { networkingImportProducts } from "./products-networking-import";

const cases = [
  ["tp-link-eap115", 105000, "Ethernet", "1 × 10/100 Mbps RJ45"],
  ["tp-link-tl-sg1210mp", 241000, "Total PoE budget", "123 W (documented V2 hardware)"],
  ["mikrotik-crs309-1g-8s", 492000, "SFP+ ports", "8 × 10G"],
] as const;

for (const [slug, price, label, value] of cases) {
  test(`batch four preserves product identifiers and specific guidance: ${slug}`, () => {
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
