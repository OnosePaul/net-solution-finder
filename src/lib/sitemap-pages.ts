/** Read the entire public result set, or fail rather than publish partial XML. */
export async function readSitemapPages<T>(
  read: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
): Promise<T[]> {
  const rows: T[] = [];
  const size = 1000;
  for (let from = 0; ; from += size) {
    const result = await read(from, from + size - 1);
    if (result.error || result.data == null) throw new Error('Sitemap source unavailable');
    rows.push(...result.data);
    if (result.data.length < size) return rows;
  }
}