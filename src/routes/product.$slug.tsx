import { createFileRoute, Link, notFound, useNavigate, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, CircleAlert, MapPin, ShoppingCart, Store, Wrench, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DeviceTile } from "@/components/device-tile";
import { ProductCard } from "@/components/product-card";
import { SpeedTestBanner } from "@/components/speed-test-banner";
import { SafetyNotices } from "@/components/safety-notices";
import { WaButton } from "@/components/wa-button";
import { breadcrumbLd, pageHead, SITE_URL } from "@/components/page-bits";
import { productDetail } from '@/lib/catalogue-views.functions';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import type { ProductCardData } from '@/lib/catalogue-selection';
import { availability, productQuestions, productStructuredData, verifiedEvidence, withPrice, productEnquiry } from '@/lib/seo-quality';
import {
  categoryBySlug, departmentById, deptRoute, type Product,
} from "@/data/catalog-metadata";
import { effectivePrice, formatNaira, isHidden, isPriceHidden } from "@/lib/product-pricing";

import { INSTALLATION_FEE, useCart } from "@/lib/cart";
import { useCountry } from "@/lib/country";
import { trackEvent } from "@/lib/analytics";
import { useOverridesVersion } from "@/lib/overrides";
import { whatsappLink } from "@/lib/whatsapp";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";
import { targetedProductMeta } from '@/data/targeted-page-content';
import { EditorialLinks } from '@/components/editorial-buying-content';
import { productRedirectTarget } from '@/data/product-redirects';
import { isSolar, isWifiOrSim, powerOnly, sentence, shortText } from '@/lib/customer-copy';

const productQuery = (slug: string) => queryOptions({ queryKey: ['product-detail', slug], queryFn: async () => { const data = await productDetail({ data: { slug } }); if (!data) throw notFound(); if ('redirectTo' in data) throw redirect({ to: '/product/$slug', params: { slug: data.redirectTo }, statusCode: 301 }); return data; } });

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params, context }) => {
    const target = productRedirectTarget(params.slug);
    if (target) throw redirect({ to: '/product/$slug', params: { slug: target }, statusCode: 301 });
    return context.queryClient.ensureQueryData(productQuery(params.slug));
  },
  errorComponent: () => <div role="alert" className="container-page py-10">Product could not be loaded. Please refresh.</div>,
  notFoundComponent: () => <div className="container-page py-10">Product not found.</div>,
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Product not found | WiFi Store" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    const c = categoryBySlug(p.category);
    if (!c) return { meta: [{ title: 'Unavailable | WiFi Store' }, { name: 'robots', content: 'noindex' }] };
    const price = p.discountPrice ?? p.price;
    const editorial = targetedProductMeta[p.slug];
    const base = pageHead(editorial?.title ?? `${p.name}${!p.quoteOnly && price > 0 ? ' — Price in Nigeria' : ` — ${c.name}`} | WiFi Store`, p.importedIntro && p.overview ? shortText(p.overview) : editorial?.description ?? `${p.benefit} ${p.whoFor}`, `/product/${p.slug}`, "product", p.image);
    if (loaderData.hidden || loaderData.noindex) base.meta.push({ name: 'robots', content: 'noindex' });
    const scripts = [
      {
        type: "application/ld+json",
        children: JSON.stringify(productStructuredData(p, price, c.name, `${SITE_URL}/product/${p.slug}`, loaderData.evidence)),
      },
      breadcrumbLd([{ name: "Home", path: "/" }, ...(editorial ? [{ name: departmentById(c.dept).name, path: `/${departmentById(c.dept).slug}` }] : []), { name: c.name, path: `/${c.slug}` }, { name: p.name, path: `/product/${p.slug}` }]),
    ];
    const faqs = productQuestions(p, price, loaderData.evidence);
    if (faqs.length && !editorial) scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }),
    });
    return { ...base, scripts };
  },
  component: ProductPage,
});

const installCopy: Record<Product["installation"], string> = {
  required: "Professional installation is required for this product.",
  recommended: "Installation is recommended for the best result.",
  optional: "Most customers set this up themselves; installation is available if you want it.",
  "not needed": "No installation needed — plug in and follow the quick guide.",
};

function ProductPage() {
  const { slug } = Route.useParams();
  const { data: { product: p, evidence, hidden, brand, required, recommended, alternatives, related } } = useSuspenseQuery(productQuery(slug));
  const category = categoryBySlug(p.category);
  const editorial = targetedProductMeta[p.slug];
  const isReviewedPower = !!editorial && category?.dept === 'power';
  const { add } = useCart();
  const { country } = useCountry();
  const navigate = useNavigate();
  const [install, setInstall] = useState(p.installation === "required");
  const [orderConfirmation, setOrderConfirmation] = useState<"buy" | "reserve" | null>(null);
  useOverridesVersion();
  const priceHidden = isPriceHidden(p);
  const labels = p.labels.filter((l) => !(priceHidden && l === 'Best budget option'));
  const available = p.countries.includes(country.code) && !isHidden(p) && !hidden;
  const faqs = productQuestions(p, effectivePrice(p), evidence);
  const status = availability(p, evidence, country.code);
  const inStock = p.stock == null || p.stock > 0;
  const confirmationMessage = orderConfirmation === "reserve"
    ? `Hello WiFi Store, I would like to reserve ${p.name} (${p.model}) for inspection and payment at your Ikeja store. Please confirm availability, the price and that it is held before I travel. ${SITE_URL}/product/${p.slug}`
    : `Hello WiFi Store, I would like to buy ${p.name} (${p.model}), listed at ${formatNaira(effectivePrice(p))}. Please confirm availability, pricing, delivery details and payment options. ${SITE_URL}/product/${p.slug}`;

  useEffect(() => { trackEvent("product_viewed", { slug: p.slug }); setInstall(p.installation === "required"); }, [p.slug, p.installation]);

  if (!category) return null;
  const dept = departmentById(category.dept);
  const coverageRows = ([["Realistic users", p.users], [["inverters", "hybrid-inverters"].includes(p.category) ? "Estimated running time" : "Expected coverage", p.coverage], ["Supported networks / systems", p.supportedNetworks.join(", ")], ["Works with", p.compatibleWith.join(", ")], ["Power input", p.voltage], ["Power backup", p.powerBackup]] as const).filter(([, v]) => v && v.trim() && v.trim() !== "—");
  const coverageNote = powerOnly(coverageRows) && !isReviewedPower ? ''
    : isReviewedPower ? 'Apparent power (VA) is not continuous watts. Confirm the exact inverter ratings and installation design; battery energy, load and losses determine backup duration.'
    : editorial && p.category === 'nas-storage' ? 'File-transfer performance depends on drives, network links, settings and concurrent workloads. No measured throughput is claimed.'
    : p.category === 'sfp-modules' ? 'Optical link reach depends on compatible modules, fibre grade and link speed; confirm host-port support before purchase.'
    : p.category === 'media-converters' ? 'Confirm copper speed, fibre mode, wavelength, connector type and the far-end device before installation.'
    : ['network-switches', 'managed-switches', 'poe-switches'].includes(p.category) ? 'Confirm port speeds, uplink compatibility and the total PoE budget where applicable.'
    : isWifiOrSim(p) ? "Speeds and ranges are estimates. Your internet provider's signal, walls, interference and installation all affect real results." : '';

  const addToCart = (go: boolean) => {
    add(p.slug, 1, install);
    trackEvent("add_to_cart", { slug: p.slug, installation: install });
    if (go) navigate({ to: "/checkout" });
    else toast.success("Added to cart", { description: p.name });
  };

  return (
    <div className="container-page py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
        <Link to={deptRoute[dept.slug]} className="hover:text-foreground">{dept.name}</Link> /{" "}
        <Link to="/$category" params={{ category: category.slug }} className="hover:text-foreground">{category.name}</Link>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-2">
        <DeviceTile product={p} size="lg" priority className="aspect-square w-full lg:sticky lg:top-40 lg:self-start" />
        <div>
          <p className="eyebrow text-muted-foreground">{brand ? <Link to="/brands/$slug" params={{ slug: brand.slug }} className="underline">{p.brand}</Link> : p.brand} · {p.model} · SKU {p.sku}</p>
          <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">{p.name}</h1>
          {p.importedIntro && p.overview ? <p className="mt-3 text-lg leading-relaxed">{p.overview}</p> : <>
            <p className="mt-3 text-lg">{p.benefit}</p>
            {p.overview && p.overview !== p.benefit && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.overview}</p>}
          </>}
          {labels.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {labels.map((l) => <span key={l} className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium">{l}</span>)}
            </div>
          )}

          {p.difficulty && <p className="mt-3 text-sm"><strong>Setup difficulty:</strong> {p.difficulty}</p>}
          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold">{priceHidden ? "Request price" : p.quoteOnly ? "Price on quotation" : formatNaira(effectivePrice(p))}</span>
            {p.discountPrice != null && !priceHidden && <span className="text-muted-foreground line-through">{formatNaira(p.price)}</span>}
          </div>
          <p className={`mt-1 text-sm font-medium ${available && inStock ? "text-success-text" : "text-warning"}`}>
            {hidden ? 'Not currently offered — ask about alternatives' : `${status} · Stock, delivery and installation in ${country.name} are confirmed before payment.`}
          </p>

          {p.installation !== "not needed" && available && !p.quoteOnly && !priceHidden && (
            <label className="mt-4 flex items-start gap-3 rounded-lg border bg-card p-3 text-sm">
              <input type="checkbox" checked={install} disabled={p.installation === "required"} onChange={(e) => setInstall(e.target.checked)} className="mt-0.5 size-4 accent-foreground" />
              <span><strong>Add installation in Lagos</strong> (+{formatNaira(INSTALLATION_FEE)} estimate). {installCopy[p.installation]} Final cost is confirmed after we see the site.</span>
            </label>
          )}

          {!hidden && country.code === "NG" && <p className="mt-3 flex items-start gap-2 text-sm font-medium text-success-text"><Store className="mt-0.5 size-4 shrink-0" /> Ikeja store pickup — confirm availability before travelling</p>}

          <div className="mt-4 flex flex-wrap gap-2">
            {priceHidden ? (
              <Button size="lg" asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"><a href={whatsappLink(`Hello WiFi Store, please send me the price for ${p.name} (${p.model}). ${SITE_URL}/product/${p.slug}`)} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_clicked", { place: "product_request_price" })}>Request price</a></Button>
            ) : p.quoteOnly ? (
              <Button size="lg" asChild><Link to="/business-enquiries">Request a quotation</Link></Button>
            ) : (<>
              <Button size="lg" disabled={!available || !inStock} onClick={() => addToCart(false)}><ShoppingCart /> Add to cart</Button>
              <Button size="lg" className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90" disabled={hidden || !available || !inStock} onClick={() => setOrderConfirmation("buy")}>Buy now</Button>
            </>)}
            <WaButton size="lg" place="product" message={productEnquiry(p, SITE_URL)}>Ask a specialist</WaButton>
            <Button size="lg" variant="outline" asChild><Link to="/compare" search={{ a: p.slug }}>Compare</Link></Button>
          </div>

          {!hidden && country.code === "NG" && (
            <div className="mt-4">
              <Button size="lg" variant="outline" className="h-auto min-h-12 w-full whitespace-normal py-3 text-center" onClick={() => setOrderConfirmation("reserve")}>
                  <Store /> Reserve, inspect & pay at store
              </Button>
              <p className="mt-2 text-center text-sm text-muted-foreground">No online payment required to request a reservation. We’ll confirm the item is held before you travel.</p>
              <div className="mt-4 flex items-start gap-3 border-y py-4">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                <div className="min-w-0 text-sm leading-relaxed">
                  <p className="font-semibold">WiFi Store · a brand of Palmer Technologies</p>
                  <p>98 Awolowo Way, Ikeja (Opposite MAN House, Adjacent SLOT HQ), Lagos, Nigeria.</p>
                  <p className="mt-1 text-muted-foreground">Mon–Sat, 9am–6pm WAT · Sunday closed</p>
                  <p className="mt-2">WhatsApp / call: <a href={whatsappLink(`Hello WiFi Store, I have a question about ${p.name}. ${SITE_URL}/product/${p.slug}`)} target="_blank" rel="noreferrer" className="font-medium text-primary underline" onClick={() => trackEvent("whatsapp_clicked", { place: "product_store_contact" })}>09025073903</a> · <a href="tel:+2349025073903" className="underline">Call</a></p>
                </div>
              </div>
            </div>
          )}

          <SafetyNotices dept={category.dept} solar={isSolar(p)} className="mt-5" />

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Box title="Best for" items={p.bestFor} icon="yes" />
            <Box title="Not ideal for" items={p.notIdealFor} icon="no" />
          </div>
          {p.beforeYouBuy.length > 0 && <div className="mt-4 rounded-lg border border-warning/50 bg-warning/10 p-4">
            <h2 className="flex items-center gap-2 font-display font-semibold"><CircleAlert className="size-4 text-warning" /> Before you buy</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{p.beforeYouBuy.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>}
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {(p.problemSolved || p.whoFor || p.useCase) && <Section title="What problem does this solve?">
            {p.problemSolved && <p>{p.problemSolved}</p>}
            {p.whoFor && <p className="mt-2 text-muted-foreground"><strong className="text-foreground">Who it's for:</strong> {p.whoFor}</p>}
            {p.useCase && <p className="mt-2 text-muted-foreground"><strong className="text-foreground">Recommended use:</strong> {p.useCase}</p>}
          </Section>}

          {coverageRows.length > 0 && <Section title={powerOnly(coverageRows) ? 'Power' : isReviewedPower ? 'Load, battery and installation requirements' : ['media-converters', 'sfp-modules', 'network-switches', 'managed-switches', 'poe-switches'].includes(p.category) ? 'Connections and compatibility' : 'Coverage, users and compatibility'}>
            <dl className="grid gap-3 sm:grid-cols-2">
              {coverageRows.map(([k, v]) => <Fact key={k} k={k} v={v} />)}
            </dl>
            {coverageNote && <p className="mt-3 text-xs text-muted-foreground">{coverageNote}</p>}
          </Section>}

          {(p.specs.length > 0 || p.warranty) && <Section title="Technical specifications">
            <p className="mb-3 text-sm text-muted-foreground">Confirm the exact hardware revision, regional variant and required accessories before payment.</p>
            <table className="w-full text-sm">
              <tbody>
                {p.specs.map((s) => (
                  <tr key={s.label} className="border-b last:border-0">
                    <th className="w-2/5 py-2 pr-3 text-left font-medium text-muted-foreground">{s.label}</th>
                    <td className="py-2">{s.value}</td>
                  </tr>
                ))}
                {p.warranty && !p.specs.some((row) => row.label.toLowerCase() === "warranty") && <tr><th className="py-2 pr-3 text-left font-medium text-muted-foreground">Warranty</th><td className="py-2">{p.warranty}</td></tr>}
              </tbody>
            </table>
          </Section>}

          {['4g-routers', '5g-routers', 'mifi'].includes(p.category) && <Section title="Mobile internet buying guidance"><p className="text-sm"><Link to="/$category" params={{ category: p.category }} className="underline">Compare {category.name.toLowerCase()} and their connection requirements</Link></p><p className="mt-2 text-sm"><Link to="/guides/$slug" params={{ slug: 'unlimited-internet-nigeria' }} className="underline">Understand Nigerian internet plans, data caps and speed limits</Link></p></Section>}

          {verifiedEvidence(evidence) && evidence && <Section title="Sources and verification"><p className="text-sm">{evidence.source_kind === 'original_test' ? 'WiFi Store test evidence' : 'Manufacturer specification source'}: <a href={evidence.specification_source} target="_blank" rel="noreferrer" className="underline">{p.brand} {p.model}</a>. Reviewed by {evidence.reviewer} on {evidence.verified_on}.</p>{evidence.conditions && <p className="mt-2 text-sm text-muted-foreground">{evidence.conditions}</p>}</Section>}

          {p.inBox.length > 0 && <Section title="What is included">
            <ul className="list-disc pl-5 text-sm">{p.inBox.map((i) => <li key={i}>{i}</li>)}</ul>

          </Section>}

          {editorial && <Section title="Related equipment and planning"><EditorialLinks links={editorial.links} />{editorial.sources.length > 0 && <p className="mt-4 text-xs text-muted-foreground">Manufacturer documentation: {editorial.sources.map((url, i) => <span key={url}>{i > 0 ? ' · ' : ''}<a href={url} target="_blank" rel="noreferrer" className="underline">{i === 0 ? `${p.brand} model datasheet` : 'Current compatibility information'}</a></span>)}. These are manufacturer references, not WiFi Store benchmark results.</p>}</Section>}

          <Section title="Installation">
            <p className="flex items-start gap-2 text-sm"><Wrench className="mt-0.5 size-4 shrink-0" /> {installCopy[p.installation]}</p>
            <Link to="/installation-services" className="mt-2 inline-block text-sm font-medium underline underline-offset-4">See installation services</Link>
          </Section>

          <Section title="Delivery and warranty">
            <p className="text-sm">{sentence(p.delivery)}{p.warranty ? ` Warranty: ${sentence(p.warranty)}` : ''} Payment is by bank transfer, confirmed on WhatsApp.</p>
            <Link to="/refund-policy" className="mt-2 inline-block text-sm underline">Return, refund & exchange policy</Link>
          </Section>

          <Section title="Reviews">
            <p className="text-sm text-muted-foreground">No reviews yet. Bought this? Send us your feedback on WhatsApp.</p>
          </Section>

          <Section title="FAQs">
            {faqs.length ? (
              <div className="divide-y rounded-lg border">
                {faqs.map((f) => (
                  <details key={f.q} className="group p-4" open>
                    <summary className="cursor-pointer font-medium">{f.q}</summary>
                    <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            ) : <p className="text-sm text-muted-foreground">Have a question? Ask a specialist on WhatsApp.</p>}
          </Section>

          {p.relatedGuides.length > 0 && (
            <Section title="Related guides">
              <ul className="text-sm">{p.relatedGuides.map((g) => <li key={g}><Link to="/guides" className="underline underline-offset-4">{g}</Link></li>)}</ul>
            </Section>
          )}
        </div>

        <aside className="space-y-6">
          <SpeedTestBanner variant="card" />
          {required.length > 0 && <Mini title="You will also need" items={required} />}
          {recommended.length > 0 && <Mini title="Recommended accessories" items={recommended} />}
          {alternatives.length > 0 && <Mini title="Alternatives" items={alternatives} />}
        </aside>
      </div>

      <AlertDialog open={orderConfirmation !== null} onOpenChange={(open) => { if (!open) setOrderConfirmation(null); }}>
        <AlertDialogContent className="w-[calc(100%-2rem)] rounded-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>All orders are handled by Palmer Technologies</AlertDialogTitle>
            <AlertDialogDescription>
              WiFi Store is a brand of Palmer Technologies. Proceed to WhatsApp to confirm product availability, pricing, delivery details and payment options before we finalise your order.
              {orderConfirmation === "reserve" && " For store collection, wait for confirmation that your item is held before you travel."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
              <a href={whatsappLink(confirmationMessage)} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_clicked", { place: orderConfirmation === "reserve" ? "product_store_reservation" : "product_buy_now" })}>Proceed to WhatsApp</a>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold">Related products</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map((x) => <ProductCard key={x.slug} product={x} />)}</div>
        </section>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 font-display text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}
function Fact({ k, v }: { k: string; v: string }) {
  return <div className="rounded-lg border bg-card p-3"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="mt-0.5 text-sm font-medium">{v}</dd></div>;
}
function Box({ title, items, icon }: { title: string; items: string[]; icon: "yes" | "no" }) {
  if (!items.length) return null;
  return (
    <div className="rounded-lg border bg-card p-4">
      <h2 className="font-display font-semibold">{title}</h2>
      <ul className="mt-2 space-y-1.5 text-sm">
        {items.map((i) => (
          <li key={i} className="flex gap-2">
            {icon === "yes" ? <Check className="mt-0.5 size-4 shrink-0 text-success" /> : <X className="mt-0.5 size-4 shrink-0 text-destructive" />} {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
function Mini({ title, items }: { title: string; items: ProductCardData[] }) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <h2 className="font-display font-semibold">{title}</h2>
      <ul className="mt-3 space-y-3">
        {items.map((x) => (
          <li key={x.slug}>
            <Link to="/product/$slug" params={{ slug: x.slug }} className="flex items-center gap-3">
              <DeviceTile product={x} size="sm" className="size-12 shrink-0" />
              <span className="text-sm"><span className="font-medium">{x.name}</span><br /><span className="text-muted-foreground">{formatNaira(effectivePrice(x))}</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
