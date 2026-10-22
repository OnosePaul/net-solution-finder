import { test, expect } from "bun:test";
import { products } from "./catalog";
import { cctvSecurityRows, cctvNetworkRows, cctvPowerRows } from "./cctv-catalogue";

const rows = [...cctvSecurityRows, ...cctvNetworkRows, ...cctvPowerRows];

test("October CCTV list adds 111 products with unique slugs and rounded prices", () => {
  expect(rows.length).toBe(111);
  const slugs = products.map((p) => p.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const r of rows) { expect(slugs).toContain(r[1]); expect(r[5] % 1000).toBe(0); }
});

test("listings already in the store were not re-added", () => {
  for (const m of ["DS-7616NXI-K2/16P", "DS-7764NI-M4", "EAP110", "AP362"]) expect(rows.some((r) => r[3] === m)).toBe(false);
});
