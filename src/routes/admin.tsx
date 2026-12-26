import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Activity, ExternalLink, FileSpreadsheet, FileText, Gauge, History, LayoutDashboard, LogOut, Menu, MessageSquare, Package, ShoppingBag, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { AdminContext } from "@/lib/admin-context";
import logo from "@/assets/wifistore-logo.png.asset.json";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Dashboard | WiFi Store" }, { name: "description", content: "WiFi Store staff dashboard." }, { property: "og:title", content: "Dashboard | WiFi Store" }, { property: "og:description", content: "WiFi Store staff dashboard." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  ssr: false,
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/orders", label: "Orders & enquiries", icon: ShoppingBag },
  { to: "/admin/products", label: "Products & prices", icon: Package },
  { to: "/admin/product-import", label: "Import & export", icon: FileSpreadsheet },
  { to: "/admin/product-history", label: "Product changes", icon: History, adminOnly: true },
  { to: "/admin/articles", label: "Articles", icon: FileText },
  { to: "/admin/ai-conversations", label: "AI conversations", icon: MessageSquare },
  { to: "/admin/seo", label: "SEO & AI discovery", icon: Activity },
  { to: "/admin/speed-tests", label: "Speed tests", icon: Gauge },
  { to: "/admin/users", label: "Staff & roles", icon: Users, adminOnly: true },
] as const;

function AdminLayout() {
  const nav = useNavigate();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [roles, setRoles] = useState<string[] | null>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => data.subscription.unsubscribe();
  }, []);

  const loadRoles = async (s: Session) => {
    const { data } = await supabase.from("user_roles").select("role").eq("user_id", s.user.id);
    setRoles((data ?? []).map((r) => r.role));
  };
  useEffect(() => {
    if (session === null) void nav({ to: "/auth", replace: true });
    if (session) void loadRoles(session);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id, session === null]);

  const signOut = async () => { await supabase.auth.signOut(); void nav({ to: "/auth", replace: true }); };

  if (session === undefined || (session && roles === null)) return <div className="p-10 text-sm text-muted-foreground">Loading dashboard…</div>;
  if (!session) return null;
  if (!roles || roles.length === 0)
    return (
      <div className="mx-auto max-w-lg p-10">
        <h1 className="font-display text-2xl font-bold">No staff access yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">Signed in as {session.user.email}. Ask an admin to add you under Staff & roles. If this is a brand-new store with no admin, you can claim the admin role.</p>
        <div className="mt-4 flex gap-2">
          <Button onClick={async () => { const { data } = await supabase.rpc("claim_first_admin"); if (data) void loadRoles(session); else alert("An admin already exists — ask them for access."); }}>Claim admin (first user only)</Button>
          <Button variant="outline" onClick={signOut}>Sign out</Button>
        </div>
      </div>
    );

  const isAdmin = roles.includes("admin");
  const items = NAV.filter((n) => !("adminOnly" in n) || isAdmin);

  return (
    <AdminContext.Provider value={{ session, roles, isAdmin }}>
      <div className="flex min-h-screen bg-muted/40">
        <aside className={`${menu ? "flex" : "hidden"} fixed inset-y-0 left-0 z-40 w-60 flex-col bg-foreground text-background md:sticky md:top-0 md:flex md:h-screen`}>
          <Link to="/admin" className="flex items-center gap-2 px-4 py-4 font-display font-bold" onClick={() => setMenu(false)}>
            <img src={logo.url} alt="" className="size-7" /> WiFi Store
          </Link>
          <nav className="flex-1 space-y-0.5 px-2">
            {items.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: "exact" in n }} onClick={() => setMenu(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm opacity-80 hover:bg-background/10 hover:opacity-100"
                activeProps={{ className: "bg-primary text-primary-foreground opacity-100" }}>
                <n.icon className="size-4" /> {n.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-1 border-t border-background/15 p-2 text-sm">
            <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-md px-3 py-2 opacity-80 hover:bg-background/10"><ExternalLink className="size-4" /> View store</a>
            <button onClick={signOut} className="flex w-full items-center gap-3 rounded-md px-3 py-2 opacity-80 hover:bg-background/10"><LogOut className="size-4" /> Sign out</button>
          </div>
        </aside>
        {menu && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-foreground/40 md:hidden" onClick={() => setMenu(false)} />}
        <div className="min-w-0 flex-1">
          <header className="flex items-center justify-between gap-3 border-b bg-background px-4 py-3">
            <button className="md:hidden" aria-label="Open menu" onClick={() => setMenu(true)}><Menu className="size-5" /></button>
            <span className="flex items-center gap-2 text-sm text-muted-foreground"><Activity className="size-4" /> {isAdmin ? "Admin" : "Sales"}</span>
            <span className="truncate text-sm">{session.user.email}</span>
          </header>
          <main className="p-4 md:p-8"><Outlet /></main>
        </div>
      </div>
    </AdminContext.Provider>
  );
}
