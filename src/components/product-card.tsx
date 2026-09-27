import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { DeviceTile } from "@/components/device-tile";
import { categoryBySlug, effectivePrice, formatNaira, type Product } from "@/data/catalog";

export function ProductCard({ product }: { product: Product }) {
  const category = categoryBySlug(product.category);
  const discounted = product.discountPrice != null;

  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-shadow hover:shadow-lift"
    >
      <DeviceTile product={product} className="aspect-4/3 w-full rounded-none" size="lg" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="eyebrow text-muted-foreground">{category?.name}</span>
        <h3 className="font-display text-base leading-snug font-semibold">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.benefit}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <span className="font-display text-lg font-semibold">
            {formatNaira(effectivePrice(product))}
          </span>
          {discounted && (
            <span className="text-sm text-muted-foreground line-through">
              {formatNaira(product.price)}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {product.recommendedUsers !== "n/a" && (
            <Badge variant="secondary" className="font-normal">
              {product.recommendedUsers}
            </Badge>
          )}
          {product.installationAvailable && (
            <Badge variant="outline" className="font-normal">
              Installation available
            </Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
