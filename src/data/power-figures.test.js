import { test, expect } from "bun:test";
import { guideDocs } from "./guide-docs";

const text = (slug) => JSON.stringify(guideDocs.find((g) => g.slug === slug));

test("Starlink guide uses Starlink's published average draw per kit", () => {
  const t = text("best-inverter-for-starlink");
  expect(t).toContain("75–100 W");
  expect(t).toContain("25–40 W");
  expect(t).not.toContain("50–75 W");
});

test("CCTV backup guide uses Ubiquiti's 4 W maximum for the G5 Bullet", () => {
  expect(text("solar-backup-for-cctv")).toContain("4 W maximum");
});
