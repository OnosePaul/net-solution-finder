import { productRedirectTarget } from '@/data/product-redirects';

type Row = { slug: string; redirect_to?: string | null };

/** The final page a redirected product points to, so the visitor is sent there in a single hop. */
export function resolveRedirect(slug: string, rows: readonly Row[], exists: (slug: string) => boolean): string | undefined {
  const next = (s: string) => rows.find((r) => r.slug === s)?.redirect_to || productRedirectTarget(s);
  const seen = new Set([slug]);
  let target = next(slug);
  while (target) {
    if (seen.has(target)) return undefined;
    seen.add(target);
    const further = next(target);
    if (!further) break;
    target = further;
  }
  return target && exists(target) ? target : undefined;
}
