import { expect, test } from "bun:test";
import { networkingImportProducts } from "./products-networking-import";

test("SM6110-SR uses verified manufacturer details without changing commerce identifiers", () => {
  const product = networkingImportProducts.find((p) => p.slug === "tp-link-sm6110-sr");
  expect(product).toBeDefined();
  if (!product) throw new Error("Missing product: tp-link-sm6110-sr");
  expect(product.price).toBe(116000);
  expect(product.sku).toBe("WS-NET-TP-LINK-SM6110-SR");
  expect(product.specs).toContainEqual({ label: "Form factor", value: "SFP28 (10G/25G)" });
  expect(product.specs).toContainEqual({ label: "Wavelength", value: "850 nm" });
  expect(product.specs).toContainEqual({ label: "Data rates", value: "10.31 Gbps / 25.78 Gbps" });
  expect(product.overview).toContain("multimode");
});
