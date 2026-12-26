import { Link } from "@tanstack/react-router";
import { DeviceTile } from "@/components/device-tile";
import { categoryBySlug, type Product } from "@/data/catalog-metadata";
import { formatNaira, isHidden, isPriceHidden, priceLabel } from "@/lib/product-pricing";
import { useOverridesVersion } from "@/lib/overrides";
import type { ProductCardData } from '@/lib/catalogue-selection';
import { productCardSummary } from '@/lib/product-card-summary';

export function ProductCard({ product }: { product: ProductCardData }) {
  useOverridesVersion();
  const category = categoryBySlug(product.category);
  if (isHidden(product)) return null;
  const label = product.labels.find((l) => !(isPriceHidden(product) && l === 'Best budget option'));
  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
    >
      <DeviceTile product={product} className="aspect-4/3 w-full rounded-none" size="lg" />
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="eyebrow text-muted-foreground">{product.brand} · {category?.name}</span>
        <h3 className="font-display text-base leading-snug font-semibold">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{productCardSummary(product)}</p>
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span className="font-display text-lg font-bold">{priceLabel(product)}</span>
          {product.discountPrice != null && !isPriceHidden(product) && (
            <span className="text-sm text-muted-foreground line-through">{formatNaira(product.price)}</span>
          )}
        </div>
        {label && (
          <span className="w-fit rounded-full bg-accent px-2 py-0.5 text-xs font-medium">{label}</span>
        )}
      </div>
    </Link>
  );
}
