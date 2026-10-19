import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { solarRows } from "./solar-catalogue";

describe("solar list import", () => {
  test("adds 324 new solar products with unique slugs", () => {
    expect(solarRows).toHaveLength(324);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const [, slug] of solarRows) expect(products.some((p) => p.slug === slug)).toBe(true);
  });
  test("prices round to the nearest 1000 and skip itel", () => {
    for (const r of solarRows) expect(r[5] % 1000).toBe(0);
    expect(solarRows.some((r) => /itel/i.test(r[0]))).toBe(false);
  });
  test("solar pages carry the site-survey runtime warning", () => {
    const p = products.find((x) => x.slug === solarRows.find((r) => r[4] === "lithium-batteries")[1]);
    expect(p.beforeYouBuy.join(" ")).toContain("site survey");
  });
});
