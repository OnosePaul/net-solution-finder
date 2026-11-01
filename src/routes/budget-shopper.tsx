import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, CircleAlert, Minus, Plus, ShoppingBag, Wallet, Wifi, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Crumbs, pageHead, SITE_URL } from "@/components/page-bits";
import { DeviceTile } from "@/components/device-tile";
import { WaButton } from "@/components/wa-button";
import { SafetyNotices } from "@/components/safety-notices";
import { products, effectivePrice, isHidden, formatNaira } from "@/data/catalog";
import { useCountry } from "@/lib/country";
import { useOverridesVersion } from "@/lib/overrides";
import { budgetCandidates, budgetGoals, canIncrease, selectionTotal } from "@/lib/budget-shopper";

export const Route = createFileRoute("/budget-shopper")({
  head: () => pageHead("Budget Shopper — Internet, Security & Backup Power | WiFi Store", "Find WiFi Store products within your budget for portable internet, better WiFi, security and backup power. Confirm compatibility and delivery before payment.", "/budget-shopper"),
  component: BudgetShopper,
});

function BudgetShopper() {
  const { country } = useCountry();
  useOverridesVersion();
  const [preset, setPreset] = useState("100000");
  const [custom, setCustom] = useState("");
  const [goalId, setGoalId] = useState("portable");
  const [place, setPlace] = useState("Home");
  const [usage, setUsage] = useState("Everyday use");
  const [built, setBuilt] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const goal = budgetGoals.find(g => g.id === goalId) ?? budgetGoals[0];
  const budget = Number(preset === "custom" ? custom : preset);
  const valid = Number.isFinite(budget) && budget > 0;
  const candidates = budgetCandidates(products.map(p => ({ ...p, price: effectivePrice(p), hidden: isHidden(p) })), budget, country.code, goal.categories);
  const selected = candidates.filter(p => (quantities[p.slug] ?? 0) > 0);
  const total = selectionTotal(selected, quantities);
  const reset = () => { setBuilt(false); setQuantities({}); };
  const adjust = (slug: string, delta: number) => {
    const item = candidates.find(p => p.slug === slug);
    if (!item || (delta > 0 && !canIncrease(total, item.price, budget))) return;
    setQuantities(prev => ({ ...prev, [slug]: Math.max(0, (prev[slug] ?? 0) + delta) }));
  };
  const shown = [...selected, ...candidates.filter(p => !selected.some(s => s.slug === p.slug)).slice(0, 6)].slice(0, 12);
  const dept = goal.id === "camera" ? "security" : goal.id.includes("power") ? "power" : "networking";

  return <div className="container-page py-8">
    <Crumbs items={[{ label: "Budget shopper" }]} />
    <header className="mx-auto mt-6 max-w-3xl text-center">
      <p className="eyebrow text-primary">WiFi Store · Budget shopper</p>
      <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">Shop within your budget</h1>
      <p className="mt-3 text-muted-foreground">Internet, security and backup power for your home or business.</p>
    </header>
    <form className="mx-auto mt-8 max-w-4xl space-y-7 border-y py-7" onSubmit={e => { e.preventDefault(); if (valid) { setBuilt(true); setQuantities({}); } }}>
      <fieldset>
        <legend className="mb-3 flex items-center gap-2 text-sm font-semibold"><Wallet className="size-4" /> 1. Your budget</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {["50000", "100000", "250000", "500000", "custom"].map(value => <Button key={value} type="button" variant={preset === value ? "default" : "outline"} aria-pressed={preset === value} className="h-12" onClick={() => { setPreset(value); reset(); }}>{value === "custom" ? "Custom" : formatNaira(Number(value))}</Button>)}
        </div>
        {preset === "custom" && <div className="mt-3"><label htmlFor="custom-budget" className="text-sm">Budget in naira</label><Input id="custom-budget" type="number" inputMode="numeric" min="1" required value={custom} onChange={e => { setCustom(e.target.value); reset(); }} placeholder="e.g. 750000" className="mt-1 max-w-sm" /></div>}
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">2. What do you need?</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {budgetGoals.map(g => { const Icon = g.id === "camera" ? Camera : g.id.includes("power") ? Zap : Wifi; return <Button key={g.id} type="button" variant={goalId === g.id ? "default" : "outline"} aria-pressed={goalId === g.id} className="h-auto min-h-12 justify-start whitespace-normal py-3 text-left" onClick={() => { setGoalId(g.id); reset(); }}><Icon />{g.label}</Button>; })}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="mb-2 block text-sm font-semibold" htmlFor="budget-place">3. Your space</label><Select value={place} onValueChange={setPlace}><SelectTrigger id="budget-place"><SelectValue /></SelectTrigger><SelectContent>{["Home", "Office", "Shop", "School", "Warehouse", "Remote site"].map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select></div>
        <div><label className="mb-2 block text-sm font-semibold" htmlFor="budget-usage">How you use it</label><Select value={usage} onValueChange={setUsage}><SelectTrigger id="budget-usage"><SelectValue /></SelectTrigger><SelectContent>{["Everyday use", "Working from home", "Travel", "Business operations", "Outage backup"].map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent></Select></div>
      </div>
      <Button type="submit" size="lg" className="h-auto min-h-12 w-full whitespace-normal py-3" disabled={!valid}><ShoppingBag />Find products {valid ? `within ${formatNaira(budget)}` : "within my budget"}</Button>
      <p className="text-center text-sm text-muted-foreground">{country.name} · Product prices only. Delivery, installation, subscriptions and extra accessories are separate.</p>
    </form>
    {built && <section className="mx-auto mt-8 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-2xl font-bold">{goal.label}</h2><p className="text-sm">{candidates.length} matching products</p></div>
      <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground"><CircleAlert className="mt-0.5 size-4 shrink-0" />{goal.caution}</p>
      {!candidates.length ? <div className="border-y py-8 mt-6"><p>No priced products match this budget and country. Ask us about suitable options.</p><WaButton className="mt-4" place="budget_shopper" message={`Hello WiFi Store, my budget is ${formatNaira(budget)} for ${goal.label} in ${country.name}. Space: ${place}. Use: ${usage}. Please advise on suitable products and full costs.`}>Discuss my budget</WaButton></div> : <>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map(p => <article key={p.slug} className="flex flex-col overflow-hidden rounded-lg border bg-card">
          <Link to="/product/$slug" params={{ slug: p.slug }}><DeviceTile product={p} size="lg" className="aspect-4/3 w-full rounded-none" /><h3 className="px-4 pt-4 font-semibold">{p.name}</h3></Link>
          <p className="px-4 pt-2 text-sm text-muted-foreground">{p.benefit}</p>
          <div className="mt-auto flex items-center justify-between gap-2 p-4"><p className="font-semibold">{formatNaira(p.price)}</p><div className="flex items-center gap-2"><Button type="button" variant="outline" size="icon" aria-label={`Remove one ${p.name}`} disabled={!quantities[p.slug]} onClick={() => adjust(p.slug, -1)}><Minus /></Button><span className="w-5 text-center tabular-nums">{quantities[p.slug] ?? 0}</span><Button type="button" variant="outline" size="icon" aria-label={`Add one ${p.name}`} disabled={!canIncrease(total, p.price, budget)} onClick={() => adjust(p.slug, 1)}><Plus /></Button></div></div>
        </article>)}</div>
        <div className="mt-7 border-y py-6"><div className="flex flex-wrap justify-between gap-3"><p>Selected products: <strong>{formatNaira(total)}</strong></p><p className="text-success">Budget remaining: {formatNaira(budget - total)}</p></div>
          <p className="mt-3 text-sm text-muted-foreground">Selections are not a confirmed compatible bundle. We’ll check exact models, stock and all additional costs before payment.</p>
          <WaButton className="mt-4 h-auto min-h-11 whitespace-normal py-3" place="budget_shopper" message={`Hello WiFi Store, my budget is ${formatNaira(budget)} for ${goal.label}. Country: ${country.name}; space: ${place}; use: ${usage}. ${selected.length ? `Selected products:\n${selected.map(p => `${quantities[p.slug]} x ${p.name} (${formatNaira(p.price)} each)\n${SITE_URL}/product/${p.slug}`).join('\n\n')}\nItem total: ${formatNaira(total)}.` : "Please help me choose suitable products."} Please confirm compatibility, availability and full delivery/installation costs within my overall budget.`}>Confirm my selection on WhatsApp</WaButton>
        </div>
      </>}
      <SafetyNotices dept={dept} className="mt-6" />
    </section>}
  </div>;
}