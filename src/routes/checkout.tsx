import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Landmark, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { effectivePrice, formatNaira } from "@/lib/product-pricing";
import { INSTALLATION_FEE, useCart } from "@/lib/cart";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { submitLead } from "@/lib/leads";
import { saveCheckoutOrder } from '@/lib/checkout-save';

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: 'Checkout | WiFi Store' }, { name: 'description', content: 'Submit an order for bank transfer and WhatsApp confirmation.' }, { property: 'og:title', content: 'Checkout | WiFi Store' }, { property: 'og:description', content: 'Submit an order for bank transfer and WhatsApp confirmation.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: Checkout,
});

function Checkout() {
  const cart = useCart();
  const [placed, setPlaced] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const submitting = useRef(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    address: "",
    city: "",
    state: "Lagos",
    notes: "",
  });

  useEffect(() => {
    if (cart.lines.length) trackEvent("checkout_started", { items: cart.lines.length });
  }, [cart.lines.length]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const orderText = () => {
    const lines = cart.lines
      .map((l) => {
        const p = cart.products.find(p => p.slug === l.slug);
        if (!p) return "";
        return `• ${p.name} ×${l.qty} — ${formatNaira(effectivePrice(p) * l.qty)}${
          l.installation ? ` + installation (${formatNaira(INSTALLATION_FEE)})` : ""
        }`;
      })
      .filter(Boolean)
      .join("\n");
    return [
      "New WiFi Store order",
      lines,
      `Total: ${formatNaira(cart.total)}`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `WhatsApp: ${form.whatsapp || form.phone}`,
      `Address: ${form.address}, ${form.city}, ${form.state}`,
      form.notes ? `Notes: ${form.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current || cart.resolving || cart.resolutionError || !cart.lines.length || cart.blocked.length) return;
    submitting.current = true;
    setSaving(true);
    setSaveFailed(false);
    const ref = `WS-${crypto.randomUUID()}`;
    const message = orderText();
    const saved = await saveCheckoutOrder(
      () => submitLead("order", ref, { name: form.name, phone: form.phone, whatsapp: form.whatsapp, city: form.city, address: `${form.address}, ${form.city}, ${form.state}`, notes: form.notes, total: String(cart.total), order: message }),
      () => {
        setSavedMessage(`${message}\nReference: ${ref}`);
        setPlaced(ref);
        cart.clear();
        trackEvent("order_submitted", { ref, total: cart.total });
      },
    );
    setSaveFailed(!saved);
    setSaving(false);
    submitting.current = false;
  };

  if (cart.resolving || cart.resolutionError) return <div role={cart.resolutionError ? 'alert' : 'status'} className="container-page py-10">{cart.resolutionError ? 'Order prices could not be loaded. Please refresh before ordering.' : 'Loading your order…'}</div>;

  if (placed) {
    return (
      <div className="container-page py-16">
        <div className="mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center shadow-card">
          <h1 className="font-display text-2xl font-bold">Order received</h1>
          <p className="mt-2 text-muted-foreground">
            Your order has been saved. Your reference is <strong className="break-all">{placed}</strong>.
            Continue to WhatsApp with your order details so we can confirm delivery and transfer details.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
              <a
                href={whatsappLink(savedMessage)}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle /> Continue to WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/shop">Continue shopping</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.blocked.length > 0) {
    return (
      <div className="container-page py-16">
        <div role="alert" className="mx-auto max-w-xl rounded-2xl border bg-card p-8 shadow-card">
          <h1 className="font-display text-2xl font-bold">Some items need a price request</h1>
          <p className="mt-2 text-muted-foreground">These items cannot be ordered online because their price is on request. Remove them to continue, then ask us for their price on WhatsApp.</p>
          <ul className="mt-4 space-y-2 text-sm">
            {cart.blocked.map((p) => (
              <li key={p.slug} className="flex items-center justify-between gap-3">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="min-w-0 underline">{p.name}</Link>
                <Button size="sm" variant="outline" className="shrink-0" onClick={() => cart.remove(p.slug)}>Remove</Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (cart.lines.length === 0) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="font-display text-2xl font-bold">Nothing to check out</h1>
        <Button asChild className="mt-6">
          <Link to="/shop">Shop devices</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-3xl font-bold">Checkout</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Fill in your delivery details. We pay-on-transfer: after you submit, we send bank account
        details on WhatsApp and confirm dispatch.
      </p>

      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-card">
          <fieldset disabled={saving} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required value={form.name} onChange={set("name")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" required inputMode="tel" value={form.phone} onChange={set("phone")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp number (if different)</Label>
              <Input id="whatsapp" inputMode="tel" value={form.whatsapp} onChange={set("whatsapp")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city">City / area</Label>
              <Input id="city" required value={form.city} onChange={set("city")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="address">Delivery address</Label>
              <Input id="address" required value={form.address} onChange={set("address")} />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="notes">Anything we should know?</Label>
              <Textarea id="notes" rows={3} value={form.notes} onChange={set("notes")} />
            </div>
          </fieldset>

          <div className="flex items-start gap-3 rounded-xl bg-secondary p-4 text-sm">
            <Landmark className="mt-0.5 size-4 shrink-0 text-primary" />
            <p>
              <strong>Payment:</strong> bank transfer. We send account details on WhatsApp as soon as
              your order comes in, and only dispatch after payment is confirmed. Sales are final
              except for defective or incorrectly supplied items — see our{" "}
              <Link to="/refund-policy" className="underline underline-offset-4">return & refund policy</Link>.
            </p>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {cart.lines.map((l) => {
              const p = cart.products.find(p => p.slug === l.slug);
              if (!p) return null;
              return (
                <li key={l.slug} className="flex justify-between gap-3">
                  <span className="text-muted-foreground">
                    {p.name} ×{l.qty}
                  </span>
                  <span>{formatNaira(effectivePrice(p) * l.qty)}</span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Installation</dt>
              <dd>{formatNaira(cart.installationTotal)}</dd>
            </div>
            <div className="flex justify-between font-display text-lg font-semibold">
              <dt>Total</dt>
              <dd>{formatNaira(cart.total)}</dd>
            </div>
          </dl>
          {saveFailed && <p role="alert" className="mt-4 text-sm text-destructive">We couldn’t confirm your order was saved. Your cart and details are still here. Please retry.</p>}
          <Button type="submit" size="lg" disabled={saving} className="mt-5 w-full">
            {saving ? 'Saving order…' : saveFailed ? 'Retry saving order' : 'Place order'}
          </Button>
        </aside>
      </form>
    </div>
  );
}
