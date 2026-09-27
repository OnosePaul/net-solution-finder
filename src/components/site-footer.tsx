import { Link } from "@tanstack/react-router";
import { MessageCircle, Wifi } from "lucide-react";
import { categories, categoryGroups } from "@/data/catalog";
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
            Routers, MiFi, Starlink accessories, mesh WiFi and professional networking equipment in
            Nigeria — with honest guidance on what will actually fix your connection.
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

        {categoryGroups.map((group) => (
          <div key={group.id}>
            <p className="eyebrow mb-3 text-signal">{group.name}</p>
            <ul className="space-y-2 text-sm text-ink-muted">
              {categories
                .filter((c) => c.group === group.id)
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
              {group.id === "starlink" && (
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
