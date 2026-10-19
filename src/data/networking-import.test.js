import { test, expect } from "bun:test";
import { products, categories } from "./catalog";
import { brands } from "./brands";
import { networkingImportRows } from "./networking-import-catalogue";
import { networkingImportProducts } from "./products-networking-import";
import { productStructuredData, productQuestions, availability } from "../lib/seo-quality";

const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const key = p => `${norm(p.brand)}:${norm(p.model)}`;
test("imports only distinct models absent from the existing store", () => {
  expect(networkingImportProducts).toHaveLength(2035);
  const imported = new Set(networkingImportProducts.map(p => p.slug));
  const existing = new Set(products.filter(p => !imported.has(p.slug)).map(key));
  expect(new Set(products.map(p => p.slug)).size).toBe(products.length);
  expect(new Set(networkingImportProducts.map(key)).size).toBe(2035);
  for (const p of networkingImportProducts) expect(existing.has(key(p))).toBe(false);
  expect(imported.has("mikrotik-rb4011igs-rm")).toBe(false);
  expect(imported.has("teltonika-rut951")).toBe(false);
});
test("supplied prices round to nearest 1000 without markup", () => {
  expect(networkingImportRows.find(r => r[3] === "Archer MR500")?.[5]).toBe(300000);
  expect(networkingImportRows.find(r => r[3] === "W70B")?.[5]).toBe(129000);
  for (const p of networkingImportProducts) expect(p.price % 1000).toBe(0);
});
test("does not import supplier stock or unverified country availability", () => {
  for (const p of networkingImportProducts) {
    expect(p.stock).toBeUndefined();
    expect(p.countries).toEqual([]);
    expect(availability(p)).toBe("Request availability");
    { const o = productStructuredData(p, p.price, p.category, `https://wifistore.ng/product/${p.slug}`).offers; if (o) expect(o.availability).toBe("https://schema.org/BackOrder"); }
  }
});
test("quote prices never create retail offers", () => {
  for (const p of networkingImportProducts.filter(p => p.quoteOnly)) {
    expect(productStructuredData(p, p.price, p.category, `https://wifistore.ng/product/${p.slug}`).offers).toBeUndefined();
  }
  expect(networkingImportProducts.find(p => p.model === "AP-677")?.quoteOnly).toBe(true);
});
test("every imported model has a valid category, brand and hosted photo", () => {
  for (const p of networkingImportProducts) {
    expect(categories.some(c => c.slug === p.category)).toBe(true);
    expect(brands.some(b => (b.match ?? [b.name]).includes(p.brand))).toBe(true);
    expect(p.image).toMatch(/^(https:\/\/|\/__l5e\/assets-v1\/).+\.webp$/);
    expect(productQuestions(p, p.price).length).toBeGreaterThanOrEqual(5);
  }
});
test("SIM categories use device models rather than WiFi or Ethernet speed labels", () => {
  expect(networkingImportProducts.filter(p => p.category === "5g-routers").map(p => p.model).sort()).toEqual(["RUTM30", "RUTX50"]);
  expect(networkingImportProducts.find(p => p.model === "AP-565")?.category).toBe("outdoor-access-points");
  expect(networkingImportProducts.find(p => p.model === "TAP400")?.category).toBe("access-points");
  expect(networkingImportProducts.find(p => p.model === "TL-MR100-OUTDOOR")?.category).toBe("4g-routers");
});