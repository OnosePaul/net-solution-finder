import { expect, test } from "bun:test";
import {
  adviserHandoff,
  selectRecommendations,
  packageTotal,
  canCartPackage,
} from "./recommendations";
import { findCatalogueItems } from "./catalogue-search";

const products = findCatalogueItems(
  [
    {
      slug: "router-ups",
      name: "Router UPS",
      model: "U1",
      category: "router-ups",
      price: 50000,
      countries: [],
      benefit: "Router backup power",
      specs: [],
      beforeYouBuy: ["Confirm voltage"],
      compatibleWith: [],
      requiredAccessories: [],
    },
  ],
  "router",
  "NG",
  null,
);
test("recommendations contain only searched catalogue products, without duplicates", () => {
  const selected = selectRecommendations(products, [
    { slug: "invented", reason: "Wrong" },
    { slug: "router-ups", reason: "Backup for outages" },
    { slug: "router-ups", reason: "Repeated" },
  ]);
  expect(selected.map((p) => p.slug)).toEqual(["router-ups"]);
  expect(selected[0].price).toBe(50000);
  expect(selected[0].countryVerified).toBe(false);
  expect(selected[0].limits).toEqual(["Confirm voltage"]);
});
test("both handoffs include every recommended product's direct link", () => {
  const selected = selectRecommendations(products, [
    { slug: "router-ups", reason: "Backup for outages" },
  ]);
  for (const kind of ["support", "assessment"]) {
    expect(
      adviserHandoff(
        kind,
        { adviser: "power", country: "Nigeria", budget: "50000", transcript: "Power cuts" },
        selected,
      ),
    ).toContain("https://wifistore.ng/product/router-ups");
  }
});
test("package quantities contribute to total and combined budget cap", () => {
  const selected = selectRecommendations(
    products,
    [{ slug: "router-ups", reason: "Backup", quantity: 2 }],
    100000,
  );
  expect(packageTotal(selected)).toBe(100000);
  expect(
    selectRecommendations(products, [{ slug: "router-ups", reason: "Backup", quantity: 2 }], 99999),
  ).toEqual([]);
});
test("add all requires priced products with verified country availability", () => {
  const selected = selectRecommendations(products, [{ slug: "router-ups", reason: "Backup" }]);
  expect(canCartPackage(selected)).toBe(false);
  expect(canCartPackage(selected.map((p) => ({ ...p, countryVerified: true })))).toBe(true);
  expect(canCartPackage(selected.map((p) => ({ ...p, countryVerified: true, price: null })))).toBe(
    false,
  );
});
