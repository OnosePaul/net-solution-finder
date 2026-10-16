import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/components/page-bits";

export const Route = createFileRoute("/refund-policy")({
  head: () =>
    pageHead(
      "Return, Refund & Exchange Policy — WiFi Store",
      "When WiFi Store accepts returns, how to report a defective product within 48 hours of delivery, refunds, replacements, warranty and your consumer rights in Nigeria.",
      "/refund-policy",
    ),
  component: RefundPolicy,
});

const sections: { title: string; body: { text: string; bullets?: string[] }[] }[] = [
  {
    title: "1. Eligibility for returns",
    body: [
      {
        text: "Products purchased from WiFistore.ng are eligible for return only if they are defective, damaged upon delivery, or not functioning as intended. All return requests are subject to inspection and verification.",
      },
    ],
  },
  {
    title: "2. Non-returnable items",
    body: [
      { text: "We do not accept returns or exchanges for the following reasons:", bullets: [
        "Change of mind after purchase.",
        "Incorrect product selection by the customer.",
        "Personal preference or dissatisfaction unrelated to a defect.",
        "Products incompatible with the customer's existing equipment where compatibility was not expressly guaranteed.",
        "Products damaged through misuse, negligence, improper installation, power surges, or unauthorized modifications.",
        "Products with missing accessories, altered serial numbers, or evidence of tampering, unless the issue was present at delivery.",
      ] },
    ],
  },
  {
    title: "3. Reporting defective products",
    body: [
      { text: "Customers should report defective, damaged, or non-functional products within 48 hours of delivery, where reasonably possible. The report should include:", bullets: [
        "Order number or proof of purchase.",
        "Description of the defect or issue.",
        "Clear photographs or videos demonstrating the problem, where applicable.",
        "Product serial number, where available.",
      ] },
      { text: "Reporting after 48 hours does not automatically invalidate applicable warranty rights or statutory consumer protections." },
    ],
  },
  {
    title: "4. Product inspection & verification",
    body: [
      {
        text: "All returned products will undergo inspection to confirm the reported defect. WiFistore.ng reserves the right to troubleshoot, test, or verify the product before approving a return, repair, replacement, or refund, subject to applicable law.",
      },
    ],
  },
  {
    title: "5. Refunds & replacements",
    body: [
      { text: "Where a product is confirmed defective or non-functional, an appropriate remedy will be provided in accordance with applicable consumer protection laws. Depending on the circumstances, this may include:", bullets: [
        "Replacement with the same or an equivalent product.",
        "Repair at no additional cost where appropriate.",
        "Full or partial refund where required or agreed.",
      ] },
      { text: "Approved refunds will be processed through an appropriate payment method within the communicated processing period." },
    ],
  },
  {
    title: "6. Return shipping & delivery costs",
    body: [
      {
        text: "For verified defects or errors attributable to WiFistore.ng, reasonable return shipping costs will be covered as required by applicable law. Customers should contact our support team for return instructions before sending any item.",
      },
    ],
  },
  {
    title: "7. Warranty",
    body: [
      {
        text: "Products covered by manufacturer or supplier warranties remain subject to their applicable warranty terms. This policy does not override valid manufacturer warranties or customers' statutory rights.",
      },
    ],
  },
  {
    title: "8. Special orders & procurement",
    body: [
      {
        text: "Products specially sourced or procured at a customer's request are generally not eligible for cancellation or return due to a change of mind once procurement has commenced. However, defective, incorrectly supplied, or non-functional products remain eligible for applicable remedies.",
      },
    ],
  },
  {
    title: "9. Installation & configuration services",
    body: [
      {
        text: "Installation, configuration, and technical service fees are generally non-refundable once the agreed services have been satisfactorily completed.",
      },
      {
        text: "Where services are not performed with reasonable care and skill or do not meet agreed specifications, customers may be entitled to corrective services or other applicable remedies.",
      },
    ],
  },
  {
    title: "10. Consumer protection",
    body: [
      {
        text: "This policy is subject to the Federal Competition and Consumer Protection Act (FCCPA) and other applicable Nigerian consumer protection laws. Nothing in this policy excludes or restricts rights or remedies that customers are legally entitled to.",
      },
    ],
  },
  {
    title: "11. Contact & return requests",
    body: [
      {
        text: "To request a return or report a defective product, please contact WiFistore.ng customer support through our official website: https://wifistore.ng — or message us on WhatsApp and we will guide you through the steps.",
      },
    ],
  },
];

function RefundPolicy() {
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="font-display text-3xl font-bold md:text-4xl">Return, Refund & Exchange Policy</h1>
      <p className="mt-3 text-muted-foreground">
        At WiFistore.ng, we are committed to supplying quality products that meet our customers' expectations. Please
        review our return, refund, and exchange policy before making a purchase.
      </p>

      <div className="mt-8 space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="font-display text-xl font-bold">{s.title}</h2>
            {s.body.map((p, i) => (
              <div key={i} className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <p>{p.text}</p>
                {p.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5">
                    {p.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}
      </div>

      <p className="mt-10 rounded-lg border bg-card p-4 text-sm">
        <strong className="font-semibold">Important:</strong> All sales are considered final except where a product is
        defective, damaged, incorrectly supplied, or otherwise qualifies for a remedy under applicable law.
      </p>

      <p className="mt-8 text-sm text-muted-foreground">
        Questions about an order? <Link to="/contact" className="font-medium underline underline-offset-4">Contact us</Link> and we'll help.
      </p>
    </div>
  );
}
