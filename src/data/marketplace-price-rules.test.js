import { describe, expect, test } from "bun:test";
import { marketplaceSellingPrice, applyMarketplacePrice } from "./marketplace-price-rules";

describe("owner-approved overseas item pricing", () => {
  test("converts at 1600 naira per dollar", () => {
    expect(marketplaceSellingPrice(100)).toBe(192000);
  });
  test("adds 20 percent markup, not a 20 percent margin", () => {
    expect(marketplaceSellingPrice(1000)).toBe(1920000);
  });
  test("rounds to the nearest 1000 naira", () => {
    expect(marketplaceSellingPrice(99.99)).toBe(192000);
    expect(marketplaceSellingPrice(101.25)).toBe(194000);
  });
  test("does not add shipping or import charges", () => {
    expect(marketplaceSellingPrice(250)).toBe(480000);
  });
  test("rejects missing or invalid prices", () => {
    for (const value of [0, -10, NaN, Infinity]) {
      expect(() => marketplaceSellingPrice(value)).toThrow();
    }
  });
  test("does not replace a previously priced product", () => {
    const product = { price: 150000, slug: "already-priced" };
    expect(applyMarketplacePrice(product, 200)).toBe(product);
  });
  test("keeps unresolved products unpriced", () => {
    const product = { price: 0, quoteOnly: true, slug: "unverified" };
    expect(applyMarketplacePrice(product, undefined)).toBe(product);
  });
  test("replaces a hidden legacy quotation price when exact-model evidence exists", () => {
    const product = { price: 1159000, quoteOnly: true, brand: "Cisco", model: "PVDM4-128=", faqs: [], beforeYouBuy: [] };
    expect(applyMarketplacePrice(product, 499).price).toBe(958000);
  });
  test("shows verified prices even when they exceed five million", () => {
    const product = { price: 0, quoteOnly: true, discountPrice: 1, brand: "Test", model: "Exact", faqs: [], beforeYouBuy: [] };
    const result = applyMarketplacePrice(product, 3000);
    expect(result.price).toBe(5760000);
    expect(result.quoteOnly).toBeUndefined();
    expect(result.discountPrice).toBeUndefined();
  });
});