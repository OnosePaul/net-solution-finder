import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/lib/admin-context";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: 'Staff & roles | WiFi Store staff' }, { name: 'description', content: 'Manage staff access and roles.' }, { property: 'og:title', content: 'Staff & roles | WiFi Store staff' }, { property: 'og:description', content: 'Manage staff access and roles.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: UsersAdmin,
});

function UsersAdmin() {
  const { isAdmin } = useAdmin();
  const q = useQuery({ queryKey: ["admin", "staff"], enabled: isAdmin, queryFn: async () => { const { data, error } = await supabase.rpc("list_staff"); if (error) throw error; return data ?? []; } });
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"sales" | "admin">("sales");

  if (!isAdmin) return <p className="text-sm text-muted-foreground">Only admins can manage staff.</p>;

  const change = async (e: string, r: "sales" | "admin", grant: boolean) => {
    const { data, error } = await supabase.rpc("set_staff_role", { _email: e, _role: r, _grant: grant });
    if (error) { toast.error(error.message); return; }
    if (data === "no_account") { toast.error("No account with that email yet — ask them to sign up at /auth first."); return; }
    if (data === "self") { toast.error("You can't remove your own admin role."); return; }
    toast.success(grant ? "Access granted" : "Access removed");
    setEmail("");
    void q.refetch();
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-bold">Staff & roles</h1>
      <p className="mt-1 text-sm text-muted-foreground"><strong>Admin</strong> can do everything, including managing staff and deleting. <strong>Sales</strong> can handle orders, prices, articles and speed tests, but can't delete or manage staff.</p>
      <form className="mt-4 flex flex-wrap gap-2 rounded-xl border bg-card p-4" onSubmit={(e) => { e.preventDefault(); void change(email, role, true); }}>
        <Input type="email" required placeholder="Their email (they must sign up first)" value={email} onChange={(e) => setEmail(e.target.value)} className="h-9 flex-1 bg-background" />
        <select value={role} onChange={(e) => setRole(e.target.value as "sales" | "admin")} className="h-9 rounded-md border bg-background px-3 text-sm"><option value="sales">Sales</option><option value="admin">Admin</option></select>
        <Button size="sm" type="submit">Add staff</Button>
      </form>
      <div className="mt-4 rounded-xl border bg-card">
        <table className="w-full text-sm">
          <thead><tr className="border-b text-left"><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3" /></tr></thead>
          <tbody>
            {(q.data ?? []).map((s) => (
              <tr key={`${s.user_id}-${s.role}`} className="border-b">
                <td className="p-3">{s.email}</td><td className="p-3 capitalize">{s.role}</td>
                <td className="p-3 text-right"><Button size="sm" variant="ghost" onClick={() => void change(s.email, s.role, false)}>Remove</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
