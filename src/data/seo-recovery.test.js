import { expect, test } from "bun:test";
import { products, productBySlug } from "./catalog";
import { productStructuredData } from "../lib/seo-quality";

test("no product carries an invented stock count", () => {
  expect(products.filter((p) => p.stock != null).length).toBe(0);
});
test("no product schema claims BackOrder without supplier evidence", () => {
  for (const p of products) {
    const o = productStructuredData(p, p.price, p.category, `https://wifistore.ng/product/${p.slug}`).offers;
    if (o) expect(o.availability).toBeUndefined();
  }
});
test("G5 Bullet shows its hosted manufacturer photo in schema", () => {
  const p = productBySlug("ubiquiti-g5-bullet");
  expect(p.image).toContain("ubiquiti-uvc-g5-bullet.webp");
  expect(productStructuredData(p, p.price, p.category, "u").image[0]).toMatch(/^https:\/\/wifistore\.ng\/__l5e\//);
});
