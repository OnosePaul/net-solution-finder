import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, MessageCircle, Search, ShoppingCart, Wifi, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, categoryGroups, searchProducts } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/lib/whatsapp";

const navLinks = [
  { to: "/shop", label: "Shop" },
  { to: "/internet-networking", label: "Internet" },
  { to: "/security-surveillance", label: "Security" },
  { to: "/solar-backup-power", label: "Solar & Power" },
  { to: "/installation", label: "Installation" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { count } = useCart();

  const suggestions = query.trim().length > 1 ? searchProducts(query).slice(0, 5) : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setMenuOpen(false);
    navigate({ to: "/search", search: { q: query.trim() } });
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="grid size-9 place-items-center rounded-lg surface-ink">
            <Wifi className="size-5" strokeWidth={2} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            WiFi<span className="text-primary">Store</span>
          </span>
        </Link>

        <form onSubmit={submit} className="relative ml-auto hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: 4G router, CCTV, inverter…"
            aria-label="Search products"
            className="pl-9"
          />
          {suggestions.length > 0 && (
            <ul className="absolute top-full left-0 mt-1 w-full overflow-hidden rounded-xl border bg-popover shadow-lift">
              {suggestions.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/product/$slug"
                    params={{ slug: p.slug }}
                    onClick={() => setQuery("")}
                    className="block px-3 py-2 text-sm hover:bg-accent"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "text-primary" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Button asChild variant="ghost" size="icon" className="text-whatsapp">
            <a
              href={whatsappLink("Hello WiFi Store, I need help choosing a device.")}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle />
            </a>
          </Button>
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link to="/cart" aria-label="Cart">
              <ShoppingCart />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-signal text-[11px] font-semibold text-signal-foreground">
                  {count}
                </span>
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t bg-background xl:hidden">
          <div className="container-page space-y-5 py-4">
            <form onSubmit={submit} className="relative md:hidden">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search devices"
                aria-label="Search products"
                className="pl-9"
              />
            </form>
            <div className="flex flex-wrap gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border px-3 py-2 text-sm font-medium"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            {categoryGroups.map((group) => (
              <div key={group.id}>
                <p className="eyebrow mb-2 text-muted-foreground">{group.name}</p>
                <div className="flex flex-wrap gap-2">
                  {categories
                    .filter((c) => c.group === group.id)
                    .map((c) => (
                      <Link
                        key={c.slug}
                        to="/$category"
                        params={{ category: c.slug }}
                        onClick={() => setMenuOpen(false)}
                        className="rounded-full bg-secondary px-3 py-1.5 text-sm"
                      >
                        {c.name}
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
