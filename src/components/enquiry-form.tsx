import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { countries } from "@/data/countries";
import { industries } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { submitLead } from "@/lib/leads";

export type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select"; options?: string[]; required?: boolean };

export const enterpriseFields: Field[] = [
  { name: "company", label: "Company name", required: true },
  { name: "contact", label: "Contact person", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true },
  { name: "country", label: "Country", type: "select", options: countries.map((c) => c.name), required: true },
  { name: "city", label: "City", required: true },
  { name: "industry", label: "Industry", type: "select", options: industries.map((i) => i.name) },
  { name: "service", label: "Request type", type: "select", options: ["Request a quote", "Request site survey", "Speak to a specialist", "Request installation"] },
  { name: "locations", label: "Number of locations", type: "number" },
  { name: "buildings", label: "Number of buildings", type: "number" },
  { name: "users", label: "Number of users", type: "number" },
  { name: "cameras", label: "Number of cameras", type: "number" },
  { name: "coverage", label: "Coverage area (e.g. 2 floors, 3,000 m²)" },
  { name: "timeline", label: "Desired timeline" },
  { name: "budget", label: "Budget range", type: "select", options: ["Under ₦1m", "₦1m–₦5m", "₦5m–₦20m", "₦20m+", "Not sure"] },
  { name: "power", label: "Backup-power requirements", type: "textarea" },
  { name: "existing", label: "Existing infrastructure", type: "textarea" },
];

export function EnquiryForm({ fields, kind, prefix }: { fields: Field[]; kind: string; prefix: string }) {
  const [ref, setRef] = useState<string | null>(null);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const r = `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const lines = fields.map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim() || "—"}`);
    const msg = `Hello WiFi Store — ${kind} ${r}\n\n${lines.join("\n")}\n\nI'll send photos, drawings or documents in this chat.`;
    trackEvent(prefix === "INS" ? "installation_request_submitted" : "quote_requested", { ref: r, country: data.get("country"), industry: data.get("industry") });
    const obj: Record<string, string> = {};
    fields.forEach((f) => { obj[f.name] = String(data.get(f.name) ?? "").trim(); });
    const service = obj["service"] ?? "";
    void submitLead(prefix === "INS" ? "installation" : /survey/i.test(service) ? "survey" : "quote", r, obj);
    setRef(r);
    window.open(whatsappLink(msg), "_blank", "noopener");
  };

  if (ref)
    return (
      <div className="rounded-xl border bg-card p-8">
        <h2 className="font-display text-xl font-semibold">Request {ref} prepared</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your request is saved with our sales team, and we opened WhatsApp with your details. Press send there, and attach any photos, drawings or documents. A specialist will contact you — every quotation is prepared by our team, not generated automatically.
        </p>
        <Button className="mt-5" variant="outline" onClick={() => setRef(null)}>Send another request</Button>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-xl border bg-card p-6 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
          <Label htmlFor={f.name}>{f.label}{f.required && " *"}</Label>
          {f.type === "textarea" ? (
            <Textarea id={f.name} name={f.name} className="mt-1.5" rows={3} />
          ) : f.type === "select" ? (
            <select id={f.name} name={f.name} required={f.required} className="mt-1.5 h-9 w-full rounded-md border bg-background px-3 text-sm">
              <option value="">Select…</option>
              {f.options!.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <Input id={f.name} name={f.name} type={f.type ?? "text"} required={f.required} min={f.type === "number" ? 0 : undefined} className="mt-1.5" />
          )}
        </div>
      ))}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg">Send request via WhatsApp</Button>
        <p className="mt-2 text-xs text-muted-foreground">Uploads: attach photos, drawings or documents in the WhatsApp chat that opens.</p>
      </div>
    </form>
  );
}
