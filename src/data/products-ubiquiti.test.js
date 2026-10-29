import { describe, expect, test } from "bun:test";
import { products, categoryBySlug } from "./catalog";
import { ubiquitiProducts } from "./products-ubiquiti";
import { productStructuredData } from "../lib/seo-quality";

const get = model => ubiquitiProducts.find(p => p.model === model);
describe("Ubiquiti request import", () => {
  test("77 additions have unique slugs and do not repeat exact models", () => {
    expect(ubiquitiProducts).toHaveLength(77);
    expect(new Set(products.map(p => p.slug)).size).toBe(products.length);
    for (const p of ubiquitiProducts) {
      expect(products.filter(x => x.brand === "Ubiquiti" && x.model.toLowerCase() === p.model.toLowerCase())).toHaveLength(1);
      expect(categoryBySlug(p.category)).toBeDefined();
    }
  });
  test("unsupplied prices and availability stay unverified with no zero offers", () => {
    for (const p of ubiquitiProducts) {
      expect(p.price).toBe(0);
      expect(p.quoteOnly).toBe(true);
      expect(p.stock).toBeUndefined();
      expect(p.countries).toEqual([]);
      expect(productStructuredData(p, 0, p.category, `https://wifistore.ng/product/${p.slug}`).offers).toBeUndefined();
      expect(p.image).toStartWith("/__l5e/assets-v1/");
    }
  });
  test("accessories are not incorrectly classified as cameras, APs or UPS", () => {
    expect(get("UACC-G6-Dome-FM-W").category).toBe("camera-mounts");
    expect(get("UACC-G6-PTZ-ICM-W").category).toBe("camera-mounts");
    expect(get("UP-AI-PORT").category).toBe("security-accessories");
    expect(get("UMA-D").category).toBe("network-antennas");
    expect(get("USP-Cable").category).toBe("network-accessories");
    expect(get("AI-KEY").category).toBe("security-accessories");
    expect(get("UACC-ENVR-Bezel").category).toBe("security-accessories");
  });
  test("cellular modems are separate from outdoor wireless bridges", () => {
    expect(get("U5G-Max").category).toBe("5g-routers");
    expect(get("U5G-Max-Outdoor").category).toBe("5g-routers");
    expect(get("UMR-Ultra").category).toBe("4g-routers");
  });
  test("package and non-PoE variants stay distinct", () => {
    expect(get("USW-FLEX-3").specs.find(s => s.label === "Package").value).toBe("3 × USW-Flex switches");
    expect(get("POE-24-12W-G").specs.find(s => s.label === "Package").value).toBe("Single adapter");
    expect(get("USW-Pro-HD-24").category).toBe("managed-switches");
    expect(get("USW-Pro-Max-16").category).toBe("managed-switches");
  });
});