import { expect, test } from 'bun:test';
import { readSitemapPages } from './sitemap-pages';

test('sitemap reads all 1001 public rows rather than silently truncating at 1000', async () => {
  const source = Array.from({ length: 1001 }, (_, id) => ({ id }));
  const ranges = [];
  const rows = await readSitemapPages(async (from, to) => {
    ranges.push([from, to]);
    return { data: source.slice(from, to + 1), error: null };
  });
  expect(rows.length).toBe(1001);
  expect(rows[1000].id).toBe(1000);
  expect(ranges).toEqual([[0, 999], [1000, 1999]]);
});

test('sitemap rejects a later query failure instead of returning a partial result', async () => {
  await expect(readSitemapPages(async (from) => from === 0
    ? { data: Array.from({ length: 1000 }, (_, id) => ({ id })), error: null }
    : { data: null, error: { message: 'unavailable' } })).rejects.toThrow('Sitemap source unavailable');
});

test('sitemap terminates a full page with an empty following page', async () => {
  const rows = await readSitemapPages(async (from) => ({ data: from === 0 ? Array.from({ length: 1000 }, (_, id) => ({ id })) : [], error: null }));
  expect(rows.length).toBe(1000);
});