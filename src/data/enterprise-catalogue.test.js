import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { enterpriseRows } from "./enterprise-catalogue";

describe("enterprise list import", () => {
  test("adds 62 new products with unique slugs", () => {
    expect(enterpriseRows).toHaveLength(62);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    for (const [, slug] of enterpriseRows) expect(products.some((p) => p.slug === slug)).toBe(true);
  });
  test("prices carry the 20% markup rounded to 1000, quote above 5m", () => {
    const by = (m) => enterpriseRows.find((r) => r[3] === m);
    expect(by("R510")[5]).toBe(444000);
    expect(by("USB-RS485")[5]).toBe(12000);
    for (const r of enterpriseRows) {
      expect(r[5] % 1000).toBe(0);
      expect(r[6]).toBe(r[5] > 5000000 ? 1 : 0);
    }
  });
  test("no vendor names in copy", () => {
    for (const r of enterpriseRows) expect(JSON.stringify(r)).not.toMatch(/jiji|multihop/i);
  });
});
