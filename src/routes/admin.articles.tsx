import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { slugify, useAdmin } from "@/lib/admin-context";

type Article = Database["public"]["Tables"]["articles"]["Row"];

export const Route = createFileRoute("/admin/articles")({
  head: () => ({ meta: [{ title: 'Articles | WiFi Store staff' }, { name: 'description', content: 'Manage draft and published store articles.' }, { property: 'og:title', content: 'Articles | WiFi Store staff' }, { property: 'og:description', content: 'Manage draft and published store articles.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: ArticlesAdmin,
});

function ArticlesAdmin() {
  const qc = useQueryClient();
  const { isAdmin } = useAdmin();
  const q = useQuery({ queryKey: ["admin", "articles"], queryFn: async () => (await supabase.from("articles").select("*").order("updated_at", { ascending: false })).data ?? [] });
  const [editing, setEditing] = useState<Partial<Article> | null>(null);

  const save = async (a: Partial<Article>, publish?: boolean) => {
    if (!a.title?.trim()) { toast.error("Add a title"); return; }
    const status = publish === undefined ? a.status ?? "draft" : publish ? "published" : "draft";
    const row = { title: a.title.trim(), slug: slugify(a.slug || a.title), summary: a.summary ?? "", body: a.body ?? "", status, published_at: status === "published" ? a.published_at ?? new Date().toISOString() : a.published_at ?? null };
    const res = a.id ? await supabase.from("articles").update(row).eq("id", a.id).select().single() : await supabase.from("articles").insert(row).select().single();
    if (res.error) { toast.error(res.error.message.includes("duplicate") ? "Another article already uses that web address" : res.error.message); return; }
    toast.success(status === "published" ? "Published" : "Saved as draft");
    setEditing(res.data);
    void qc.invalidateQueries({ queryKey: ["admin", "articles"] });
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this article?")) return;
    await supabase.from("articles").delete().eq("id", id);
    setEditing(null);
    void qc.invalidateQueries({ queryKey: ["admin", "articles"] });
  };

  if (editing) return <Editor a={editing} onChange={setEditing} onSave={save} onBack={() => setEditing(null)} onDelete={isAdmin && editing.id ? () => remove(editing.id!) : undefined} />;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Articles</h1>
        <Button onClick={() => setEditing({ status: "draft" })}>Add new</Button>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">Title</th><th className="p-3">Status</th><th className="p-3">Updated</th></tr></thead>
          <tbody>
            {(q.data ?? []).length === 0 && <tr><td colSpan={3} className="p-6 text-center text-muted-foreground">No articles yet — click “Add new”.</td></tr>}
            {(q.data ?? []).map((a) => (
              <tr key={a.id} className="cursor-pointer border-b hover:bg-muted/50" onClick={() => setEditing(a)}>
                <td className="p-3 font-medium">{a.title}<br /><span className="font-normal text-muted-foreground">/articles/{a.slug}</span></td>
                <td className="p-3">{a.status === "published" ? "Published" : "Draft"}</td>
                <td className="p-3">{new Date(a.updated_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Editor({ a, onChange, onSave, onBack, onDelete }: { a: Partial<Article>; onChange: (a: Partial<Article>) => void; onSave: (a: Partial<Article>, publish?: boolean) => void; onBack: () => void; onDelete?: (() => void) | undefined }) {
  return (
    <div>
      <button onClick={onBack} className="text-sm underline">← All articles</button>
      <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_260px]">
        <div className="space-y-3">
          <Input placeholder="Title" value={a.title ?? ""} onChange={(e) => onChange({ ...a, title: e.target.value })} className="h-12 bg-background text-lg font-semibold" />
          <Input placeholder="Short summary (shown in search results and lists)" value={a.summary ?? ""} onChange={(e) => onChange({ ...a, summary: e.target.value })} className="bg-background" />
          <Textarea placeholder={"Write your article…\n\nTips: start a line with ## for a heading, - for a bullet point. Leave a blank line between paragraphs."} value={a.body ?? ""} onChange={(e) => onChange({ ...a, body: e.target.value })} rows={22} className="bg-background font-mono text-sm" />
        </div>
        <aside className="h-fit space-y-3 rounded-xl border bg-card p-4 text-sm">
          <p><strong>Status:</strong> {a.status === "published" ? "Published" : "Draft"}</p>
          <label className="block">Web address<Input value={a.slug ?? slugify(a.title ?? "")} onChange={(e) => onChange({ ...a, slug: e.target.value })} className="mt-1 bg-background" /></label>
          <Button className="w-full" onClick={() => onSave(a, true)}>{a.status === "published" ? "Update" : "Publish"}</Button>
          <Button className="w-full" variant="outline" onClick={() => onSave(a, a.status === "published" ? false : undefined)}>{a.status === "published" ? "Switch to draft" : "Save draft"}</Button>
          {a.status === "published" && a.slug && <a href={`/articles/${a.slug}`} target="_blank" rel="noreferrer" className="block text-center underline">View article</a>}
          {onDelete && <Button className="w-full" variant="ghost" onClick={onDelete}>Delete</Button>}
        </aside>
      </div>
    </div>
  );
}
