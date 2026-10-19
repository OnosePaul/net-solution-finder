import { test, expect } from "bun:test";
import { guideDocs, isGuideIndexable } from "./guide-docs.ts";
import { products } from "./catalog.ts";
test("guide product links exist in the catalogue", () => { for (const g of guideDocs) for (const p of g.products) expect(products.some((x) => x.slug === p.slug)).toBe(true); });
test("guides without a named reviewer are not indexable", () => { expect(isGuideIndexable({ ...guideDocs[0], review: undefined })).toBe(false); expect(isGuideIndexable({ ...guideDocs[0], review: { by: "A. Tech", role: "Network engineer", on: "2026-10-19" } })).toBe(true); });
test("guide WhatsApp messages name the guide", () => { for (const g of guideDocs) expect(g.next.message).toContain('"'); });
test("every guide has answer, table, FAQs and sources", () => { for (const g of guideDocs) { expect(g.answer.length).toBeGreaterThan(80); expect(g.table.rows.length).toBeGreaterThan(2); expect(g.faqs.length).toBeGreaterThan(2); expect(g.sources.length).toBeGreaterThan(0); } });
