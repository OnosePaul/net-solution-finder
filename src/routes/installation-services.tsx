import { createFileRoute } from "@tanstack/react-router";
import { Wrench } from "lucide-react";
import { Crumbs, pageHead } from "@/components/page-bits";
import { EnquiryForm, type Field } from "@/components/enquiry-form";
import { services } from "@/data/site";
import { INSTALLER_NOTICE } from "@/data/catalog";

export const Route = createFileRoute("/installation-services")({
  head: () => pageHead(
    "Installation services — WiFi, CCTV, Starlink and solar in Lagos | WiFi Store",
    "WiFi, office network, Starlink, CCTV, access-control and solar installation, site surveys, troubleshooting and maintenance.",
    "/installation-services",
  ),
  component: Page,
});

const fields: Field[] = [
  { name: "name", label: "Your name", required: true },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true },
  { name: "location", label: "Location (area, city)", required: true },
  { name: "service", label: "Service", type: "select", options: services.map((s) => s.name), required: true },
  { name: "property", label: "Property type", type: "select", options: ["Flat", "House / duplex", "Office", "Shop", "Warehouse", "School", "Hotel", "Church", "Farm", "Other"] },
  { name: "size", label: "Rooms / floors" },
  { name: "users", label: "Number of users", type: "number" },
  { name: "internet", label: "Existing internet service" },
  { name: "date", label: "Preferred date", type: "date" },
  { name: "problem", label: "Main problem", type: "textarea" },
];

function Page() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Installation Services" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Installation & professional services</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Qualified technicians in Lagos today, with more areas to follow. Prices are starting estimates; the final cost is confirmed after we understand the site.</p>
      <p className="mt-3 text-sm text-muted-foreground">{INSTALLER_NOTICE}</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <div key={s.name} className="flex items-start gap-3 rounded-lg border bg-card p-4">
            <Wrench className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.from ? `From ₦${s.from.toLocaleString()}${s.unit ? ` ${s.unit}` : ""}` : "Quoted after survey"}</p>
            </div>
          </div>
        ))}
      </div>
      <h2 className="mt-12 font-display text-2xl font-bold">Request a service</h2>
      <div className="mt-5 max-w-3xl"><EnquiryForm fields={fields} kind="installation request" prefix="INS" /></div>
    </div>
  );
}
