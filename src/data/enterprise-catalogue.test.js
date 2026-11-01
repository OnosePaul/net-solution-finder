import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { enterpriseRows } from "./enterprise-catalogue";

describe("enterprise list import", () => {
  test("adds 64 new products with unique slugs", () => {
    expect(enterpriseRows).toHaveLength(64);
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

import { effectivePrice } from "./catalog";
import { enterpriseUpdates } from "./enterprise-updates";
describe("existing listings repriced to the sheet markup", () => {
  test("prices and quote rule apply", () => {
    const get = (s) => products.find((p) => p.slug === s);
    expect(effectivePrice(get("cisco-cp-7821"))).toBe(150000);
    expect(effectivePrice(get("cisco-mr76"))).toBe(2160000);
    expect(get("cisco-catalyst-9300-48-port-poe-modular-uplinks-network-essentials-c9300-48p-e").quoteOnly).toBeUndefined();
    expect(products.filter((p) => p.price > 5_000_000 && p.quoteOnly)).toHaveLength(0);
    for (const s of Object.keys(enterpriseUpdates)) expect(get(s).overview).toBe(enterpriseUpdates[s].overview);
  });
});
