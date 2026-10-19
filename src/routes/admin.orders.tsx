import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment, useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { LEAD_STATUSES, isOpenLead, label, useAdmin } from "@/lib/admin-context";

type Lead = Database["public"]["Tables"]["leads"]["Row"];
type Status = Database["public"]["Enums"]["lead_status"];

export const Route = createFileRoute("/admin/orders")({
  head: () => ({ meta: [{ title: 'Orders & enquiries | WiFi Store staff' }, { name: 'description', content: 'Review and follow up customer orders and enquiries.' }, { property: 'og:title', content: 'Orders & enquiries | WiFi Store staff' }, { property: 'og:description', content: 'Review and follow up customer orders and enquiries.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: Orders,
});

function Orders() {
  const qc = useQueryClient();
  const { isAdmin } = useAdmin();
  const q = useQuery({ queryKey: ["admin", "leads"], queryFn: async () => (await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(1000)).data ?? [] });
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("open");
  const [text, setText] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const leads = q.data ?? [];
  const shown = useMemo(() => leads.filter((l) => (kind === "all" || l.kind === kind) && (status === "all" || (status === "open" ? isOpenLead(l.status) : l.status === status)) && (!text || [l.ref, l.name, l.company, l.phone, l.email, l.city].join(" ").toLowerCase().includes(text.toLowerCase()))), [leads, kind, status, text]);

  const update = async (id: string, patch: Partial<Lead>) => {
    const { error } = await supabase.from("leads").update(patch).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Saved");
    void qc.invalidateQueries({ queryKey: ["admin", "leads"] });
  };
  const remove = async (id: string) => {
    if (!confirm("Delete this record permanently?")) return;
    const { error } = await supabase.from("leads").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setOpen(null);
    void qc.invalidateQueries({ queryKey: ["admin", "leads"] });
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Orders & enquiries</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <Input placeholder="Search ref, name, phone…" value={text} onChange={(e) => setText(e.target.value)} className="h-9 w-56 bg-background" />
        <select value={kind} onChange={(e) => setKind(e.target.value)} className="h-9 rounded-md border bg-background px-3 text-sm">
          {["all", "order", "quote", "survey", "installation"].map((k) => <option key={k} value={k}>{k === "all" ? "All types" : label(k)}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-9 rounded-md border bg-background px-3 text-sm">
          <option value="open">Open</option><option value="all">All statuses</option>
          {LEAD_STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        <Button size="sm" variant="outline" onClick={() => void q.refetch()}>Refresh</Button>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">Ref</th><th className="p-3">Type</th><th className="p-3">Customer</th><th className="p-3">Location</th><th className="p-3">Priority</th><th className="p-3">Status</th><th className="p-3">Rep</th><th className="p-3">Received</th></tr></thead>
          <tbody>
            {q.isLoading && <tr><td colSpan={8} className="p-6 text-center text-muted-foreground">Loading…</td></tr>}
            {!q.isLoading && shown.length === 0 && <tr><td colSpan={8} className="p-6 text-center text-muted-foreground">Nothing here.</td></tr>}
            {shown.map((l) => (
              <Fragment key={l.id}>
                <tr className="cursor-pointer border-b hover:bg-muted/50" onClick={() => setOpen(open === l.id ? null : l.id)}>
                  <td className="p-3 font-mono">{l.ref}</td><td className="p-3">{label(l.kind)}</td>
                  <td className="p-3">{l.company || l.name}<br /><span className="text-muted-foreground">{l.phone}</span></td>
                  <td className="p-3">{[l.city, l.country].filter(Boolean).join(", ")}</td>
                  <td className="p-3">{l.priority === "high" ? <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-semibold">High</span> : "Normal"}</td>
                  <td className="p-3">{label(l.status)}</td><td className="p-3">{l.assigned_to ?? "—"}</td>
                  <td className="p-3">{new Date(l.created_at).toLocaleDateString()}</td>
                </tr>
                {open === l.id && <tr className="border-b bg-muted/30"><td colSpan={8} className="p-4"><LeadEditor lead={l} onSave={(p) => update(l.id, p)} onDelete={isAdmin ? () => remove(l.id) : undefined} /></td></tr>}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LeadEditor({ lead, onSave, onDelete }: { lead: Lead; onSave: (p: Partial<Lead>) => void; onDelete?: (() => void) | undefined }) {
  const [s, setS] = useState({ status: lead.status, priority: lead.priority, assigned_to: lead.assigned_to ?? "", follow_up_at: lead.follow_up_at ?? "", estimated_value: lead.estimated_value?.toString() ?? "", confirmed_revenue: String(lead.confirmed_revenue ?? 0), revenue_confirmed_on: lead.revenue_confirmed_on ?? "", notes: lead.notes ?? "" });
  const details = (lead.details ?? {}) as Record<string, unknown>;
  const phone = (lead.phone ?? "").replace(/\D/g, "").replace(/^0/, "234");
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
          {[["Email", lead.email], ["Service", lead.service], ["Budget", lead.budget], ["Industry", lead.industry], ...Object.entries(details).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)])].filter(([, v]) => v).map(([k, v]) => <div key={String(k)} className="contents"><dt className="text-muted-foreground">{k}</dt><dd className="break-words whitespace-pre-wrap">{String(v)}</dd></div>)}
        </dl>
        {phone && <a className="mt-3 inline-block text-sm underline" target="_blank" rel="noreferrer" href={`https://wa.me/${phone}?text=${encodeURIComponent(`Hello ${lead.name ?? ""}, this is WiFi Store about your request ${lead.ref}.`)}`}>Message on WhatsApp</a>}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Status<select value={s.status} onChange={(e) => setS({ ...s, status: e.target.value as Status })} className="mt-1 h-9 w-full rounded-md border bg-background px-2">{LEAD_STATUSES.map((x) => <option key={x} value={x}>{label(x)}</option>)}</select></label>
        <label className="text-sm">Priority<select value={s.priority} onChange={(e) => setS({ ...s, priority: e.target.value })} className="mt-1 h-9 w-full rounded-md border bg-background px-2"><option value="normal">Normal</option><option value="high">High</option></select></label>
        <label className="text-sm">Assigned to<Input value={s.assigned_to} onChange={(e) => setS({ ...s, assigned_to: e.target.value })} className="mt-1 bg-background" /></label>
        <label className="text-sm">Follow up on<Input type="date" value={s.follow_up_at} onChange={(e) => setS({ ...s, follow_up_at: e.target.value })} className="mt-1 bg-background" /></label>
        <label className="text-sm sm:col-span-2">Estimated value (₦)<Input type="number" value={s.estimated_value} onChange={(e) => setS({ ...s, estimated_value: e.target.value })} className="mt-1 bg-background" /></label>
        <label className="text-sm">Confirmed revenue (₦)<Input type="number" min={0} value={s.confirmed_revenue} onChange={e => setS({ ...s, confirmed_revenue: e.target.value })} className="mt-1 bg-background" /></label>
        <label className="text-sm">Revenue confirmed on<Input type="date" value={s.revenue_confirmed_on} onChange={e => setS({ ...s, revenue_confirmed_on: e.target.value })} className="mt-1 bg-background" /></label>
        <label className="text-sm sm:col-span-2">Notes<Textarea value={s.notes} onChange={(e) => setS({ ...s, notes: e.target.value })} className="mt-1 bg-background" rows={3} /></label>
        <div className="flex gap-2 sm:col-span-2">
          <Button className="flex-1" onClick={() => onSave({ status: s.status, priority: s.priority, assigned_to: s.assigned_to || null, follow_up_at: s.follow_up_at || null, estimated_value: s.estimated_value ? Number(s.estimated_value) : null, confirmed_revenue: Number(s.confirmed_revenue || 0), revenue_confirmed_on: s.revenue_confirmed_on || null, notes: s.notes || null })}>Save</Button>
          {onDelete && <Button variant="outline" onClick={onDelete}>Delete</Button>}
        </div>
      </div>
    </div>
  );
}
