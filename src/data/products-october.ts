import type { Product } from "./catalog";
import { octoberRows } from "./october-catalogue";
import { octoberImages } from "./october-images";
import { buildNetworkingProduct } from "./products-networking";
import { buildPowerProduct } from "./products-power";

const powerCategories = new Set(["ups-systems", "inverters", "hybrid-inverters", "solar-generators", "solar-panels", "solar-batteries", "lithium-batteries", "portable-power-stations", "rack-pdus", "surge-protection"]);

export const octoberProducts: Product[] = octoberRows.map((row) => {
  const [brand, slug, name, model, category, price, quote] = row;
  const isBattery = category === "solar-batteries" || category === "lithium-batteries";
  const isSolar = ["solar-panels", "solar-generators", "hybrid-inverters"].includes(category);
  const templateCategory = isBattery ? "network-accessories" : category === "solar-panels" ? "network-accessories" : isSolar ? "inverters" : category;
  const templateRow: typeof row = [brand, slug, name, model, templateCategory, price, quote];
  const base = powerCategories.has(category) ? buildPowerProduct(templateRow) : buildNetworkingProduct(templateRow);
  const before = [...base.beforeYouBuy];
  if (isBattery) before.unshift("This is a battery or battery pack, not a complete UPS. Confirm chemistry, voltage, connector and compatibility with the exact supported equipment.", "Usable capacity and runtime depend on load, discharge limits, battery age and configuration.");
  if (isSolar) before.unshift("Solar output and backup runtime are not guaranteed; a qualified installer must survey the site and confirm load, panel placement and electrical protection.");
  if (category === "solar-panels") before.unshift("This is a panel only; a compatible controller, battery or power station and suitable cables are required. Confirm voltage, connectors and mounting.");
  if (/AC650/.test(model)) before.unshift("This is a wireless controller, not an access point. Confirm the supported AP models and licensed AP capacity.");
  if (model === "A10000" || model === "A20000") before.unshift("This is an automatic voltage regulator, not a surge strip or backup battery. Confirm input range, connected load and electrician installation.");
  const use = isBattery ? "Compatible battery storage or replacement" : category === "solar-panels" ? "Solar charging with compatible equipment" : base.useCase;
  const benefit = `${name}. ${isBattery ? "Battery storage for matching equipment." : category === "solar-panels" ? "Solar panel for a compatible charging system." : base.benefit}`;
  const { overview: _overview, stock: _stock, ...details } = base;
  const image = octoberImages[slug];
  if (!image) throw new Error(`Missing imported product photo: ${slug}`);
  return {
    ...details, category, image, benefit,
    countries: [],
    delivery: "Stock, delivery area and installation availability are confirmed on WhatsApp before payment.",
    installation: isSolar ? "required" : base.installation,
    beforeYouBuy: before, useCase: use,
    ...(isBattery || category === "solar-panels" ? { bestFor: [use], notIdealFor: ["Standalone mains backup without matching equipment"], problemSolved: "Your system needs a compatible energy component.", powerBackup: "Depends on the complete system and connected load" } : {}),
    specs: [{ label: "Brand", value: brand }, { label: "Model", value: model }, ...base.specs.filter((s) => s.label !== "Brand" && s.label !== "Model" && s.label !== "Product type")],
    faqs: [
      { q: `How much is the ${name} in Nigeria?`, a: quote ? "Price is available by quotation. Send the exact model and requirements on WhatsApp; price and availability are confirmed before payment." : `The listed price is ₦${price.toLocaleString("en-NG")}. Stock, delivery and the final price are confirmed on WhatsApp before payment.` },
      { q: `What is the ${name} used for?`, a: `${benefit} Recommended use: ${use}.` },
      { q: `What should I check before buying the ${model}?`, a: before.join(" ") },
      { q: `Can WiFi Store deliver and install the ${name}?`, a: "Send your country, city and exact configuration on WhatsApp. Stock, delivery and any required professional installation must be verified before an order is accepted." },
    ],
  };
});