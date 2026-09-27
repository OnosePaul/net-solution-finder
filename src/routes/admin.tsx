import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Fragment, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { readEvents } from "@/lib/analytics";

type Lead = Database["public"]["Tables"]["leads"]["Row"];
type Status = Database["public"]["Enums"]["lead_status"];

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Sales dashboard | WiFi Store" }, { name: "description", content: "WiFi Store staff dashboard for leads, quotes and orders." }, { property: "og:title", content: "Sales dashboard | WiFi Store" }, { property: "og:description", content: "Staff dashboard." }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

const STATUSES: Status[] = ["new", "contacted", "site_survey_required", "survey_scheduled", "quotation_prepared", "quotation_sent", "awaiting_payment", "approved", "installation_scheduled", "installation_completed", "closed", "cancelled"];
const label = (s: string) => s.replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function Admin() {
  const nav = useNavigate();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [staff, setStaff] = useState<boolean | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [kind, setKind] = useState("all");
  const [status, setStatus] = useState("open");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => data.subscription.unsubscribe();
  }, []);

  const load = async () => {
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", session!.user.id);
    const isStaff = (roles?.length ?? 0) > 0;
    setStaff(isStaff);
    if (!isStaff) return;
    const { data } = await supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(500);
    setLeads(data ?? []);
  };

  useEffect(() => {
    if (session === null) void nav({ to: "/auth" });
    if (session) void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const shown = useMemo(() => leads.filter((l) => (kind === "all" || l.kind === kind) && (status === "all" || (status === "open" ? !["closed", "cancelled"].includes(l.status) : l.status === status))), [leads, kind, status]);
  const due = leads.filter((l) => l.follow_up_at && l.follow_up_at <= new Date().toISOString().slice(0, 10) && !["closed", "cancelled"].includes(l.status));

  const update = async (id: string, patch: Partial<Lead>) => {
    const { data, error } = await supabase.from("leads").update(patch).eq("id", id).select().single();
    if (!error && data) setLeads((ls) => ls.map((l) => (l.id === id ? data : l)));
  };

  if (session === undefined || (session && staff === null)) return <div className="container-page py-16">Loading…</div>;
  if (!session) return null;
  if (!staff)
    return (
      <div className="container-page max-w-lg py-16">
        <h1 className="font-display text-2xl font-bold">No staff access yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">Signed in as {session.user.email}. Ask an admin to add you. If this is a brand-new store with no admin, you can claim the admin role.</p>
        <div className="mt-4 flex gap-2">
          <Button onClick={async () => { const { data } = await supabase.rpc("claim_first_admin"); if (data) void load(); else alert("An admin already exists — ask them for access."); }}>Claim admin (first user only)</Button>
          <Button variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button>
        </div>
      </div>
    );

  const events = readEvents();
  const noResults = Object.entries(events.filter((e) => e["event"] === "search_no_results").reduce<Record<string, number>>((m, e) => { const q = String(e["query"] ?? "").toLowerCase(); m[q] = (m[q] ?? 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 8);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">Sales dashboard</h1>
        <div className="flex items-center gap-3 text-sm"><span className="text-muted-foreground">{session.user.email}</span><Button size="sm" variant="outline" onClick={() => supabase.auth.signOut()}>Sign out</Button></div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        {[["Open leads", leads.filter((l) => !["closed", "cancelled"].includes(l.status)).length], ["High priority", leads.filter((l) => l.priority === "high" && l.status === "new").length], ["Follow-ups due", due.length], ["Orders", leads.filter((l) => l.kind === "order").length]].map(([k, v]) => (
          <div key={k} className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">{k}</p><p className="font-display text-2xl font-bold">{v}</p></div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <select value={kind} onChange={(e) => setKind(e.target.value)} className="h-9 rounded-md border bg-background px-3 text-sm">
          {["all", "quote", "survey", "installation", "order"].map((k) => <option key={k} value={k}>{k === "all" ? "All types" : label(k)}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-9 rounded-md border bg-background px-3 text-sm">
          <option value="open">Open</option><option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        <Button size="sm" variant="ghost" onClick={() => void load()}>Refresh</Button>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">Ref</th><th className="p-3">Type</th><th className="p-3">Customer</th><th className="p-3">Location</th><th className="p-3">Industry</th><th className="p-3">Priority</th><th className="p-3">Status</th><th className="p-3">Rep</th><th className="p-3">Received</th></tr></thead>
          <tbody>
            {shown.length === 0 && <tr><td colSpan={9} className="p-6 text-center text-muted-foreground">No leads here yet.</td></tr>}
            {shown.map((l) => (
              <Fragment key={l.id}>
                <tr className="cursor-pointer border-b hover:bg-muted/50" onClick={() => setOpen(open === l.id ? null : l.id)}>
                  <td className="p-3 font-mono">{l.ref}</td><td className="p-3">{label(l.kind)}</td>
                  <td className="p-3">{l.company || l.name}<br /><span className="text-muted-foreground">{l.phone}</span></td>
                  <td className="p-3">{[l.city, l.country].filter(Boolean).join(", ")}</td><td className="p-3">{l.industry}</td>
                  <td className="p-3">{l.priority === "high" ? <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-xs font-semibold">High</span> : "Normal"}</td>
                  <td className="p-3">{label(l.status)}</td><td className="p-3">{l.assigned_to ?? "—"}</td>
                  <td className="p-3">{new Date(l.created_at).toLocaleDateString()}</td>
                </tr>
                {open === l.id && <tr className="border-b bg-muted/30"><td colSpan={9} className="p-4"><LeadEditor lead={l} onSave={(p) => update(l.id, p)} /></td></tr>}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <h2 className="font-display text-lg font-semibold">Searches with no results (this browser)</h2>
          {noResults.length ? <ul className="mt-2 text-sm">{noResults.map(([q, n]) => <li key={q}>{q} — {n}</li>)}</ul> : <p className="mt-2 text-sm text-muted-foreground">None recorded.</p>}
        </div>
        <div className="rounded-xl border bg-card p-5">
          <h2 className="font-display text-lg font-semibold">Catalogue & content</h2>
          <p className="mt-2 text-sm text-muted-foreground">Products, bundles, solution and industry pages are edited in the site files for now. <Link to="/shop" className="underline">View shop</Link></p>
        </div>
      </div>
    </div>
  );
}

function LeadEditor({ lead, onSave }: { lead: Lead; onSave: (p: Partial<Lead>) => void }) {
  const [s, setS] = useState({ status: lead.status, priority: lead.priority, assigned_to: lead.assigned_to ?? "", follow_up_at: lead.follow_up_at ?? "", estimated_value: lead.estimated_value?.toString() ?? "", notes: lead.notes ?? "" });
  const details = (lead.details ?? {}) as Record<string, string>;
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        {Object.entries(details).filter(([, v]) => v).map(([k, v]) => <div key={k} className="contents"><dt className="text-muted-foreground">{k}</dt><dd className="whitespace-pre-wrap">{v}</dd></div>)}
      </dl>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Status<select value={s.status} onChange={(e) => setS({ ...s, status: e.target.value as Status })} className="mt-1 h-9 w-full rounded-md border bg-background px-2">{STATUSES.map((x) => <option key={x} value={x}>{label(x)}</option>)}</select></label>
        <label className="text-sm">Priority<select value={s.priority} onChange={(e) => setS({ ...s, priority: e.target.value })} className="mt-1 h-9 w-full rounded-md border bg-background px-2"><option value="normal">Normal</option><option value="high">High</option></select></label>
        <label className="text-sm">Assigned rep<Input value={s.assigned_to} onChange={(e) => setS({ ...s, assigned_to: e.target.value })} className="mt-1" /></label>
        <label className="text-sm">Follow-up date<Input type="date" value={s.follow_up_at} onChange={(e) => setS({ ...s, follow_up_at: e.target.value })} className="mt-1" /></label>
        <label className="text-sm">Estimated value (₦)<Input type="number" value={s.estimated_value} onChange={(e) => setS({ ...s, estimated_value: e.target.value })} className="mt-1" /></label>
        <label className="text-sm sm:col-span-2">Notes<Textarea value={s.notes} onChange={(e) => setS({ ...s, notes: e.target.value })} className="mt-1" rows={3} /></label>
        <Button className="sm:col-span-2" onClick={() => onSave({ status: s.status, priority: s.priority, assigned_to: s.assigned_to || null, follow_up_at: s.follow_up_at || null, estimated_value: s.estimated_value ? Number(s.estimated_value) : null, notes: s.notes || null })}>Save</Button>
      </div>
    </div>
  );
}
