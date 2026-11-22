import { expect, test } from "bun:test";
import { specsFromName } from "./products-networking";

test("extracts only explicitly listed optical specifications", () => {
  const specs = specsFromName("TP-Link SM6110-SR network transceiver module Fiber optic 10000 Mbit/s SFP+ 850 nm");
  expect(specs).toContainEqual({ label: "Transceiver format", value: "SFP+" });
  expect(specs).toContainEqual({ label: "Listed data rate", value: "10000 Mbit/s" });
  expect(specs).toContainEqual({ label: "Wavelength", value: "850 nm" });
  expect(specs.some((spec) => /fibre mode|distance/i.test(spec.label))).toBe(false);
});

test("does not invent optical details absent from a listing", () => {
  const specs = specsFromName("TP-Link basic Ethernet adapter");
  expect(specs.some((spec) => /wavelength|transceiver format|listed data rate/i.test(spec.label))).toBe(false);
});
