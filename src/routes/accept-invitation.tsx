import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/accept-invitation")({
  head: () => ({ meta: [{ title: "Accept staff invitation | WiFi Store" }, { name: "description", content: "Set your password to join the WiFi Store team." }, { property: "og:title", content: "Accept staff invitation | WiFi Store" }, { property: "og:description", content: "Set your password to join the WiFi Store team." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" }] }),
  component: AcceptInvitation,
});

function AcceptInvitation() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("Checking your invitation…");
  useEffect(() => {
    let active = true;
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active && session && (hash.get("type") === "invite" || session.user.invited_at)) { setReady(true); setMessage(""); }
    });
    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      if (session && (hash.get("type") === "invite" || session.user.invited_at)) { setReady(true); setMessage(""); }
      else setMessage("Open the invitation link in your email. If it has expired, ask your admin for a new invitation.");
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password !== confirm) { setMessage("The passwords do not match."); return; }
    setBusy(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) { setMessage("Could not set your password. Please try again or ask your admin for a new invitation."); return; }
      setPassword(""); setConfirm(""); setDone(true); setMessage("");
    } catch { setMessage("Could not set your password. Please try again."); }
    finally { setBusy(false); }
  };
  return <div className="container-page flex justify-center py-16"><div className="w-full max-w-sm rounded-xl border bg-card p-6">
    <h1 className="font-display text-2xl font-bold">{done ? "Your password is set" : "Accept staff invitation"}</h1>
    {done ? <><p className="mt-3 text-sm">Continue to the dashboard to check your assigned staff access.</p><Button asChild className="mt-5 w-full"><Link to="/admin">Open dashboard</Link></Button></> : ready ? <form onSubmit={submit} className="mt-5 space-y-4">
      <div><label htmlFor="invite-password" className="text-sm font-medium">New password</label><Input id="invite-password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
      <div><label htmlFor="invite-confirm" className="text-sm font-medium">Confirm password</label><Input id="invite-confirm" type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div>
      <Button type="submit" disabled={busy} className="w-full">{busy ? "Saving…" : "Set password"}</Button>
    </form> : null}
    {message && <p role="status" className="mt-4 text-sm">{message}</p>}
  </div></div>;
}