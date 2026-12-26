import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { products } from "@/data/catalog";
import { applyOverrides } from "@/lib/overrides";
import { useAdmin } from "@/lib/admin-context";
import { CSV_COLUMNS, exportCsv, planImport, type ImportPlan, type SavedEdit } from "@/lib/product-csv";

export const Route = createFileRoute("/admin/product-import")({
  head: () => ({ meta: [{ title: "Import & export products | WiFi Store staff" }, { name: "description", content: "Export the product list as a CSV file and import changes back." }, { property: "og:title", content: "Import & export products | WiFi Store staff" }, { property: "og:description", content: "Export the product list as a CSV file and import changes back." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: ProductImport,
});

const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");

function download(csv: string, name: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/** Every saved product setting, read in pages so a long list is never cut short. */
async function readEdits(): Promise<Map<string, SavedEdit>> {
  const rows: SavedEdit[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from("product_overrides").select("slug,price,hidden,note,content,show_price,noindex,redirect_to,stock_status").order("slug").range(from, from + 999);
    if (error) throw new Error("The current product settings could not be loaded. Please try again.");
    rows.push(...data.map((r) => ({ ...r, price: r.price == null ? null : Number(r.price) })));
    if (data.length < 1000) break;
  }
  return new Map(rows.map((r) => [r.slug, r]));
}

function ProductImport() {
  const { session } = useAdmin();
  const qc = useQueryClient();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<"" | "export" | "read" | "save">("");
  const [file, setFile] = useState("");
  const [plan, setPlan] = useState<ImportPlan | null>(null);
  const [failure, setFailure] = useState("");
  const [done, setDone] = useState("");

  const backups = useQuery({
    queryKey: ["admin", "import-backups"],
    queryFn: async () => {
      const { data, error } = await supabase.from("product_import_backups").select("id,created_at,staff_email,file_name,product_count,change_count").order("created_at", { ascending: false }).limit(20);
      if (error) throw new Error("Backups could not be loaded. Please try again.");
      return data;
    },
  });

  const runExport = async () => {
    setBusy("export"); setFailure("");
    try { download(exportCsv(products, await readEdits()), `wifistore-products-${stamp()}.csv`); }
    catch (e) { setFailure(e instanceof Error ? e.message : "The export failed. Please try again."); }
    setBusy("");
  };

  const choose = async (f: File | undefined) => {
    if (!f) return;
    setBusy("read"); setFailure(""); setDone(""); setPlan(null); setFile(f.name);
    try {
      if (f.size > 20_000_000) throw new Error("That file is larger than 20 MB. Please split it into smaller files.");
      setPlan(planImport(await f.text(), products, await readEdits()));
    } catch (e) { setFailure(e instanceof Error ? e.message : "The file could not be read."); }
    if (input.current) input.current.value = "";
    setBusy("");
  };

  const confirm = async () => {
    if (!plan?.changes.length || busy) return;
    setBusy("save"); setFailure("");
    const name = `wifistore-backup-before-import-${stamp()}.csv`;
    // The backup is stored before anything changes; if it cannot be saved, the import does not start.
    const saved = await supabase.from("product_import_backups").insert({ csv: plan.backupCsv, file_name: file, product_count: plan.changes.length, change_count: plan.values, staff_email: session.user.email ?? null });
    if (saved.error) { setFailure("The backup could not be saved, so nothing was changed. Please try again."); setBusy(""); return; }
    download(plan.backupCsv, name);
    let written = 0;
    for (let i = 0; i < plan.changes.length; i += 100) {
      const batch = plan.changes.slice(i, i + 100).map((c) => ({ ...c.next, content: c.next.content as never }));
      const { error } = await supabase.from("product_overrides").upsert(batch);
      if (error) { setFailure(`Saving stopped after ${written} of ${plan.changes.length} products. The rest were not changed. Your backup "${name}" holds the old values: import it to undo.`); break; }
      written += batch.length;
      applyOverrides(batch.map((b) => ({ slug: b.slug, price: b.price, hidden: b.hidden, note: null, show_price: b.show_price, redirect_to: b.redirect_to })));
    }
    if (written === plan.changes.length) { setDone(`${written} ${written === 1 ? "product" : "products"} updated. The old values were saved as "${name}".`); setPlan(null); toast.success("Import saved"); }
    void qc.invalidateQueries({ queryKey: ["admin"] });
    void qc.invalidateQueries({ queryKey: ["product-detail"] });
    void qc.invalidateQueries({ queryKey: ["cart-prices"] });
    setBusy("");
  };

  const fetchBackup = async (id: string, created: string) => {
    const { data, error } = await supabase.from("product_import_backups").select("csv").eq("id", id).maybeSingle();
    if (error || !data) { toast.error("That backup could not be downloaded. Please try again."); return; }
    download(data.csv, `wifistore-backup-${created.slice(0, 16).replace(/[:T]/g, "-")}.csv`);
  };

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-2xl font-bold">Import & export products</h1>
      <p className="mt-1 text-sm text-muted-foreground">Download every product as a spreadsheet file (CSV), edit it, and upload it again. Products are matched on the <strong>id</strong> column, so keep it unchanged.</p>

      <section className="mt-6 rounded-xl border bg-card p-5">
        <h2 className="font-display text-lg font-semibold">1. Export</h2>
        <p className="mt-1 text-sm text-muted-foreground">{products.length.toLocaleString("en-NG")} products with these columns: {CSV_COLUMNS.join(", ")}.</p>
        <Button className="mt-3" onClick={runExport} disabled={busy !== ""}><Download /> {busy === "export" ? "Preparing…" : "Export products (CSV)"}</Button>
      </section>

      <section className="mt-4 rounded-xl border bg-card p-5">
        <h2 className="font-display text-lg font-semibold">2. Import</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Only the rows and columns in your file are updated. Delete the rows and columns you do not want to touch. Products are never added or deleted.</li>
          <li>You can change: name, price, show_price, description, image_url, stock_status, noindex, redirect_to and all the content columns listed above. Brand, category, slug and sku are for reference only.</li>
          <li><strong>show_price</strong> false shows “Request price” and stops online ordering. <strong>noindex</strong> true asks search engines not to list the page. <strong>redirect_to</strong> takes the address (slug) of another product and sends visitors there.</li>
          <li>An empty name, price, description or image_url returns that value to the standard one. stock_status can be in_stock, out_of_stock, on_request or empty.</li>
          <li>For content columns, empty or missing cells keep the current content; n/a hides the row. Separate list items with " | ". Specifications use "Label: Value | Label: Value" and keep the existing Warranty row. Included items appear exactly as entered.</li>
          <li>Nothing is saved until you press Confirm. A backup of the old values is saved first.</li>
        </ul>
        <input ref={input} id="import-file" type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => void choose(e.target.files?.[0])} />
        <Button className="mt-3" variant="outline" disabled={busy !== ""} onClick={() => input.current?.click()}><Upload /> {busy === "read" ? "Checking file…" : "Choose CSV file"}</Button>
        <label htmlFor="import-file" className="sr-only">Product CSV file</label>

        {failure && <p role="alert" className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{failure}</p>}
        {done && <p role="status" className="mt-4 rounded-lg border bg-accent p-3 text-sm">{done}</p>}

        {plan && (
          <div className="mt-5 border-t pt-5" data-testid="import-preview">
            <h3 className="font-display font-semibold">Check before saving: {file}</h3>
            <dl className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border p-3"><dt className="text-xs text-muted-foreground">Rows in file</dt><dd className="font-display text-xl font-bold tabular-nums">{plan.rows}</dd></div>
              <div className="rounded-lg border p-3"><dt className="text-xs text-muted-foreground">Changes to save</dt><dd className="font-display text-xl font-bold tabular-nums" data-testid="change-count">{plan.values}</dd><dd className="text-xs text-muted-foreground">across {plan.changes.length} {plan.changes.length === 1 ? "product" : "products"}</dd></div>
              <div className="rounded-lg border p-3"><dt className="text-xs text-muted-foreground">Errors</dt><dd className={`font-display text-xl font-bold tabular-nums ${plan.errors.length ? "text-destructive" : ""}`} data-testid="error-count">{plan.errors.length}</dd></div>
            </dl>

            {plan.errors.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-semibold">Errors — these rows will not be saved</h4>
                <ul className="mt-2 max-h-60 space-y-1 overflow-y-auto rounded-lg border p-3 text-sm">
                  {plan.errors.slice(0, 200).map((e, i) => <li key={i}><span className="text-muted-foreground">Line {e.line}{e.id ? ` · ${e.id}` : ""}:</span> {e.message}</li>)}
                  {plan.errors.length > 200 && <li className="text-muted-foreground">…and {plan.errors.length - 200} more.</li>}
                </ul>
              </div>
            )}

            {plan.changes.length > 0 ? (
              <div className="mt-4">
                <h4 className="text-sm font-semibold">Changes{plan.changes.length > 100 ? " (first 100 products shown)" : ""}</h4>
                <div className="mt-2 max-h-96 overflow-auto rounded-lg border">
                  <table className="w-full min-w-[36rem] text-sm">
                    <thead><tr className="border-b text-left"><th className="p-2">Product</th><th className="p-2">Column</th><th className="p-2">Now</th><th className="p-2">After import</th></tr></thead>
                    <tbody>
                      {plan.changes.slice(0, 100).flatMap((c) => c.fields.map((f) => (
                        <tr key={`${c.id}-${f.column}`} className="border-b align-top last:border-0">
                          <td className="p-2">{c.name}</td><td className="p-2 font-medium">{f.column}</td>
                          <td className="max-w-48 p-2 break-words text-muted-foreground">{f.before.slice(0, 160) || "—"}</td>
                          <td className="max-w-48 p-2 break-words">{f.after.slice(0, 160) || "—"}</td>
                        </tr>
                      )))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : <p className="mt-4 text-sm text-muted-foreground">This file would not change anything.</p>}

            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={confirm} disabled={!plan.changes.length || busy !== ""}>{busy === "save" ? "Saving…" : `Confirm and save ${plan.values} ${plan.values === 1 ? "change" : "changes"}`}</Button>
              <Button variant="outline" disabled={busy === "save"} onClick={() => setPlan(null)}>Cancel</Button>
            </div>
          </div>
        )}
      </section>

      <section className="mt-4 rounded-xl border bg-card p-5">
        <h2 className="font-display text-lg font-semibold">Backups</h2>
        <p className="mt-1 text-sm text-muted-foreground">The old values from each import, newest first. To undo an import, download its backup and import that file.</p>
        {backups.isError && <p role="alert" className="mt-3 text-sm text-destructive">{backups.error.message}</p>}
        <ul className="mt-3 divide-y text-sm">
          {!backups.isError && (backups.data?.length ?? 0) === 0 && <li className="py-3 text-muted-foreground">{backups.isLoading ? "Loading…" : "No imports yet."}</li>}
          {backups.data?.map((b) => (
            <li key={b.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3" data-testid="backup-entry">
              <span className="min-w-0"><span className="font-medium">{new Date(b.created_at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</span><br /><span className="break-words text-muted-foreground">{b.change_count} {b.change_count === 1 ? "change" : "changes"} to {b.product_count} {b.product_count === 1 ? "product" : "products"} · {b.staff_email ?? "staff"}{b.file_name ? ` · ${b.file_name}` : ""}</span></span>
              <Button size="sm" variant="outline" className="shrink-0" onClick={() => void fetchBackup(b.id, b.created_at)}><Download /> Download</Button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
