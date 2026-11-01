import { expect, test } from "bun:test";
import { findCatalogueItems } from "./catalogue-search";
const p = { slug: "router", name: "Test MiFi", model: "M1", category: "mifi", price: 50000, countries: [], benefit: "Portable internet", specs: [], beforeYouBuy: [], compatibleWith: [], requiredAccessories: [] };
test("AI catalogue search never invents or exceeds budget prices", () => {
  expect(findCatalogueItems([p], "mifi", "NG", 40000)).toEqual([]);
  expect(findCatalogueItems([p], "mifi", "NG", 50000)[0].price).toBe(50000);
});
test("AI search does not infer country or stock verification", () => {
  expect(findCatalogueItems([p], "mifi", "NG", null)[0].countryVerified).toBe(false);
  expect(findCatalogueItems([{ ...p, hidden: true }], "mifi", "NG", null)).toEqual([]);
});
test("unpriced and quote-only products have no asserted price", () => {
  expect(findCatalogueItems([{ ...p, quoteOnly: true }], "mifi", "NG", null)[0].price).toBeNull();
});