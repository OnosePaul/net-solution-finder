import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  canCartPackage,
  packageQuantity,
  packageTotal,
  type Recommendation,
} from "@/lib/ai/recommendations";
import { useCart } from "@/lib/cart";
import { useCountry } from "@/lib/country";
import { useOverridesVersion } from "@/lib/overrides";
import { effectivePrice, isHidden, productBySlug } from "@/data/catalog";
import { WaButton } from "@/components/wa-button";

export function AdviserRecommendations({ products }: { products: Recommendation[] }) {
  const { add } = useCart();
  const { country } = useCountry();
  useOverridesVersion();
  const [added, setAdded] = useState(false);
  const current = products.map((p) => {
    const actual = productBySlug(p.slug);
    return {
      ...p,
      price:
        actual && !actual.quoteOnly && effectivePrice(actual) > 0 ? effectivePrice(actual) : null,
      countryVerified: Boolean(
        actual && !isHidden(actual) && actual.countries.includes(country.code),
      ),
    };
  });
  const eligible = canCartPackage(current);
  const allPriced = current.every((p) => p.price !== null);
  const total = packageTotal(current);
  const addAll = () => {
    if (!eligible || added) return;
    current.forEach((p) => add(p.slug, packageQuantity(p)));
    setAdded(true);
  };
  if (!products.length) return null;
  return (
    <section aria-label="Recommended products" className="not-prose my-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <div>
          <h2 className="font-display text-lg font-semibold">Your recommended starter package</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {current.reduce((n, p) => n + packageQuantity(p), 0)} items · proposed setup
          </p>
        </div>
        <div className="space-y-2">
          <p className="font-semibold">
            {allPriced ? "Item total" : "Known item subtotal"}: ₦{total.toLocaleString("en-NG")}
          </p>
          <Button onClick={addAll} disabled={!eligible || added}>
            {added ? <Check /> : <ShoppingCart />}
            {added ? "Added to cart" : "Add all to cart"}
          </Button>
          {added && (
            <Button asChild variant="outline" className="ml-2">
              <Link to="/cart">
                View cart <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
      {!eligible && (
        <p className="text-xs text-muted-foreground">
          This package needs price or country-availability confirmation before it can be added to
          cart.
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        {current.map((p) => (
          <article
            key={p.slug}
            className="min-w-0 rounded-md border bg-card p-4 text-card-foreground"
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                className="mb-3 h-32 w-full object-contain"
              />
            )}
            <h3 className="break-words font-semibold">
              {packageQuantity(p)} × {p.name}
            </h3>
            <p className="mt-1 font-semibold text-primary">
              {p.price === null ? "Request price" : `₦${p.price.toLocaleString("en-NG")}`}
            </p>
            <p className="mt-2 text-sm">{p.reason}</p>
            {p.limits[0] && (
              <p className="mt-2 text-xs text-muted-foreground">Before you buy: {p.limits[0]}</p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              {p.countryVerified
                ? "Confirm stock before payment."
                : "Country availability, delivery and installation need confirmation."}
            </p>
            <Button asChild variant="outline" size="sm" className="mt-3">
              <Link to="/product/$slug" params={{ slug: p.slug }}>
                View product <ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
      {!eligible && (
        <WaButton
          place="ai_package_confirmation"
          message={`Hello WiFi Store, please confirm this proposed package's prices, compatibility and availability in ${country.name}.\n${current.map((p) => `${packageQuantity(p)} × ${p.name}\nhttps://wifistore.ng/product/${p.slug}`).join("\n\n")}`}
        >
          Confirm package on WhatsApp
        </WaButton>
      )}
      <p className="text-xs text-muted-foreground">
        Preliminary options, not a guaranteed compatible bundle. Accessories, installation, delivery
        and subscriptions may cost extra.
      </p>
    </section>
  );
}
