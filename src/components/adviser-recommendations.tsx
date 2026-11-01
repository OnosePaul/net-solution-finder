import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Recommendation } from "@/lib/ai/recommendations";

export function AdviserRecommendations({ products }: { products: Recommendation[] }) {
  if (!products.length) return null;
  return (
    <section aria-label="Recommended products" className="not-prose my-5 space-y-3">
      <h2 className="font-display text-lg font-semibold">Products for your problem</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {products.map((p) => (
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
            <h3 className="break-words font-semibold">{p.name}</h3>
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
      <p className="text-xs text-muted-foreground">
        Preliminary options, not a guaranteed compatible bundle. Accessories, installation, delivery
        and subscriptions may cost extra.
      </p>
    </section>
  );
}
