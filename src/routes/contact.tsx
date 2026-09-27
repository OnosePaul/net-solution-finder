import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact WiFi Store — talk to a network specialist" },
      {
        name: "description",
        content:
          "Message WiFi Store on WhatsApp for device advice, quotes, installation and support anywhere in Nigeria.",
      },
      { property: "og:title", content: "Contact WiFi Store" },
      {
        property: "og:description",
        content: "Talk to a network specialist about your internet problem before you spend money.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="container-page py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Talk to a network specialist</h1>
          <p className="mt-3 text-muted-foreground">
            Describe your space, your current internet service and what keeps failing. We'll tell you
            what will actually fix it — including when the cheaper option is the right one.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-6 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
          >
            <a
              href={whatsappLink("Hello WiFi Store, I need advice on my internet setup.")}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackEvent("whatsapp_clicked", { place: "contact" })}
            >
              <MessageCircle /> Chat on WhatsApp
            </a>
          </Button>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 text-primary" /> {WHATSAPP_DISPLAY} (calls and WhatsApp)
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 text-primary" /> Lagos, Nigeria — installation in Lagos,
              device delivery nationwide
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 text-primary" /> Monday to Saturday, 9am – 6pm
            </li>
          </ul>
        </div>

        <div className="rounded-2xl surface-ink p-8">
          <h2 className="font-display text-xl font-semibold">Before you message</h2>
          <p className="mt-2 text-sm text-ink-muted">
            These four answers let us recommend the right device straight away:
          </p>
          <ol className="mt-4 space-y-3 text-sm">
            {[
              "Is this for a home, an office or outdoors?",
              "What internet do you have now — MTN, Airtel, Glo, 9mobile, Starlink, fibre, or none?",
              "How many rooms or floors need coverage, and how many people connect?",
              "Do you need it to stay on during power cuts?",
            ].map((q) => (
              <li key={q} className="flex gap-3">
                <span className="text-signal">▸</span> {q}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-muted">
            Need a technician on site instead?{" "}
            <Link to="/installation-services" className="font-medium text-signal underline-offset-4 hover:underline">
              Send an installation request
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
