import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function WaButton({
  message, place, children = "Chat on WhatsApp", size = "default", className,
}: { message: string; place: string; children?: React.ReactNode; size?: "default" | "lg" | "sm"; className?: string }) {
  return (
    <Button asChild size={size} className={cn("bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90", className)}>
      <a href={whatsappLink(message)} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_clicked", { place })}>
        <MessageCircle /> {children}
      </a>
    </Button>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hello WiFi Store, I need help.")}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackEvent("whatsapp_clicked", { place: "floating" })}
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-20 sm:bottom-6 z-40 grid size-12 sm:size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform hover:scale-105"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
