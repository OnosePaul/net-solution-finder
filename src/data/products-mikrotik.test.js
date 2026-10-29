import { describe, expect, test } from "bun:test";
import { products, productBySlug } from "./catalog";
import { mikrotikProducts } from "./products-mikrotik";

describe("MikroTik model additions", () => {
  test("adds only 13 distinct missing models without slug collisions", () => {
    expect(mikrotikProducts).toHaveLength(13);
    expect(new Set(products.map(p => p.slug)).size).toBe(products.length);
    for (const p of mikrotikProducts) {
      expect(products.filter(x => x.brand === "MikroTik" && x.model.toLowerCase() === p.model.toLowerCase())).toHaveLength(1);
      expect(productBySlug(p.slug)).toBeDefined();
    }
  });
  test("unknown prices, stock and country availability are not invented", () => {
    for (const p of mikrotikProducts) {
      expect(p.price).toBe(0);
      expect(p.quoteOnly).toBe(true);
      expect(p.stock).toBeUndefined();
      expect(p.countries).toEqual([]);
      expect(p.image).toStartWith("/__l5e/assets-v1/");
    }
  });
  test("LHG tripack is three units, distinct from the existing four-pack", () => {
    const p = mikrotikProducts.find(p => p.model === "RBLHG5kit");
    expect(p.specs.find(s => s.label === "Package").value).toBe("3 × LHG 5 units");
    expect(products.some(p => p.model === "LHG 5 (4-pack)")).toBe(true);
  });
  test("hAP ax S is not hAP ax3 and uses a 2.5G SFP cage", () => {
    const p = mikrotikProducts.find(p => p.model === "E62iUGS-2axD5axT");
    expect(p.specs.find(s => s.label === "Fibre").value).toBe("1 × SFP, 2.5G supported");
    expect(p.specs.find(s => s.label === "Ethernet").value).toBe("5 × Gigabit");
  });
  test("RBPOE is passive and only 10/100 Mbps", () => {
    const p = mikrotikProducts.find(p => p.model === "RBPOE");
    expect(p.specs.find(s => s.label === "Ethernet").value).toBe("10/100 Mbps");
    expect(p.specs.find(s => s.label === "PoE type").value).toBe("Passive");
  });
  test("new listings use the business delivery estimates", () => {
    for (const p of mikrotikProducts) {
      expect(p.delivery).toContain("Lagos: 1–2 working days");
      expect(p.delivery).toContain("outside Lagos: 3–5 working days");
    }
  });
});