import { describe, expect, test } from "bun:test";
import { budgetCandidates, selectionTotal, canIncrease } from "./budget-shopper";

const item = { slug: "router", price: 50000, category: "mifi", countries: ["NG"] };
describe("budget shopper", () => {
  test("never recommends products above the selected budget", () => {
    expect(budgetCandidates([item, { ...item, slug: "expensive", price: 100001 }], 100000, "NG", ["mifi"]).map(p => p.slug)).toEqual(["router"]);
  });
  test("excludes unpriced, quote-only, hidden and unverified-country items", () => {
    const invalid = [{ ...item, price: 0 }, { ...item, quoteOnly: true }, { ...item, hidden: true }, { ...item, countries: [] }];
    expect(budgetCandidates(invalid, 100000, "NG", ["mifi"])).toEqual([]);
  });
  test("filters products to the requested use", () => {
    expect(budgetCandidates([item], 100000, "NG", ["router-ups"])).toEqual([]);
  });
  test("counts quantities and allows the exact budget but not an extra item", () => {
    const total = selectionTotal([item], { router: 2 });
    expect(total).toBe(100000);
    expect(canIncrease(50000, 50000, 100000)).toBe(true);
    expect(canIncrease(total, 50000, 100000)).toBe(false);
  });
  test("rejects invalid budgets", () => {
    expect(budgetCandidates([item], NaN, "NG", ["mifi"])).toEqual([]);
    expect(canIncrease(0, 50000, -1)).toBe(false);
  });
});