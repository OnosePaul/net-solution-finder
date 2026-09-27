import { Link } from "@tanstack/react-router";
import { MessageCircle, Wifi } from "lucide-react";
import { categories, departments } from "@/data/catalog";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-20 surface-ink">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Wifi className="size-5" />
            <span className="font-display text-lg font-bold">WiFi Store</span>
          </div>
          <p className="text-sm text-ink-muted">
            Internet, security and power solutions for homes, businesses and remote sites — with honest
            guidance on what will actually solve the problem.
          </p>
          <a
            href={whatsappLink("Hello WiFi Store, I have a question.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-signal"
          >
            <MessageCircle className="size-4" /> WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>

        {departments.map((d) => (
          <div key={d.id}>
            <Link to={`/${d.slug}`} className="eyebrow mb-3 block text-signal">
              {d.name}
            </Link>
            <ul className="space-y-2 text-sm text-ink-muted">
              {categories
                .filter((c) => d.groups.includes(c.group))
                .slice(0, 8)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      to="/$category"
                      params={{ category: c.slug }}
                      className="transition-colors hover:text-ink-foreground"
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
              {d.id === "power" && (
                <>
                  <li>
                    <Link to="/installation" className="transition-colors hover:text-ink-foreground">
                      Installation services
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="transition-colors hover:text-ink-foreground">
                      Contact us
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-5 text-xs text-ink-muted">
          <span>© {new Date().getFullYear()} WiFi Store. Prices in Nigerian naira.</span>
          <span>Delivery nationwide · Installation in Lagos</span>
        </div>
      </div>
    </footer>
  );
}
