import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: 'Staff sign in | WiFi Store' }, { name: 'description', content: 'Sign in to WiFi Store staff tools.' }, { property: 'og:title', content: 'Staff sign in | WiFi Store' }, { property: 'og:description', content: 'Sign in to WiFi Store staff tools.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' }] }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message); else void nav({ to: "/admin" });
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
      if (error) setMsg(error.message);
      else if (!data.session) setMsg("Check your email to confirm your account, then sign in.");
      else void nav({ to: "/admin" });
    }
    setBusy(false);
  };

  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/admin` });
    if (r.error) { setMsg(r.error.message); return; }
    if (r.redirected) return;
    void nav({ to: "/admin" });
  };

  return (
    <div className="container-page flex justify-center py-16">
      <div className="w-full max-w-sm rounded-xl border bg-card p-6">
        <h1 className="font-display text-2xl font-bold">{mode === "in" ? "Staff sign in" : "Create staff account"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">For the WiFi Store team only.</p>
        <Button variant="outline" className="mt-5 w-full" onClick={google}>Continue with Google</Button>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <div><Label htmlFor="email">Email</Label><Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" /></div>
          <div><Label htmlFor="pw">Password</Label><Input id="pw" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1" /></div>
          <Button type="submit" className="w-full" disabled={busy}>{mode === "in" ? "Sign in" : "Create account"}</Button>
        </form>
        {msg && <p className="mt-3 text-sm">{msg}</p>}
        <button className="mt-4 text-sm underline" onClick={() => setMode(mode === "in" ? "up" : "in")}>{mode === "in" ? "Need an account? Sign up" : "Have an account? Sign in"}</button>
      </div>
    </div>
  );
}
