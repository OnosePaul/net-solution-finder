import { Link } from '@tanstack/react-router';
import { ProductCard } from '@/components/product-card';
import { WaButton } from '@/components/wa-button';
import { ComparisonTable as BaseComparisonTable } from '@/components/comparison-table';
import { SITE_URL } from '@/components/page-bits';
import type { Product } from '@/data/catalog-metadata';
import type { SearchPage } from '@/lib/seo-quality';

export function SearchLanding({ page, items }: { page: SearchPage; items: Product[] }) {
  return <div className="container-page py-10">
    <h1 className="font-display text-3xl font-bold">{page.title}</h1>
    <section className="mt-6 max-w-3xl"><h2 className="font-display text-xl font-semibold">{page.primary_question}</h2><p className="mt-3 leading-relaxed">{page.short_answer}</p><p className="mt-3 text-sm text-muted-foreground">{page.conditions}</p></section>
    {page.kind === 'comparison' ? <ComparisonTable items={items} /> : <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(p => <ProductCard key={p.slug} product={p} />)}</div>}
    <p className="mt-6 text-sm text-muted-foreground">Source: <a href={page.source_url} target="_blank" rel="noreferrer" className="underline">Supporting evidence</a> · Reviewed by {page.reviewer} · Verified {page.verified_on}</p>
    <WaButton className="mt-5" place={page.kind} message={`Hello WiFi Store, I need advice about ${page.title}. ${SITE_URL}/${page.kind === 'comparison' ? 'compare' : 'collections'}/${page.slug}`}>Ask a specialist</WaButton>
    <Link to="/guides" className="ml-4 text-sm underline">Buying guides</Link>
  </div>;
}

export function ComparisonTable({ items }: { items: Product[] }) {
  return <BaseComparisonTable items={items} />;
}
