import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/installation")({
  head: () => ({
    meta: [
      { title: "WiFi installation & network setup in Lagos | WiFi Store" },
      {
        name: "description",
        content:
          "Request WiFi installation, site survey, configuration, troubleshooting or network expansion. Serving Lagos, with nationwide device delivery.",
      },
      { property: "og:title", content: "WiFi installation & network setup in Lagos | WiFi Store" },
      {
        property: "og:description",
        content: "Site surveys, mounting, cabling and configuration by technicians who plan for real coverage.",
      },
      { property: "og:url", content: "/installation" },
    ],
    links: [{ rel: "canonical", href: "/installation" }],
  }),
  component: InstallationPage,
});

const serviceOptions = [
  "Installation",
  "Configuration",
  "Site survey",
  "Troubleshooting",
  "Relocation",
  "Network expansion",
  "Annual support",
];

function InstallationPage() {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState<string[]>(["Installation"]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    location: "",
    propertyType: "",
    rooms: "",
    users: "",
    provider: "",
    problem: "",
    date: "",
  });

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggleService = (s: string) =>
    setService((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Installation / service request",
      `Services: ${service.join(", ") || "Not specified"}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `WhatsApp: ${form.whatsapp || form.phone}`,
      `Location: ${form.location}`,
      `Property: ${form.propertyType}`,
      `Rooms/floors: ${form.rooms}`,
      `Users: ${form.users}`,
      `Existing internet: ${form.provider}`,
      `Main problem: ${form.problem}`,
      `Preferred date: ${form.date}`,
    ].join("\n");
    trackEvent("installation_request_submitted", { services: service, location: form.location });
    setSent(true);
    window.open(whatsappLink(message), "_blank", "noopener");
  };

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Installation & technical support</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Tell us about your space and the problem. We'll come back with a plan, the equipment list and a
        price. Installation currently covers Lagos; devices ship nationwide.
      </p>

      {sent ? (
        <div className="mt-8 max-w-xl rounded-2xl border bg-card p-8 shadow-card">
          <h2 className="font-display text-xl font-semibold">Request sent</h2>
          <p className="mt-2 text-muted-foreground">
            We've opened WhatsApp with your details — send the message and a technician will reply,
            usually the same day. You can also attach photos or a short video of your space there.
          </p>
          <Button asChild className="mt-5 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
            <a href={whatsappLink("Hello WiFi Store, following up on my service request.")} target="_blank" rel="noreferrer">
              <MessageCircle /> Open WhatsApp
            </a>
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 max-w-3xl space-y-6 rounded-2xl border bg-card p-6 shadow-card">
          <div>
            <Label className="mb-2 block">What do you need?</Label>
            <div className="flex flex-wrap gap-2">
              {serviceOptions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleService(s)}
                  aria-pressed={service.includes(s)}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                    service.includes(s)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "hover:border-primary"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" required value={form.name} onChange={set("name")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone number</Label>
              <Input id="phone" required inputMode="tel" value={form.phone} onChange={set("phone")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp number</Label>
              <Input id="whatsapp" inputMode="tel" value={form.whatsapp} onChange={set("whatsapp")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="location">Location / area</Label>
              <Input id="location" required placeholder="e.g. Yaba, Lagos" value={form.location} onChange={set("location")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="propertyType">Property type</Label>
              <Input id="propertyType" placeholder="Flat, duplex, office, hotel…" value={form.propertyType} onChange={set("propertyType")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rooms">Rooms or floors to cover</Label>
              <Input id="rooms" value={form.rooms} onChange={set("rooms")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="users">Number of users / devices</Label>
              <Input id="users" value={form.users} onChange={set("users")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="provider">Existing internet service</Label>
              <Input id="provider" placeholder="MTN, Airtel, Starlink, fibre, none…" value={form.provider} onChange={set("provider")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="date">Preferred date</Label>
              <Input id="date" type="date" value={form.date} onChange={set("date")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="problem">Main problem</Label>
            <Textarea
              id="problem"
              rows={4}
              required
              placeholder="e.g. WiFi is strong downstairs but unusable in the two upstairs bedrooms."
              value={form.problem}
              onChange={set("problem")}
            />
          </div>

          <p className="text-sm text-muted-foreground">
            Photos or videos of your space help a lot — you can attach them in the WhatsApp chat that
            opens after you submit.
          </p>

          <Button type="submit" size="lg">
            Send request
          </Button>
        </form>
      )}
    </div>
  );
}
