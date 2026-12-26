import { expect, test } from "bun:test";
import { productBySlug } from "./catalog";
import { productRedirects, productRedirectTarget, mergedIntoProduct } from "./product-redirects";

test("every merged product address redirects to a page that exists", () => {
  for (const [from, to] of productRedirects) {
    expect(productBySlug(from), `${from} still has its own page`).toBeUndefined();
    expect(productBySlug(to), `${to} is missing`).toBeDefined();
    expect(productRedirects.has(to), `${from} redirects to another redirect`).toBe(false);
  }
});

test("invented addresses redirect to the real brand and model address", () => {
  expect(productRedirectTarget("hexanet-4g-router-a12")).toBe("tp-link-archer-mr600");
  expect(productRedirectTarget("roam-extender-ac1200")).toBe("tp-link-re315");
  expect(productRedirectTarget("clearsight-wifi-bullet-3mp")).toBe("ezviz-c3tn");
  expect(productRedirectTarget("powerpod-station-500")).toBe("ecoflow-river-2-pro");
  expect(productRedirectTarget("sunvolt-hybrid-inverter-3-5kva")).toBe("felicity-ivem3524");
  expect(mergedIntoProduct("tp-link-deco-x20-3-pack")).toEqual(["nodewave-mesh-3pack"]);
});

test("renaming keeps every price", () => {
  const prices = { "tp-link-archer-mr600": 162000, "tp-link-re315": 65000, "ezviz-c3tn": 60000, "ecoflow-river-2-pro": 738000, "felicity-ivem3524": 378000, "tp-link-deco-x20-3-pack": 290000, "tp-link-deco-x20": 51000 };
  for (const [slug, price] of Object.entries(prices)) expect(productBySlug(slug)?.price).toBe(price);
});

test("a product that already has another page is neither renamed nor merged", () => {
  for (const slug of ["nodewave-wifi6-router-f6", "tp-link-archer-ax23", "nodewave-dual-wan-router-b2", "tp-link-er-605-omada-gigabit-vpn-router", "roam-usb-modem-u4", "huawei-e3372h"]) {
    expect(productRedirectTarget(slug)).toBeUndefined();
    expect(productBySlug(slug)).toBeDefined();
  }
});

test("different variants are not redirected", () => {
  for (const slug of ["tenda-rx9-ax3000-dual-band-gigabit-wi-fi-6-router", "tp-link-5-port-10-100mbps-desktop-switch", "tp-link-deco-x20-3-pack", "tp-link-deco-x20"]) {
    expect(productRedirectTarget(slug)).toBeUndefined();
    expect(productBySlug(slug)).toBeDefined();
  }
});
