import { Link } from '@tanstack/react-router';
import { ProductCard } from '@/components/product-card';
import { WaButton } from '@/components/wa-button';
import { DeviceTile } from '@/components/device-tile';
import { SITE_URL } from '@/components/page-bits';
import { productBySlug, type Product, formatNaira } from '@/data/catalog';
import { withPrice, type SearchPage } from '@/lib/seo-quality';

export function SearchLanding({ page, overrides = [] }: { page: SearchPage; overrides?: { slug: string; price: number | null }[] }) {
  const items = page.product_slugs.map(productBySlug).filter((p): p is Product => !!p).map(p => withPrice(p, overrides.find(o => o.slug === p.slug)?.price));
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
  return <div className="mt-8 overflow-x-auto"><table className="w-full min-w-[560px] text-sm"><thead><tr><th className="w-1/4 border-b p-3 text-left">Model</th>{items.map(p => <th key={p.slug} className="w-[37.5%] border-b p-3 text-left"><DeviceTile product={p} className="mb-3 h-36 w-full" /><Link to="/product/$slug" params={{ slug: p.slug }} className="underline">{p.name}</Link></th>)}</tr></thead><tbody>
    {(['Price','Exact model','Best for','Limitations','Power input','Additional equipment','Warranty'] as const).map(label => <tr key={label} className="border-b align-top"><th className="p-3 text-left font-medium text-muted-foreground">{label}</th>{items.map(p => <td key={p.slug} className="p-3">{label === 'Price' ? p.quoteOnly || p.price <= 0 ? 'Request quotation' : formatNaira(p.discountPrice ?? p.price) : label === 'Exact model' ? `${p.brand} ${p.model}` : label === 'Best for' ? p.bestFor.join('; ') : label === 'Limitations' ? p.beforeYouBuy.join(' ') : label === 'Power input' ? p.voltage : label === 'Additional equipment' ? p.requiredAccessories.map(s => productBySlug(s)?.name ?? s).join(', ') || 'Confirm included accessories before payment' : p.warranty}</td>)}</tr>)}
  </tbody></table></div>;
}