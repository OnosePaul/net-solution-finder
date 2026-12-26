import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeviceTile } from "@/components/device-tile";
import { effectivePrice, formatNaira, isPriceHidden } from "@/lib/product-pricing";
import { INSTALLATION_FEE, useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: 'Your cart | WiFi Store' }, { name: 'description', content: 'Review products and installation before checkout.' }, { property: 'og:title', content: 'Your cart | WiFi Store' }, { property: 'og:description', content: 'Review products and installation before checkout.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: CartPage,
});

function CartPage() {
  const cart = useCart();
  if (cart.resolving || cart.resolutionError) return <div role={cart.resolutionError ? 'alert' : 'status'} className="container-page py-10">{cart.resolutionError ? 'Cart prices could not be loaded. Please refresh before ordering.' : 'Loading your cart…'}</div>;

  if (cart.lines.length === 0) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Browse devices and add what you need.</p>
        <Button asChild className="mt-6">
          <Link to="/shop">Shop devices</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-3xl font-bold">Your cart</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="space-y-4">
          {cart.lines.map((line) => {
            const product = cart.products.find(p => p.slug === line.slug);
            if (!product) return null;
            return (
              <li key={line.slug} className="flex gap-4 rounded-2xl border bg-card p-4 shadow-card">
                <DeviceTile product={product} className="size-20 shrink-0" size="sm" />
                <div className="min-w-0 flex-1">
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    className="font-display font-semibold hover:text-primary"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {isPriceHidden(product) ? "Price on request — remove this item to check out, then ask us for its price on WhatsApp." : `${formatNaira(effectivePrice(product))} each`}
                  </p>
                  {product.installation !== "not needed" && (
                    <label className="mt-2 flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={Boolean(line.installation)}
                        onChange={() => cart.toggleInstallation(line.slug)}
                        className="size-4"
                      />
                      Add installation ({formatNaira(INSTALLATION_FEE)})
                    </label>
                  )}
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex items-center rounded-lg border">
                      <Button variant="ghost" size="icon" onClick={() => cart.setQty(line.slug, line.qty - 1)} aria-label="Reduce quantity">
                        <Minus />
                      </Button>
                      <span className="w-8 text-center text-sm font-medium">{line.qty}</span>
                      <Button variant="ghost" size="icon" onClick={() => cart.setQty(line.slug, line.qty + 1)} aria-label="Increase quantity">
                        <Plus />
                      </Button>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => cart.remove(line.slug)} aria-label="Remove item">
                      <Trash2 className="text-destructive" />
                    </Button>
                  </div>
                </div>
                <span className="font-display font-semibold">
                  {isPriceHidden(product) ? "Request price" : formatNaira(effectivePrice(product) * line.qty)}
                </span>
              </li>
            );
          })}
        </ul>

        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Devices</dt>
              <dd>{formatNaira(cart.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Installation</dt>
              <dd>{formatNaira(cart.installationTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Delivery</dt>
              <dd>Confirmed by location</dd>
            </div>
            <div className="mt-2 flex justify-between border-t pt-3 font-display text-lg font-semibold">
              <dt>Total</dt>
              <dd>{formatNaira(cart.total)}</dd>
            </div>
          </dl>
          <Button asChild size="lg" className="mt-5 w-full">
            <Link to="/checkout">Checkout</Link>
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Payment by bank transfer. We confirm your order on WhatsApp before dispatch.
          </p>
        </aside>
      </div>
    </div>
  );
}
