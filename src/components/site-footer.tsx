import { Link } from "@tanstack/react-router";
import { departments, categoriesInDepartment, deptRoute } from "@/data/catalog-metadata";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import { Logo } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t bg-card">
      <div className="container-page grid gap-10 py-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Internet, security and power solutions for homes, businesses and remote sites across Africa. Starting in Nigeria.
          </p>
          <a href={whatsappLink("Hello WiFi Store")} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-whatsapp-text">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-2 text-xs text-muted-foreground">Payment by bank transfer, confirmed on WhatsApp.</p>
          <div className="mt-4 space-y-1.5 border-t pt-4 text-xs text-muted-foreground">
            <p>WiFi Store is a brand of Palmer Technologies.</p>
            <p>Visit us at 98 Awolowo Way, Ikeja (Opposite MAN House, Adjacent SLOT HQ), Lagos, Nigeria.</p>
            <p>Mon–Sat, 9am–6pm WAT · Sunday closed</p>
            <p>
              Call or WhatsApp:{" "}
              <a href={whatsappLink("Hello WiFi Store")} target="_blank" rel="noreferrer" className="font-semibold text-whatsapp-text">
                {WHATSAPP_DISPLAY}
              </a>
            </p>
          </div>
        </div>
        {departments.map((d) => (
          <div key={d.id}>
            <Link to={deptRoute[d.slug]} className="font-display text-sm font-semibold">{d.name}</Link>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {categoriesInDepartment(d).filter((c) => !c.canonical).slice(0, 7).map((c) => (
                <li key={c.slug}>
                  <Link to="/$category" params={{ category: c.slug }} className="hover:text-foreground">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="container-page flex flex-wrap gap-x-5 gap-y-2 py-5 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} WiFi Store</span>
          <Link to="/installation-services" className="hover:text-foreground">Installation</Link>
          <Link to="/refund-policy" className="hover:text-foreground">Return & refund policy</Link>
          <Link to="/business-enquiries" className="hover:text-foreground">Business enquiries</Link>
          <Link to="/guides" className="hover:text-foreground">Guides</Link>
          <Link to="/about" className="hover:text-foreground">About WiFi Store</Link>
          <Link to="/compare" className="hover:text-foreground">Compare products</Link>
          <Link to="/collections" className="hover:text-foreground">Collections</Link>
          <Link to="/articles" className="hover:text-foreground">Articles</Link>
          <Link to="/bundles" className="hover:text-foreground">Bundles</Link>
          <Link to="/cctv-builder" className="hover:text-foreground">CCTV builder</Link>
          <Link to="/solar-calculator" className="hover:text-foreground">Solar calculator</Link>
          <a href="https://fast.wifistore.ng" target="_blank" rel="noreferrer" className="hover:text-foreground">Test your speed</a>
          <Link to="/admin" className="hover:text-foreground">Staff</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
