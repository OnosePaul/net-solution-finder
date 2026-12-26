import { createFileRoute, Link } from "@tanstack/react-router";
import { readAllRows } from "@/lib/paged-read";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { categories, formatNaira, products, type Product } from "@/data/catalog";
import { applyOverrides, removeOverride } from "@/lib/overrides";
import { parseProductPrice } from "@/lib/product-price-edit";

export const Route = createFileRoute("/admin/products")({
  head: () => ({ meta: [{ title: 'Products & prices | WiFi Store staff' }, { name: 'description', content: 'Manage catalogue price and visibility overrides.' }, { property: 'og:title', content: 'Products & prices | WiFi Store staff' }, { property: 'og:description', content: 'Manage catalogue price and visibility overrides.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: ProductsAdmin,
});

const PAGE = 50;

function ProductsAdmin() {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["admin", "overrides"], queryFn: () => readAllRows((from, to) => supabase.from("product_overrides").select("*", { count: "exact" }).order("slug").range(from, to)) });
  const bySlug = useMemo(() => new Map((q.data ?? []).map((o) => [o.slug, o])), [q.data]);
  const [text, setText] = useState("");
  const [cat, setCat] = useState("all");
  const [only, setOnly] = useState("all");
  const [page, setPage] = useState(0);

  const list = useMemo(() => {
    const t = text.toLowerCase();
    return products.filter((p) => (cat === "all" || p.category === cat) && (!t || `${p.name} ${p.brand} ${p.sku} ${p.model}`.toLowerCase().includes(t)) && (only === "all" || (only === "changed" ? bySlug.has(p.slug) : bySlug.get(p.slug)?.hidden)));
  }, [text, cat, only, bySlug]);
  const shown = list.slice(page * PAGE, page * PAGE + PAGE);

  const save = async (p: Product, price: string, hidden: boolean) => {
    let value: number | null;
    try { value = parseProductPrice(price); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Enter a valid price"); return; }
    const hasContent = Object.keys((bySlug.get(p.slug)?.content as object | null) ?? {}).length > 0;
    if (value == null && !hidden && !hasContent) {
      const { error } = await supabase.from("product_overrides").delete().eq("slug", p.slug);
      if (error) { toast.error("Could not save. Please try again."); return; }
      removeOverride(p.slug);
    } else {
      const { error } = await supabase.from("product_overrides").upsert({ slug: p.slug, price: value, hidden });
      if (error) { toast.error(error.message); return; }
      applyOverrides([{ slug: p.slug, price: value, hidden, note: null }]);
    }
    toast.success(`${p.name} saved`);
    void qc.invalidateQueries({ queryKey: ["admin", "overrides"] });
    void qc.invalidateQueries({ queryKey: ["admin", "override", p.slug] });
    void qc.invalidateQueries({ queryKey: ["product-detail", p.slug] });
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Products & prices</h1>
      <p className="mt-1 text-sm text-muted-foreground">Change a price, hide a product, or use Edit page to rewrite any section of its product page — it updates on the store right away. Prices round to the nearest ₦1,000. Clear the price box to go back to the standard price. To change many products at once, use <Link to="/admin/product-import" className="underline">Import & export</Link>.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Input placeholder="Search name, brand, model…" value={text} onChange={(e) => { setText(e.target.value); setPage(0); }} className="h-9 w-64 bg-background" />
        <select value={cat} onChange={(e) => { setCat(e.target.value); setPage(0); }} className="h-9 max-w-56 rounded-md border bg-background px-3 text-sm">
          <option value="all">All categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <select value={only} onChange={(e) => { setOnly(e.target.value); setPage(0); }} className="h-9 rounded-md border bg-background px-3 text-sm">
          <option value="all">All products</option><option value="changed">Changed in dashboard</option><option value="hidden">Hidden</option>
        </select>
        <span className="self-center text-sm text-muted-foreground">{list.length} products</span>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3 w-14">#</th><th className="p-3">Product</th><th className="p-3">Standard price</th><th className="p-3">Dashboard price (₦)</th><th className="p-3">Hidden</th><th className="p-3" /></tr></thead>
          <tbody>{shown.map((p, i) => <Row key={p.slug} p={p} o={bySlug.get(p.slug)} index={page * PAGE + i + 1} onSave={save} />)}</tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center gap-2 text-sm">
        <Button size="sm" variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
        <span>Page {page + 1} of {Math.max(1, Math.ceil(list.length / PAGE))}</span>
        <Button size="sm" variant="outline" disabled={(page + 1) * PAGE >= list.length} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}

function Row({ p, o, index, onSave }: { p: Product; o?: { price: number | null; hidden: boolean } | undefined; index: number; onSave: (p: Product, price: string, hidden: boolean) => void }) {
  const [price, setPrice] = useState(o?.price != null ? String(o.price) : "");
  const [hidden, setHidden] = useState(o?.hidden ?? false);
  const dirty = price !== (o?.price != null ? String(o.price) : "") || hidden !== (o?.hidden ?? false);
  return (
    <tr className="border-b">
      <td className="p-3 tabular-nums text-muted-foreground">{index}</td>
      <td className="p-3"><Link to="/product/$slug" params={{ slug: p.slug }} target="_blank" className="font-medium hover:underline">{p.name}</Link><br /><span className="text-muted-foreground">{p.brand} · {p.model}</span></td>
      <td className="p-3 tabular-nums">{p.quoteOnly ? "On quotation" : formatNaira(p.discountPrice ?? p.price)}</td>
      <td className="p-3"><Input aria-label={`Price for ${p.name}`} type="number" value={price} placeholder="—" onChange={(e) => setPrice(e.target.value)} className="h-8 w-32 bg-background" /></td>
      <td className="p-3"><input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} className="size-4" aria-label={`Hide ${p.name}`} /></td>
      <td className="p-3 whitespace-nowrap"><Button size="sm" variant="outline" asChild className="mr-2"><Link to="/admin/product-edit/$slug" params={{ slug: p.slug }}>Edit page</Link></Button><Button size="sm" disabled={!dirty} onClick={() => onSave(p, price, hidden)}>Save</Button></td>
    </tr>
  );
}
