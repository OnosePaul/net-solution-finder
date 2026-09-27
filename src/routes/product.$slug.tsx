import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AlertTriangle, Check, MessageCircle, Minus, Plus, ShieldCheck, Truck, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DeviceTile } from "@/components/device-tile";
import { ProductCard } from "@/components/product-card";
import { SafetyNotices } from "@/components/safety-notices";
import {
  categoryBySlug,
  effectivePrice,
  formatNaira,
  productBySlug,
  type Product,
} from "@/data/catalog";
import { INSTALLATION_FEE, useCart } from "@/lib/cart";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const title = `${product.name} — ${formatNaira(effectivePrice(product))} | WiFi Store`;
    return {
      meta: [
        { title },
        { name: "description", content: `${product.benefit} ${product.coverage}. ${product.recommendedUsers}.` },
        { property: "og:title", content: title },
        { property: "og:description", content: product.benefit },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/product/${product.slug}` },
      ],
      links: [{ rel: "canonical", href: `/product/${product.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            brand: { "@type": "Brand", name: product.brand },
            sku: product.sku,
            model: product.model,
            description: product.benefit,
            offers: {
              "@type": "Offer",
              price: effectivePrice(product),
              priceCurrency: "NGN",
              availability: product.inStock
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            },
          }),
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const category = categoryBySlug(product.category);
  const cart = useCart();
  const [qty, setQty] = useState(1);
  const [withInstallation, setWithInstallation] = useState(false);

  useEffect(() => {
    trackEvent("product_viewed", { slug: product.slug });
  }, [product.slug]);

  const accessories = product.accessories
    .map(productBySlug)
    .filter((p): p is Product => Boolean(p));
  const alternatives = product.alternatives
    .map(productBySlug)
    .filter((p): p is Product => Boolean(p));

  const addToCart = () => {
    cart.add(product.slug, qty, withInstallation && product.installationAvailable);
    trackEvent("add_to_cart", { slug: product.slug, qty });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="container-page py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/shop" className="hover:text-foreground">
          Shop
        </Link>{" "}
        /{" "}
        {category && (
          <>
            <Link to="/$category" params={{ category: category.slug }} className="hover:text-foreground">
              {category.name}
            </Link>{" "}
            /{" "}
          </>
        )}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-2">
        <DeviceTile product={product} className="aspect-4/3 w-full" size="lg" />

        <div>
          <span className="eyebrow text-primary">
            {product.brand} · {product.model}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{product.benefit}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="font-display text-3xl font-bold">
              {formatNaira(effectivePrice(product))}
            </span>
            {product.discountPrice != null && (
              <span className="text-lg text-muted-foreground line-through">
                {formatNaira(product.price)}
              </span>
            )}
            <Badge className={product.inStock ? "bg-success text-success-foreground" : ""}>
              {product.inStock ? "In stock" : "Out of stock"}
            </Badge>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center rounded-lg border">
              <Button variant="ghost" size="icon" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Reduce quantity">
                <Minus />
              </Button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <Button variant="ghost" size="icon" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                <Plus />
              </Button>
            </div>
            <Button size="lg" className="flex-1" onClick={addToCart} disabled={!product.inStock}>
              Add to cart
            </Button>
          </div>

          <div className="mt-3 flex flex-wrap gap-3">
            <Button asChild variant="outline" size="lg" className="flex-1" onClick={addToCart}>
              <Link to="/checkout">Buy now</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="flex-1 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
            >
              <a
                href={whatsappLink(`Hello WiFi Store, I have a question about the ${product.name}.`)}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("whatsapp_clicked", { place: "product", slug: product.slug })}
              >
                <MessageCircle /> Ask about this
              </a>
            </Button>
          </div>

          {product.installationAvailable && (
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border bg-card p-4 text-sm">
              <input
                type="checkbox"
                checked={withInstallation}
                onChange={(e) => setWithInstallation(e.target.checked)}
                className="mt-0.5 size-4 accent-[oklch(0.45_0.13_238)]"
              />
              <span>
                <span className="font-medium">Add professional installation</span> — survey, mounting,
                cabling and configuration in Lagos, {formatNaira(INSTALLATION_FEE)}.
              </span>
            </label>
          )}

          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <p className="flex items-start gap-2">
              <Truck className="mt-0.5 size-4 shrink-0 text-primary" /> {product.delivery}
            </p>
            <p className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" /> {product.warranty} warranty
            </p>
          </div>
        </div>
      </div>

      {/* Practical guidance first */}
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        <section className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold">Best for</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {product.bestFor.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-success" /> {b}
              </li>
            ))}
          </ul>
          <h3 className="mt-5 text-sm font-semibold">Not ideal for</h3>
          <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
            {product.notIdealFor.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <X className="mt-0.5 size-4 shrink-0 text-destructive" /> {b}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold">What problem does it solve?</h2>
          <p className="mt-3 text-sm text-muted-foreground">{product.problemSolved}</p>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="font-medium">Estimated coverage</dt>
              <dd className="text-muted-foreground">{product.coverage}</dd>
            </div>
            <div>
              <dt className="font-medium">Recommended users</dt>
              <dd className="text-muted-foreground">{product.recommendedUsers}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl border bg-warning/10 p-6 shadow-card">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <AlertTriangle className="size-5 text-warning" /> Before you buy
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {product.beforeYouBuy.map((b) => (
              <li key={b}>• {b}</li>
            ))}
          </ul>
        </section>
      </div>
      {category && <SafetyNotices group={category.group} className="mt-5" />}
      <div>
      </div>

      {/* Specs and details */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-xl font-semibold">Technical specifications</h2>
          <dl className="mt-4 divide-y rounded-2xl border bg-card">
            {product.specs.map((s) => (
              <div key={s.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="text-right font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold">What's in the box</h2>
          <ul className="mt-4 space-y-2 rounded-2xl border bg-card p-4 text-sm">
            {product.inBox.map((i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-success" /> {i}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 font-display text-xl font-semibold">Common questions</h2>
          <Accordion type="single" collapsible className="mt-3 rounded-2xl border bg-card px-4">
            <AccordionItem value="q1">
              <AccordionTrigger className="text-sm">Will this make my internet faster?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                It improves how the internet you already pay for is delivered around your space. Your
                maximum speed is still set by your network provider and the signal at your address.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger className="text-sm">Do you deliver outside Lagos?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Yes, we deliver nationwide in 2-4 working days. Installation is currently Lagos only.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger className="text-sm">How do I pay?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Place the order on the site and we send bank transfer details, then confirm your order
                on WhatsApp before dispatch.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>

      {accessories.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">You may also need</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {accessories.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {alternatives.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">Alternatives to compare</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {alternatives.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
