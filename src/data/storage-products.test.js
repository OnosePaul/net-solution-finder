import { describe, expect, test } from "bun:test";
import { products } from "./catalog";
import { brands, productsForBrand } from "./brands";

const T5 = "samsung-t5-2tb-portable-ssd";
const HDD = "seagate-ironwolf-8tb-nas-hard-drive";
const NAS = "synology-4-bay-diskstation-ds923-diskless";

const bySlug = (slug) => products.find((x) => x.slug === slug);

describe("storage listings added on request", () => {
  test("Samsung T5 2TB portable SSD is listed at the price given", () => {
    const p = bySlug(T5);
    expect(p).toBeDefined();
    expect(p.price).toBe(250000);
    expect(p.quoteOnly).toBeFalsy();
    expect(p.name).toContain("2TB");
  });

  test("the portable drive is not described with NAS diskless advice", () => {
    const p = bySlug(T5);
    expect(p.beforeYouBuy.some((b) => /diskless/i.test(b))).toBe(false);
    expect(p.beforeYouBuy.some((b) => /backup/i.test(b))).toBe(true);
    expect(p.faqs.length).toBe(4);
  });

  test("the IronWolf bare drive is not described as a diskless unit either", () => {
    const p = bySlug(HDD);
    expect(p.price).toBe(600000);
    expect(p.beforeYouBuy.some((b) => /diskless/i.test(b))).toBe(false);
    expect(p.beforeYouBuy.some((b) => /enclosure/i.test(b))).toBe(true);
  });

  test("the Synology DS923+ carries the price given", () => {
    expect(bySlug(NAS).price).toBe(1300000);
  });

  test("the Samsung brand page covers the portable drive as well as cameras", () => {
    const b = brands.find((x) => x.slug === "samsung-security");
    expect(b).toBeDefined();
    expect(/portable/i.test(b.intro)).toBe(true);
    expect(productsForBrand(b).some((p) => p.slug === T5)).toBe(true);
  });

  test("every security brand tuple survived the Samsung change", () => {
    for (const name of ["Belkin", "Canon", "Swann", "Zebra", "SecuGen", "Defender", "Rear View Safety"]) {
      expect(brands.some((x) => x.name === name)).toBe(true);
    }
  });
});
