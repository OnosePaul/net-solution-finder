import { createFileRoute, Link } from "@tanstack/react-router";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { products } from "@/data/catalog";
import { useAdmin } from "@/lib/admin-context";
import { fieldLabel, formatValue, historySearchPattern, parseChanges } from "@/lib/product-history";

export const Route = createFileRoute("/admin/product-history")({
  head: () => ({ meta: [{ title: "Product changes | WiFi Store staff" }, { name: "description", content: "See which products staff changed, when and what changed." }, { property: "og:title", content: "Product changes | WiFi Store staff" }, { property: "og:description", content: "See which products staff changed, when and what changed." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: ProductHistory,
});

const PAGE = 25;
const ACTIONS: Record<string, string> = { insert: "First change", update: "Updated", delete: "Reset to original" };

function ProductHistory() {
  const { isAdmin } = useAdmin();
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  useEffect(() => { const t = setTimeout(() => { setSearch(text); setPage(0); }, 300); return () => clearTimeout(t); }, [text]);
  const names = useMemo(() => new Map(products.map((p) => [p.slug, p.name])), []);

  const q = useQuery({
    queryKey: ["admin", "product-history", search, page],
    enabled: isAdmin,
    placeholderData: keepPreviousData,
    queryFn: async () => {
      let req = supabase.from("product_edit_log").select("*", { count: "exact" }).order("created_at", { ascending: false }).order("id").range(page * PAGE, page * PAGE + PAGE - 1);
      const pattern = historySearchPattern(search);
      if (pattern) req = req.or(`slug.ilike.${pattern},staff_email.ilike.${pattern}`);
      const { data, count, error } = await req;
      if (error) throw new Error("The change history could not be loaded. Please try again.");
      return { rows: data ?? [], count: count ?? 0 };
    },
  });

  if (!isAdmin) return <p className="text-sm text-muted-foreground">Only admins can see product changes.</p>;
  const rows = q.data?.rows ?? [];
  const total = q.data?.count ?? 0;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Product changes</h1>
      <p className="mt-1 text-sm text-muted-foreground">Every price, visibility and product page change staff save, newest first, with what it was before and after. Changes made before this page was added are not listed.</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Input aria-label="Search product changes" placeholder="Search product or staff email…" value={text} onChange={(e) => setText(e.target.value)} className="h-9 w-72 max-w-full bg-background" />
        <span className="text-sm text-muted-foreground">{total} {total === 1 ? "change" : "changes"}</span>
      </div>
      {q.isError && <p role="alert" className="mt-4 text-sm text-destructive">{q.error.message}</p>}
      <ul className="mt-4 space-y-3">
        {!q.isError && rows.length === 0 && <li className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">{q.isLoading ? "Loading…" : "No product changes recorded yet."}</li>}
        {rows.map((r) => {
          const changes = parseChanges(r.changes);
          return (
            <li key={r.id} className="rounded-xl border bg-card p-4" data-testid="history-entry">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <Link to="/product/$slug" params={{ slug: r.slug }} target="_blank" className="min-w-0 font-medium hover:underline">{names.get(r.slug) ?? r.slug}</Link>
                <time dateTime={r.created_at} className="text-sm text-muted-foreground">{new Date(r.created_at).toLocaleString()}</time>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{ACTIONS[r.action] ?? r.action} by <span className="font-medium text-foreground">{r.staff_email ?? "Unknown staff"}</span></p>
              <div className="mt-3 space-y-3">
                {changes.map((c) => (
                  <div key={c.field} className="text-sm">
                    <p className="font-medium">{fieldLabel(c.field)}</p>
                    <div className="mt-1 grid gap-2 sm:grid-cols-2">
                      <div className="min-w-0 rounded-md bg-muted p-2"><p className="text-xs text-muted-foreground">Before</p><p className="max-h-40 overflow-auto whitespace-pre-wrap break-words">{formatValue(c.field, c.before)}</p></div>
                      <div className="min-w-0 rounded-md bg-muted p-2"><p className="text-xs text-muted-foreground">After</p><p className="max-h-40 overflow-auto whitespace-pre-wrap break-words">{formatValue(c.field, c.after)}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex items-center gap-2 text-sm">
        <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
        <span>Page {page + 1} of {Math.max(1, Math.ceil(total / PAGE))}</span>
        <Button size="sm" variant="outline" disabled={(page + 1) * PAGE >= total} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}
