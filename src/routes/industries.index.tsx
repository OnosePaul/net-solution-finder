import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Crumbs, pageHead } from "@/components/page-bits";
import { industries } from "@/data/site";

export const Route = createFileRoute("/industries/")({
  head: () => pageHead(
    "Industry solutions — connectivity, security and power for enterprises | WiFi Store",
    "Networks, surveillance and backup power for telecoms, banks, energy, logistics, retail, hotels, healthcare, schools, construction, farms and NGOs.",
    "/industries",
  ),
  component: Industries,
});

function Industries() {
  return (
    <div className="container-page py-10">
      <Crumbs items={[{ label: "Industries" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Industry solutions</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Connectivity, surveillance and reliable power are operational necessities. We plan, supply and install across one site or many.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((i) => (
          <div key={i.name} className="flex flex-col rounded-xl border bg-card p-5">
            <h2 className="font-display text-lg font-semibold">{i.name}</h2>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{i.scope}</p>
            <div className="mt-4 flex gap-3 text-sm font-medium">
              <Link to="/business-enquiries" className="underline underline-offset-4">Request a quote</Link>
              <Link to="/business-enquiries" className="underline underline-offset-4">Site survey</Link>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Dedicated pages for each industry, with example equipment and project scope, are coming next.</p>
      <Button asChild size="lg" className="mt-6"><Link to="/business-enquiries">Start a business enquiry</Link></Button>
    </div>
  );
}
