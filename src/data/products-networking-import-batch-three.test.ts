import { expect, test } from "bun:test";
import { networkingImportProducts } from "./products-networking-import";

const cases = [
  ["tp-link-re500x", 131000, "Wi-Fi", "Wi-Fi 6 (802.11ax), AX1500"],
  ["tp-link-cpe605", 144000, "Antenna", "23 dBi directional"],
  ["mikrotik-s-85dlc05d", 56000, "Wavelength", "850 nm"],
] as const;

for (const [slug, price, label, value] of cases) {
  test(`priority-brand enrichment preserves identifiers and includes verified guidance: ${slug}`, () => {
    const p = networkingImportProducts.find(item => item.slug === slug);
    expect(p).toBeDefined();
    if (!p) throw new Error(`Missing product: ${slug}`);
    expect(p.slug).toBe(slug);
    expect(p.sku).toBe(`WS-NET-${slug.toUpperCase()}`);
    expect(p.price).toBe(price);
    expect(p.specs).toContainEqual({ label, value });
    expect(p.bestFor?.length).toBeGreaterThan(0);
    expect(p.notIdealFor?.length).toBeGreaterThan(0);
  });
}
