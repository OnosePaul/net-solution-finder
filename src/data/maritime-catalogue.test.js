import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { maritimeNetworkRows, maritimeRadioRows } from "./maritime-catalogue";

const rows = [...maritimeNetworkRows, ...maritimeRadioRows];
describe("maritime list import", () => {
  test("adds 20 new products with unique slugs", () => {
    expect(rows).toHaveLength(20);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const r of rows) expect(products.some((p) => p.slug === r[1])).toBe(true);
  });
  test("overseas and unpriced items are quote-only; naira prices round to 1000", () => {
    for (const r of rows) r[6] ? expect(r[5]).toBe(0) : expect(r[5] % 1000).toBe(0);
    expect(rows.find((r) => r[3] === "IC-M87")?.[6]).toBe(1);
    expect(rows.find((r) => r[3] === "Balance 310X")?.[5]).toBe(4350000);
  });
});
