import { describe, expect, test } from "bun:test";
import { products, categories, productBySlug } from "./catalog";
import { octoberProducts } from "./products-october";

describe("October spreadsheet import", () => {
  test("adds 156 distinct products from 173 supplied rows", () => {
    expect(octoberProducts).toHaveLength(156);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    const keys = octoberProducts.map((p) => `${p.brand}:${p.model}`.toLowerCase().replace(/[^a-z0-9:]/g, ""));
    expect(new Set(keys).size).toBe(156);
  });
  test("retains the photographed Starlink Gen 3 and Mini listings instead of importing repeats", () => {
    expect(octoberProducts.some((p) => p.brand === "Starlink" && /mini|gen 3|v4/i.test(p.name))).toBe(false);
    expect(productBySlug("starlink-gen-3-standard-kit")?.image).toMatch(/assets-v1/);
    expect(productBySlug("starlink-mini-standard-wifi-kit-mini")?.image).toMatch(/assets-v1/);
  });
  test("rounds the supplied DIR-X3000Z price to the nearest 1000", () => {
    expect(octoberProducts.find((p) => p.model === "DIR-X3000Z")?.price).toBe(59000);
  });
  test("never implies verified stock or country availability for imported items", () => {
    for (const p of octoberProducts) {
      expect(p.countries).toEqual([]);
      expect(p.stock).toBeUndefined();
      expect(categories.some((c) => c.slug === p.category)).toBe(true);
      expect(p.image).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });
  test("keeps missing and implausibly high prices in the quotation workflow", () => {
    expect(octoberProducts.find((p) => p.model === "DPH-115SE")?.quoteOnly).toBe(true);
    expect(octoberProducts.find((p) => p.model === "MI-1000-E150AH")?.quoteOnly).toBe(true);
    expect(octoberProducts.find((p) => p.model === "DELTA 2")?.quoteOnly).toBe(true);
  });
  test("retains distinct controller capacities and UPS battery accessories", () => {
    expect(octoberProducts.filter((p) => p.model.startsWith("AC650-")).map((p) => p.model).sort()).toEqual(["AC650-128AP", "AC650-256AP"]);
    expect(octoberProducts.find((p) => p.model === "SRV36BP-9A")?.category).toBe("solar-batteries");
    expect(octoberProducts.find((p) => p.model === "SRV1KIL")?.category).toBe("ups-systems");
  });
});