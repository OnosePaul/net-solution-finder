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

const sailor = products.find((p) => p.slug === "cobham-sailor-7222-vhf-dsc-class-a-marine-radio");
describe("SAILOR 7222 package contents", () => {
  test("lists the four supplied components and not the generic line", () => {
    expect(sailor?.inBox).toEqual([
      "SAILOR 7224 VHF control unit",
      "SAILOR 6201 handset with cradle",
      "SAILOR 7226 VHF transceiver unit",
      "Transceiver power cable (2.5 m)",
    ]);
    expect(sailor?.inBox.some((i) => /accessories supplied/i.test(i))).toBe(false);
  });
  test("answers what is in the package", () => {
    const faq = sailor?.faqs.find((f) => /included in the .* package/i.test(f.q));
    expect(faq?.a).toContain("SAILOR 7224 VHF control unit");
    expect(faq?.a).toContain("Transceiver power cable (2.5 m)");
  });
});
