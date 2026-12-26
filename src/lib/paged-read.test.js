import { describe, expect, test } from 'bun:test';
import { readAllRows } from './paged-read.ts';

const table = (n) => Array.from({ length: n }, (_, i) => ({ slug: `p-${i}` }));
const reader = (all, cap, withCount = true) => (from, to) => Promise.resolve({ data: all.slice(from, Math.min(to + 1, from + cap)), error: null, ...(withCount ? { count: all.length } : {}) });

describe('reading saved product changes', () => {
  test('returns all 1,009 rows when each request is capped at 1,000', async () => {
    const rows = await readAllRows(reader(table(1009), 1000));
    expect(rows.length).toBe(1009);
    expect(rows.at(-1).slug).toBe('p-1008');
  });
  test('still returns every row when the cap is lower than the page size', async () => {
    expect((await readAllRows(reader(table(2500), 400))).length).toBe(2500);
  });
  test('works without a total count', async () => {
    expect((await readAllRows(reader(table(2001), 1000, false))).length).toBe(2001);
  });
  test('fails instead of returning a partial list', async () => {
    let calls = 0;
    const read = (from, to) => ++calls === 2 ? Promise.resolve({ data: null, error: new Error('x') }) : reader(table(1500), 1000)(from, to);
    await expect(readAllRows(read)).rejects.toThrow();
  });
});
