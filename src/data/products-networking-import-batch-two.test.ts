import { expect, test } from "bun:test";
import { networkingImportProducts } from "./products-networking-import";

const cases = [
  ["planet-ft-802s15", 118000, "Wavelength", "1310 nm"],
  ["zyxel-gs1900-10hp", 234000, "PoE budget", "77 W total"],
  ["tp-link-archer-mr500", 300000, "LTE category", "Cat6, up to 300 Mbps down / 50 Mbps up"],
] as const;

for (const [slug, price, label, value] of cases) {
  test(`manufacturer-enriched ${slug} keeps commerce identifiers`, () => {
    const p = networkingImportProducts.find((item) => item.slug === slug);
    expect(p).toBeDefined();
    if (!p) throw new Error(`Missing product: ${slug}`);
    expect(p.slug).toBe(slug);
    expect(p.sku).toBe(`WS-NET-${slug.toUpperCase()}`);
    expect(p.price).toBe(price);
    expect(p.specs).toContainEqual({ label, value });
  });
}
