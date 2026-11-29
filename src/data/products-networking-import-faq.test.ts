import { expect, test } from "bun:test";
import { networkingImportProducts } from "./products-networking-import";

for (const slug of ["tp-link-c24", "tp-link-eap115", "tp-link-tl-wa1201", "mikrotik-crs309-1g-8s"]) {
  test(`verified FAQs match the actual product: ${slug}`, () => {
    const p = networkingImportProducts.find(item => item.slug === slug);
    expect(p).toBeDefined();
    if (!p) throw new Error(`Missing product: ${slug}`);
    const firstSpec = p.specs[0];
    if (!firstSpec) throw new Error(`Missing specifications: ${slug}`);
    const answers = p.faqs.map(faq => faq.a).join(" ");
    expect(answers).not.toContain("25.78 Gbps");
    expect(answers).not.toContain("duplex LC/UPC");
    expect(answers).toContain(firstSpec.value);
  });
}
