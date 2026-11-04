import { expect, test } from "bun:test";
import { products } from "./catalog";
// Slugs taken from Google Search Console's 4 Nov 2026 "Discovered – currently
// not indexed" coverage drilldown for wifistore.ng.
const drilldownSlugs = [
  "tp-link-archer-ax55",
  "tenda-ac21",
  "tenda-tx2-pro",
  "mikrotik-hap-lite",
  "nodewave-poe-switch-8",
  "tp-link-sg108pe",
  "tenda-teg1105p",
  "zte-mc888-5g-router",
  "mercusys-me30",
  "alcatel-4035",
];

test("no two products share identical benefit copy", () => {
  const seen = new Set();
  for (const p of products) {
    const b = (p.benefit ?? "").trim();
    if (!b) continue;
    expect(seen.has(b), `duplicate benefit on ${p.slug}`).toBe(false);
    seen.add(b);
  }
});

test("no two products share an identical meta description (benefit + whoFor)", () => {
  const seen = new Set();
  for (const p of products) {
    const m = `${(p.benefit ?? "").trim()} ${(p.whoFor ?? "").trim()}`.trim();
    if (!m) continue;
    expect(seen.has(m), `duplicate meta text on ${p.slug}`).toBe(false);
    seen.add(m);
  }
});

test("every product has an overview", () => {
  for (const p of products) expect((p.overview ?? "").trim().length, p.slug).toBeGreaterThan(0);
});

test("drilldown pages carry model-specific copy", () => {
  for (const slug of drilldownSlugs) {
    const p = products.find((x) => x.slug === slug);
    expect(p, slug).toBeDefined();
    expect((p.benefit || "").length, slug).toBeGreaterThan(60);
    expect((p.whoFor ?? "").length, slug).toBeGreaterThan(0);
    expect((p.overview || "").length, slug).toBeGreaterThan(60);
  }
});

test("generated copy states no prices, stock counts or exaggerated claims", () => {
  const banned = /covers the whole house|unlimited users|₦\d|in stock|backorder/i;
  for (const p of products) {
    expect(banned.test(p.benefit ?? ""), `benefit of ${p.slug}`).toBe(false);
    expect(banned.test(p.overview ?? ""), `overview of ${p.slug}`).toBe(false);
    expect(banned.test(p.whoFor ?? ""), `whoFor of ${p.slug}`).toBe(false);
  }
});
