import { Link } from '@tanstack/react-router';
import { DeviceTile } from './device-tile';
import { formatNaira } from '@/lib/product-pricing';
import type { Product } from '@/data/catalog-metadata';

export function ComparisonTable({ items, accessoryName = (slug: string) => slug }: { items: Product[]; accessoryName?: (slug: string) => string }) {
  return <div tabIndex={0} role="region" aria-label="Product comparison" className="mt-8 overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring"><table className="w-full min-w-[560px] text-sm"><thead><tr><th className="w-1/4 border-b p-3 text-left">Model</th>{items.map(p => <th key={p.slug} className="w-[37.5%] border-b p-3 text-left"><DeviceTile product={p} className="mb-3 h-36 w-full" /><Link to="/product/$slug" params={{ slug: p.slug }} className="underline">{p.name}</Link></th>)}</tr></thead><tbody>
    {(['Price','Exact model','Best for','Limitations','Power input','Additional equipment','Warranty'] as const).map(label => <tr key={label} className="border-b align-top"><th className="p-3 text-left font-medium text-muted-foreground">{label}</th>{items.map(p => <td key={p.slug} className="p-3">{label === 'Price' ? p.priceHidden ? 'Request price' : p.quoteOnly || p.price <= 0 ? 'Request quotation' : formatNaira(p.discountPrice ?? p.price) : label === 'Exact model' ? `${p.brand} ${p.model}` : label === 'Best for' ? p.bestFor.join('; ') : label === 'Limitations' ? p.beforeYouBuy.join(' ') : label === 'Power input' ? p.voltage : label === 'Additional equipment' ? p.requiredAccessories.map(accessoryName).join(', ') || 'Confirm included accessories before payment' : p.warranty}</td>)}</tr>)}
  </tbody></table></div>;
}