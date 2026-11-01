import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  redirect,
  useLocation,
} from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";
import { isSpeedTestHost } from "@/lib/speed-provider";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/lib/cart";
import { OverridesProvider } from "@/lib/overrides";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { CountryProvider } from "@/lib/country";
import { FloatingWhatsApp } from "@/components/wa-button";
import { trackEvent } from '@/lib/analytics';
import { categories } from '@/data/catalog';
import { SITE_URL } from '@/components/page-bits';

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This page doesn't exist. Try the shop, or search for the device you need.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            Browse shop
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: import("@tanstack/react-router").ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const currentHost = createIsomorphicFn()
  .server(() => getRequestHost())
  .client(() => window.location.host);

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  // fast.wifistore.ng serves only the speed test; any other path goes to the main store.
  beforeLoad: ({ location }) => {
    if (!isSpeedTestHost(currentHost())) return;
    if (location.pathname === "/") return;
    if (location.pathname === "/speed-test") throw redirect({ to: "/" });
    throw redirect({ href: "https://wifistore.ng" + location.href });
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "9ZtVKNtvuaGYL-OecFATyCfRfTt4e5bqWKqgEOiugrE" },
      { property: "og:site_name", content: "WiFi Store" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
    scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'WiFi Store', parentOrganization: { '@type': 'Organization', name: 'Palmer Technologies' }, url: SITE_URL, telephone: '+2349025073903', address: { '@type': 'PostalAddress', streetAddress: '98 Awolowo Way, Ikeja', addressLocality: 'Ikeja', addressRegion: 'Lagos', addressCountry: 'NG' }, contactPoint: { '@type': 'ContactPoint', telephone: '+2349025073903', contactType: 'sales and support' } }) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const { pathname } = useLocation();
  useEffect(() => { trackEvent('page_view', categories.some(c => `/${c.slug}` === pathname) ? { page_type: 'category' } : {}); }, [pathname]);
  if (pathname === "/speed-test" || (pathname === "/" && isSpeedTestHost(currentHost())))
    return (
      <QueryClientProvider client={queryClient}>
        <Outlet />
      </QueryClientProvider>
    );
  if (pathname.startsWith("/admin"))
    return (
      <QueryClientProvider client={queryClient}>
        <OverridesProvider>
          <Outlet />
          <Toaster />
        </OverridesProvider>
      </QueryClientProvider>
    );

  return (
    <QueryClientProvider client={queryClient}>
      <OverridesProvider>
      <CountryProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </main>
          <SiteFooter />
        </div>
        <FloatingWhatsApp />
        <Toaster />
      </CartProvider>
      </CountryProvider>
      </OverridesProvider>
    </QueryClientProvider>
  );
}
