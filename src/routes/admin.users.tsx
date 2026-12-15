import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/lib/admin-context";
import { staffAccessError, staffAccessRequest, type StaffRole } from "@/lib/staff-access";
import { inviteStaff } from "@/lib/staff-invitations.functions";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: 'Staff & roles | WiFi Store staff' }, { name: 'description', content: 'Manage staff access and roles.' }, { property: 'og:title', content: 'Staff & roles | WiFi Store staff' }, { property: 'og:description', content: 'Manage staff access and roles.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: UsersAdmin,
});

function UsersAdmin() {
  const { isAdmin } = useAdmin();
  const q = useQuery({ queryKey: ["admin", "staff"], enabled: isAdmin, queryFn: async () => { const { data, error } = await supabase.rpc("list_staff"); if (error) throw error; return data ?? []; } });
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [role, setRole] = useState<StaffRole>("sales");
  const [busy, setBusy] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<StaffRole>("sales");
  const [inviteMessage, setInviteMessage] = useState("");
  const sendInvitation = useServerFn(inviteStaff);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 250);
    return () => clearTimeout(timer);
  }, [search]);
  const accounts = useQuery({
    queryKey: ["admin", "staff-accounts", debouncedSearch],
    enabled: isAdmin && debouncedSearch.length >= 2,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("search_staff_accounts", { _search: debouncedSearch });
      if (error) throw error;
      return data ?? [];
    },
  });

  if (!isAdmin) return <p className="text-sm text-muted-foreground">Only admins can manage staff.</p>;

  const change = async (e: string, r: "sales" | "admin", grant: boolean) => {
    if (busy) return;
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("set_staff_role", staffAccessRequest(e, r, grant));
      if (error) throw error;
      const message = staffAccessError(data);
      if (message) { toast.error(message); return; }
      await q.refetch();
      toast.success(grant ? "Staff added" : "Access removed");
      if (grant) { setEmail(""); setSearch(""); }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save staff access. Please try again.");
    } finally { setBusy(false); }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-bold">Staff & roles</h1>
      <p className="mt-1 text-sm text-muted-foreground"><strong>Admin</strong> can do everything, including managing staff and deleting. <strong>Sales</strong> can handle orders, prices, articles and speed tests, but can't delete or manage staff.</p>
      <form className="mt-6 space-y-4 rounded-lg border bg-card p-4" onSubmit={async (event) => {
        event.preventDefault(); if (busy) return; setBusy(true); setInviteMessage("");
        try {
          const result = await sendInvitation({ data: { email: inviteEmail, role: inviteRole } });
          setInviteMessage(result.message);
          if (result.ok) { setInviteEmail(""); await q.refetch(); }
        } catch { setInviteMessage("Could not send the invitation. Please try again."); }
        finally { setBusy(false); }
      }}>
        <h2 className="font-display text-lg font-semibold">Register new staff</h2>
        <p className="text-sm text-muted-foreground">Enter their email and assign a role. They will receive an invitation to set their own password.</p>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_8rem_auto] sm:items-end">
          <div className="min-w-0"><label htmlFor="invite-email" className="mb-2 block text-sm font-medium">Invitation email</label><Input id="invite-email" type="email" required maxLength={254} disabled={busy} value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} /></div>
          <div><label htmlFor="invite-role" className="mb-2 block text-sm font-medium">Invitation role</label><select id="invite-role" className="h-10 w-full rounded-md border bg-background px-3 text-sm" disabled={busy} value={inviteRole} onChange={(event) => { if (event.target.value === "admin" || event.target.value === "sales") setInviteRole(event.target.value); }}><option value="sales">Sales</option><option value="admin">Admin</option></select></div>
          <Button type="submit" disabled={busy || !inviteEmail}>{busy ? "Saving…" : "Send invitation"}</Button>
        </div>
        {inviteMessage && <p role="status" className="text-sm">{inviteMessage}</p>}
      </form>
      <form className="mt-6 space-y-4 border-b pb-6" onSubmit={(e) => { e.preventDefault(); if (email) void change(email, role, true); }}>
        <h2 className="font-display text-lg font-semibold">Add existing staff</h2>
        <div>
          <label htmlFor="staff-search" className="mb-2 block text-sm font-medium">Search account emails</label>
          <Input id="staff-search" type="search" placeholder="Search by email" value={search} disabled={busy} onChange={(e) => { setSearch(e.target.value); setEmail(""); }} />
        </div>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_8rem_auto] sm:items-end">
          <div className="min-w-0">
            <label htmlFor="staff-email" className="mb-2 block text-sm font-medium">Staff email</label>
            <select id="staff-email" required value={email} disabled={busy || accounts.isFetching || debouncedSearch !== search.trim()} onChange={(e) => setEmail(e.target.value)} className="h-10 w-full min-w-0 rounded-md border bg-background px-3 text-sm">
              <option value="">{accounts.isFetching ? "Searching…" : "Select an email"}</option>
              {debouncedSearch.length >= 2 && debouncedSearch === search.trim() && (accounts.data ?? []).map((account) => <option key={account.user_id} value={account.email}>{account.email}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="staff-role" className="mb-2 block text-sm font-medium">Role</label>
            <select id="staff-role" value={role} disabled={busy} onChange={(e) => { if (e.target.value === "sales" || e.target.value === "admin") setRole(e.target.value); }} className="h-10 w-full rounded-md border bg-background px-3 text-sm"><option value="sales">Sales</option><option value="admin">Admin</option></select>
          </div>
          <Button type="submit" disabled={busy || !email}>{busy ? "Saving…" : "Add staff"}</Button>
        </div>
        {accounts.isError && <p role="alert" className="text-sm text-destructive">Could not load account emails. Please try again.</p>}
        {debouncedSearch.length >= 2 && !accounts.isFetching && !accounts.isError && accounts.data?.length === 0 && <p className="text-sm text-muted-foreground">No matching account. They need to sign in to WiFi Store first.</p>}
      </form>
      <div className="mt-4 overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3" /></tr></thead>
          <tbody>
            {(q.data ?? []).map((s) => (
              <tr key={`${s.user_id}-${s.role}`} className="border-b">
                <td className="p-3">{s.email}</td><td className="p-3 capitalize">{s.role}</td>
                <td className="p-3 text-right"><Button size="sm" variant="ghost" disabled={busy} onClick={() => void change(s.email, s.role, false)}>Remove</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {q.isPending && <p className="mt-3 text-sm text-muted-foreground">Loading staff…</p>}
      {q.isError && <p role="alert" className="mt-3 text-sm text-destructive">Could not load staff. <Button variant="ghost" size="sm" onClick={() => void q.refetch()}>Retry</Button></p>}
      {q.isSuccess && q.data.length === 0 && <p className="mt-3 text-sm text-muted-foreground">No staff added yet.</p>}
    </div>
  );
}
