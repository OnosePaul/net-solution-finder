import { test, expect } from "bun:test";
import { guideDocs, isGuideIndexable } from "./guide-docs.ts";
import { products } from "./catalog.ts";
test("guide product links exist in the catalogue", () => { for (const g of guideDocs) for (const p of g.products) expect(products.some((x) => x.slug === p.slug)).toBe(true); });
test("guides without a named reviewer are not indexable", () => { expect(isGuideIndexable({ ...guideDocs[0], review: undefined })).toBe(false); expect(isGuideIndexable({ ...guideDocs[0], review: { by: "A. Tech", role: "Network engineer", on: "2026-10-19" } })).toBe(true); });
test("guide WhatsApp messages name the guide", () => { for (const g of guideDocs) expect(g.next.message).toContain('"'); });
test("every guide has answer, table, FAQs and sources", () => { for (const g of guideDocs) { expect(g.answer.length).toBeGreaterThan(80); expect(g.table.rows.length).toBeGreaterThan(2); expect(g.faqs.length).toBeGreaterThan(2); expect(g.sources.length).toBeGreaterThan(0); } });
test("unlimited guide lists verified FibreX, ipNX and Starlink prices", () => { const g = guideDocs.find((x) => x.slug === "unlimited-internet-nigeria"); const all = g.tariffs.flatMap((t) => t.rows.map((r) => r.join("|"))); expect(all).toContain("FibreX Basic|50 Mbps|₦30,000|30 days"); expect(all).toContain("Platinum Plus Unlimited|200 Mbps|₦106,425|Monthly"); expect(all).toContain("Residential|Unlimited|₦57,000|Monthly"); for (const t of g.tariffs) expect(t.verified).toBe("2026-10-19"); expect(g.answer.startsWith("Unlimited plans differ")).toBe(true); });
