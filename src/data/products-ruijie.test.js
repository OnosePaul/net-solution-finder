import { describe, expect, test } from "bun:test";
import { products, categoryBySlug } from "./catalog";
import { ruijieProducts } from "./products-ruijie";
import { ruijieManufacturerSources } from "./ruijie-sources";
import { productStructuredData } from "../lib/seo-quality";
import { brandBySlug, productsForBrand } from "./brands";

const get = model => ruijieProducts.find(p => p.model === model);
describe("Ruijie exact-model additions", () => {
  test("50 additions are distinct; two existing AP listings remain unchanged", () => {
    expect(ruijieProducts).toHaveLength(50);
    expect(new Set(products.map(p => p.slug)).size).toBe(products.length);
    expect(get("RG-RAP2260(G)")).toBeUndefined();
    expect(get("RG-RAP6262")).toBeUndefined();
    expect(get("10G-SR")).toBeUndefined();
    for (const p of ruijieProducts) {
      expect(products.filter(x => x.brand === p.brand && x.model.toLowerCase() === p.model.toLowerCase())).toHaveLength(1);
      expect(categoryBySlug(p.category)).toBeDefined();
      expect(ruijieManufacturerSources.find(s => s.model === p.model)?.url).toMatch(/^https:\/\/(www\.ruijienetworks\.com|www\.ruijie\.com|reyee\.ruijie\.com)\//);
    }
  });
  test("unknown prices and availability never create zero-price offers", () => {
    for (const p of ruijieProducts) {
      expect(p.price).toBe(0);
      expect(p.quoteOnly).toBe(true);
      expect(p.stock).toBeUndefined();
      expect(p.countries).toEqual([]);
      expect(productStructuredData(p, 0, p.category, `https://wifistore.ng/product/${p.slug}`).offers).toBeUndefined();
    }
  });
  test("power supplies, injectors, antennas and LTE router use the right categories", () => {
    expect(get("RG-EW300T").category).toBe("4g-routers");
    expect(get("RG-POE-AT30").category).toBe("network-accessories");
    expect(get("RG-POE-AF15").specs.find(s => s.label === "Output voltage").value).toBe("52 V");
    expect(get("RG-POE-AT30").specs.find(s => s.label === "PoE type").value).toBe("Passive PoE");
    expect(get("RG-ANT20S-90").category).toBe("network-antennas");
    expect(get("RG-NIS-PA120-54").category).toBe("power-supplies");
    expect(get("RG-PA600I-P-F").category).toBe("power-supplies");
    expect(get("RG-RAP2266").category).toBe("access-points");
  });
  test("revision and power-budget variants stay separate", () => {
    expect(get("RG-ES220GS-P")).toBeDefined();
    expect(get("RG-ES220GS-P-V2")).toBeDefined();
    expect(get("RG-ES211GS-LP").specs.find(s => s.label === "PoE budget").value).toBe("70 W");
    expect(get("RG-ES211GS-P").specs.find(s => s.label === "PoE budget").value).toBe("120 W");
    expect(get("RG-NBS3200-24SFP/8GT4XS").category).toBe("managed-switches");
  });
  test("new products are included on the existing Ruijie brand page", () => {
    const brand = brandBySlug("ruijie");
    expect(brand).toBeDefined();
    for (const p of ruijieProducts) expect(productsForBrand(brand).some(x => x.slug === p.slug)).toBe(true);
  });
});