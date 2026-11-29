import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { productBySlug, type Product } from "@/data/catalog";
import { applyContent, INSTALLATION, sanitizeContent } from "@/lib/product-content";

export const Route = createFileRoute("/admin/product-edit/$slug")({
  head: () => ({ meta: [{ title: "Edit product page | WiFi Store staff" }, { name: "robots", content: "noindex" }] }),
  component: EditProduct,
});

const TEXTS: [keyof Product, string, boolean][] = [
  ["name", "Product name (page heading)", false], ["image", "Photo URL", false], ["videoUrl", "Video URL", false],
  ["benefit", "Headline benefit", true], ["overview", "Overview", true], ["problemSolved", "Problem it solves", true],
  ["whoFor", "Who it's for", true], ["useCase", "Typical use", true], ["users", "Users supported", false],
  ["coverage", "Coverage", false], ["powerBackup", "Power backup", false], ["voltage", "Voltage / power input", false],
  ["warranty", "Warranty", false], ["delivery", "Delivery", false],
];
const LISTS: [keyof Product, string][] = [
  ["bestFor", "Best for"], ["notIdealFor", "Not ideal for"], ["beforeYouBuy", "Before you buy"],
  ["supportedNetworks", "Supported networks"], ["compatibleWith", "Compatible with"], ["inBox", "In the box"],
  ["requiredAccessories", "Required accessories (product links, one per line)"], ["recommendedAccessories", "Recommended accessories (product links)"],
  ["alternatives", "Alternatives (product links)"], ["relatedGuides", "Related guides"], ["tags", "Search tags"],
];

type Draft = Record<string, unknown> & { specs: { label: string; value: string }[]; faqs: { q: string; a: string }[] };
const toDraft = (p: Product): Draft => ({
  ...Object.fromEntries(TEXTS.map(([k]) => [k, (p[k] as string | undefined) ?? ""])),
  ...Object.fromEntries(LISTS.map(([k]) => [k, ((p[k] as string[] | undefined) ?? []).join("\n")])),
  installation: p.installation, specs: p.specs.map((s) => ({ ...s })), faqs: p.faqs.map((f) => ({ ...f })),
});

function EditProduct() {
  const { slug } = Route.useParams();
  const qc = useQueryClient();
  const base = productBySlug(slug);
  const q = useQuery({ queryKey: ["admin", "override", slug], queryFn: async () => (await supabase.from("product_overrides").select("*").eq("slug", slug).maybeSingle()).data });
  const [d, setD] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (base && !q.isLoading) setD(toDraft(applyContent(base, q.data?.content))); }, [base, q.isLoading, q.data]);

  if (!base) return <p>Product not found. <Link to="/admin/products" className="underline">Back to products</Link></p>;
  if (!d) return <p className="text-sm text-muted-foreground">Loading…</p>;
  const set = (k: string, v: unknown) => setD({ ...d, [k]: v });

  const persist = async (content: Record<string, unknown>) => {
    setBusy(true);
    const { error } = await supabase.from("product_overrides").upsert({ slug, content: content as never });
    setBusy(false);
    if (error) { toast.error("Could not save. Please try again."); return; }
    toast.success("Product page saved — it shows on the store now");
    void qc.invalidateQueries({ queryKey: ["admin"] });
    void qc.invalidateQueries({ queryKey: ["product-detail", slug] });
  };
  const save = () => {
    const original = toDraft(base), changed: Record<string, unknown> = {};
    for (const [k] of TEXTS) if (d[k] !== original[k]) changed[k] = d[k];
    for (const [k] of LISTS) if (d[k] !== original[k]) changed[k] = String(d[k]).split("\n").map((x) => x.trim()).filter(Boolean);
    if (d["installation"] !== original["installation"]) changed["installation"] = d["installation"];
    if (JSON.stringify(d.specs) !== JSON.stringify(original.specs)) changed["specs"] = d.specs;
    if (JSON.stringify(d.faqs) !== JSON.stringify(original.faqs)) changed["faqs"] = d.faqs;
    void persist(sanitizeContent(changed));
  };
  const reset = async () => { if (confirm("Remove all page edits and go back to the standard content?")) { await persist({}); setD(toDraft(base)); } };

  return (
    <div className="max-w-3xl">
      <Link to="/admin/products" className="text-sm text-muted-foreground hover:underline">← Products & prices</Link>
      <h1 className="mt-2 font-display text-2xl font-bold">Edit product page</h1>
      <p className="mt-1 text-sm text-muted-foreground">{base.brand} · {base.model} · <Link to="/product/$slug" params={{ slug }} target="_blank" className="underline">View page</Link>. Price and hiding are changed on the products list.</p>

      <Section title="Main details">
        {TEXTS.map(([k, label, long]) => <Field key={k} label={label}>{long ? <Textarea rows={3} value={String(d[k])} onChange={(e) => set(k, e.target.value)} /> : <Input value={String(d[k])} onChange={(e) => set(k, e.target.value)} />}</Field>)}
        <Field label="Installation">
          <select value={String(d["installation"])} onChange={(e) => set("installation", e.target.value)} className="h-9 w-full rounded-md border bg-background px-3 text-sm">{INSTALLATION.map((v) => <option key={v} value={v}>{v}</option>)}</select>
        </Field>
      </Section>

      <Section title="Lists (one item per line)">
        {LISTS.map(([k, label]) => <Field key={k} label={label}><Textarea rows={4} value={String(d[k])} onChange={(e) => set(k, e.target.value)} /></Field>)}
      </Section>

      <Section title="Specifications">
        {d.specs.map((s, i) => (
          <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-2">
            <Input aria-label="Spec name" value={s.label} onChange={(e) => set("specs", d.specs.map((x, j) => j === i ? { ...x, label: e.target.value } : x))} />
            <Input aria-label="Spec value" value={s.value} onChange={(e) => set("specs", d.specs.map((x, j) => j === i ? { ...x, value: e.target.value } : x))} />
            <Button size="icon" variant="ghost" aria-label="Remove spec" onClick={() => set("specs", d.specs.filter((_, j) => j !== i))}><Trash2 className="size-4" /></Button>
          </div>
        ))}
        <Button size="sm" variant="outline" onClick={() => set("specs", [...d.specs, { label: "", value: "" }])}><Plus className="size-4" /> Add spec</Button>
      </Section>

      <Section title="Questions & answers">
        {d.faqs.map((f, i) => (
          <div key={i} className="space-y-2 rounded-lg border p-3">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <Input aria-label="Question" value={f.q} onChange={(e) => set("faqs", d.faqs.map((x, j) => j === i ? { ...x, q: e.target.value } : x))} />
              <Button size="icon" variant="ghost" aria-label="Remove question" onClick={() => set("faqs", d.faqs.filter((_, j) => j !== i))}><Trash2 className="size-4" /></Button>
            </div>
            <Textarea aria-label="Answer" rows={3} value={f.a} onChange={(e) => set("faqs", d.faqs.map((x, j) => j === i ? { ...x, a: e.target.value } : x))} />
          </div>
        ))}
        <Button size="sm" variant="outline" onClick={() => set("faqs", [...d.faqs, { q: "", a: "" }])}><Plus className="size-4" /> Add question</Button>
      </Section>

      <div className="sticky bottom-0 mt-6 flex gap-2 border-t bg-background py-3">
        <Button onClick={save} disabled={busy}>{busy ? "Saving…" : "Save changes"}</Button>
        <Button variant="outline" onClick={reset} disabled={busy}>Reset to standard content</Button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mt-6 space-y-3 rounded-xl border bg-card p-4"><h2 className="font-semibold">{title}</h2>{children}</section>;
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-1 text-sm"><span className="font-medium">{label}</span>{children}</label>;
}
