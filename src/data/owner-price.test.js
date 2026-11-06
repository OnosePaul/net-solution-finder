import { expect, test } from "bun:test";
import { products } from "./catalog";

test("ZTE MU5001 5G Mobile Hotspot sells for the owner-confirmed ₦540,000", () => {
  const product = products.find((p) => p.slug === "zte-mu5001");
  expect(product?.price).toBe(540000);
  expect(product?.discountPrice).toBeUndefined();
});