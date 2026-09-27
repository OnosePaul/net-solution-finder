import { createFileRoute } from "@tanstack/react-router";
import { Crumbs, pageHead } from "@/components/page-bits";
import { EnquiryForm, enterpriseFields } from "@/components/enquiry-form";

export const Route = createFileRoute("/business-enquiries")({
  head: () => pageHead(
    "Business enquiries — quotes and site surveys | WiFi Store",
    "Request a quotation or site survey for networks, CCTV, access control and solar across one or many sites in Africa.",
    "/business-enquiries",
  ),
  component: Page,
});

function Page() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Business Enquiries" }]} />
      <div className="mt-3 grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">Business enquiries</h1>
          <p className="mt-3 text-muted-foreground">For offices, branches, hotels, schools, warehouses, churches, telecoms and remote sites. Tell us the scope and a specialist will follow up.</p>
          <ol className="mt-6 space-y-3 text-sm">
            {["We review your request and contact you", "Site survey where needed", "Quotation prepared and sent", "Installation scheduled and completed"].map((s, i) => (
              <li key={s} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-signal text-xs font-bold text-signal-foreground">{i + 1}</span>{s}</li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted-foreground">Enquiries from outside Nigeria are welcome; we confirm stock, delivery and installation in your country before quoting.</p>
        </div>
        <EnquiryForm fields={enterpriseFields} kind="business enquiry" prefix="ENT" />
      </div>
    </div>
  );
}
