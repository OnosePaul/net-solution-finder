import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingCart, Wallet, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuery } from "@tanstack/react-query";
import { productOptionsQuery } from "@/lib/catalogue-queries";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import { countries, type CountryCode } from "@/data/countries";
import { useCart } from "@/lib/cart";
import { useCountry } from "@/lib/country";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import logo from "@/assets/performance/store-mark.webp.asset.json";

export const mainNav = [
  { to: "/shop", label: "Shop" },
  { to: "/solutions", label: "Solutions" },
  { to: "/industries", label: "Industries" },
  { to: "/internet-networking", label: "Internet & Networking" },
  { to: "/security-surveillance", label: "Security & Surveillance" },
  { to: "/solar-backup-power", label: "Solar & Backup Power" },
  { to: "/installation-services", label: "Installation Services" },
  { to: "/brands", label: "Brands" },
  { to: "/guides", label: "Guides" },
  { to: "/wifistore-solution-expert", label: "AI solution experts" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2">
      <img src={logo.url} alt="WiFi Store logo" width={32} height={32} className="size-8 shrink-0" />
      <span className="font-display text-lg font-bold tracking-tight">wifistore<span className="text-muted-foreground">.ng</span></span>
    </Link>
  );
}

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { count } = useCart();
  const { country, setCountry } = useCountry();
  const deferredQuery = useDebouncedValue(query);
  const results = useQuery({ ...productOptionsQuery(deferredQuery, 5), enabled: deferredQuery.trim().length > 1 });
  const suggestions = query === deferredQuery && query.trim().length > 1 ? results.data ?? [] : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    navigate({ to: "/search", search: { q: query.trim() } });
    setQuery("");
  };

  const searchBox = (
    <form onSubmit={submit} className="relative w-full">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: 4G router, CCTV, inverter…" aria-label="Search products" className="h-10 bg-card pl-9" />
      {suggestions.length > 0 && (
        <ul className="absolute top-full left-0 z-10 mt-1 w-full overflow-hidden rounded-lg border bg-popover shadow-lift">
          {suggestions.map((p) => (
            <li key={p.slug}>
              <Link to="/product/$slug" params={{ slug: p.slug }} onClick={() => { setQuery(""); setOpen(false); }} className="block px-3 py-2 text-sm hover:bg-accent">
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="surface-ink text-xs">
        <div className="container-page flex h-9 items-center gap-4">
          <label className="flex items-center gap-1.5">
            <span className="sr-only">Country</span>
            <select
              value={country.code}
              onChange={(e) => setCountry(e.target.value as CountryCode)}
              className="rounded bg-transparent font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal [&>option]:text-foreground"
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code}>{c.name}{c.live ? "" : " (enquiries)"}</option>
              ))}
            </select>
          </label>
          <span className="hidden text-ink-muted sm:inline">Prices in naira · Installation in Lagos</span>
          <div className="ml-auto flex items-center gap-4">
            <Link to="/business-enquiries" className="font-medium hover:text-signal">Business Enquiries</Link>
            <Link to="/contact" className="hidden hover:text-signal sm:inline">Contact</Link>
            <a href={whatsappLink("Hello WiFi Store")} target="_blank" rel="noreferrer" className="hidden font-medium text-signal sm:inline">
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page flex h-16 items-center gap-4">
        <Logo />
        <div className="hidden flex-1 md:block">{searchBox}</div>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex"><Link to="/budget-shopper"><Wallet /> Budget shopper</Link></Button>
          <Button asChild size="sm" className="hidden bg-signal text-signal-foreground hover:bg-signal/90 sm:inline-flex">
            <Link to="/find-my-solution">Find My Solution</Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="relative min-h-11 min-w-11">
            <Link to="/cart" aria-label="Cart">
              <ShoppingCart />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-signal text-[11px] font-bold text-signal-foreground">{count}</span>
              )}
            </Link>
          </Button>
          <Button variant="ghost" size="icon" className="min-h-11 min-w-11 xl:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <nav className="hidden border-t xl:block">
        <div className="container-page flex h-11 items-center gap-1">
          <Link to="/" className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/75 hover:bg-secondary" activeOptions={{ exact: true }} activeProps={{ className: "bg-secondary text-foreground" }}>Home</Link>
          {mainNav.map((l) => (
            <Link key={l.to} to={l.to} className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground/75 hover:bg-secondary" activeProps={{ className: "bg-secondary text-foreground" }}>
              {l.label}
            </Link>
          ))}
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="max-h-[80vh] overflow-y-auto border-t bg-background xl:hidden">
          <div className="container-page space-y-4 py-4">
            <div className="md:hidden">{searchBox}</div>
            <div className="grid grid-cols-2 gap-2">
              {[{ to: "/", label: "Home" }, { to: "/budget-shopper", label: "Budget shopper" }, ...mainNav, { to: "/business-enquiries", label: "Business Enquiries" }, { to: "/contact", label: "Contact" }].map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg border bg-card px-3 py-2.5 text-sm font-medium">
                  {l.label}
                </Link>
              ))}
            </div>
            <Button asChild className="w-full bg-signal text-signal-foreground hover:bg-signal/90">
              <Link to="/find-my-solution" onClick={() => setOpen(false)}>Find My Solution</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
