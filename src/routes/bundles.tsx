import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Crumbs, pageHead } from "@/components/page-bits";
import { WaButton } from "@/components/wa-button";
import { bundles } from "@/data/bundles";
import { productBySlug, effectivePrice, formatNaira, type Product } from "@/data/catalog";
import { priceLabel } from "@/lib/product-pricing";
import { useCart } from "@/lib/cart";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/bundles")({
  head: () => pageHead("Solution bundles — backup internet, mesh WiFi, office, solar CCTV | WiFi Store", "Ready-made, compatible bundles for common problems, with individual prices, bundle price and savings.", "/bundles"),
  component: Page,
});

function Page() {
  const cart = useCart();
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Bundles" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Solution bundles</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Compatible sets built around a problem. Bundle discounts are sample figures.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {bundles.map((b) => {
          const items = b.items.map(productBySlug).filter(Boolean) as Product[];
          const total = items.reduce((s, p) => s + effectivePrice(p), 0);
          const price = Math.round((total * 0.93) / 500) * 500;
          return (
            <article key={b.slug} className="flex flex-col rounded-xl border bg-card p-6">
              <h2 className="font-display text-xl font-bold">{b.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{b.solves}</p>
              <ul className="mt-4 space-y-1.5 text-sm">{items.map((p) => <li key={p.slug} className="flex justify-between gap-3"><span>{p.name}</span><span>{priceLabel(p)}</span></li>)}</ul>
              {b.optional.length > 0 && <p className="mt-2 text-xs text-muted-foreground">Optional: {b.optional.map((s) => productBySlug(s)?.name).join(", ")}</p>}
              <div className="mt-4 border-t pt-3 text-sm">
                <div className="flex justify-between"><span>Individually</span><span className="line-through">{formatNaira(total)}</span></div>
                <div className="flex justify-between font-display text-lg font-bold"><span>Bundle price</span><span>{formatNaira(price)}</span></div>
                <div className="flex justify-between text-success"><span>You save</span><span>{formatNaira(total - price)}</span></div>
                <p className="mt-2">Installation: {b.installFee ? `from ${formatNaira(b.installFee)} (sample)` : "not needed / quoted on request"}</p>
                <p className="mt-1 text-muted-foreground">Compatibility: {b.compat}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={() => { items.forEach((p) => cart.add(p.slug)); trackEvent("bundle_added", { bundle: b.slug }); }}>Add items to cart</Button>
                <WaButton size="default" place={`bundle-${b.slug}`} message={`Hello WiFi Store, I'd like the ${b.name} bundle (${formatNaira(price)}).`}>Order bundle on WhatsApp</WaButton>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Cart shows individual prices; the bundle discount is applied when we confirm your order on WhatsApp.</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
