type Page<T> = { data: T[] | null; error: unknown; count?: number | null };

/**
 * Reads every row of a table. The data API returns at most 1,000 rows per request,
 * so a single read silently drops the rest; this keeps asking until all rows arrived.
 * `read` must use a stable order and `.range(from, to)`.
 */
export async function readAllRows<T>(read: (from: number, to: number) => PromiseLike<Page<T>>, size = 1000): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const page = await read(rows.length, rows.length + size - 1);
    if (page.error || page.data == null) throw new Error('Rows could not be loaded');
    rows.push(...page.data);
    if (page.data.length === 0) return rows;
    if (typeof page.count === 'number' ? rows.length >= page.count : page.data.length < size) return rows;
  }
}
