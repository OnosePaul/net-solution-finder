import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { sellerRows } from "./seller-catalogue";

describe("seller list import", () => {
  test("adds 59 new products with unique slugs and models", () => {
    expect(sellerRows).toHaveLength(59);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const [, slug] of sellerRows) expect(products.some((p) => p.slug === slug)).toBe(true);
  });
  test("rounds prices to the nearest 1000", () => {
    for (const r of sellerRows) expect(r[5] % 1000).toBe(0);
    expect(sellerRows.find((r) => r[3] === "S-35LC20D")?.[5]).toBe(74000);
  });
});
