import type { IconKey, Product, ProductLabel } from "./catalog";
import { radioRows } from "./radio-catalogue";
import { maritimeRadioRows } from "./maritime-catalogue";

const DELIVERY = "Delivery timing and supplier availability are confirmed on WhatsApp before payment.";
const CONFIRM = "Exact model version, included accessories, warranty and current availability are confirmed before payment.";

type Template = {
  icon: IconKey; kind: string; benefit: string; problem: string; who: string;
  best: string[]; notFor: string[]; before: string[]; installation: Product["installation"];
  tags: string[]; labels?: ProductLabel[]; coverage: string; networks: string[];
};

const templates: Record<string, Template> = {
  "two-way-radios": {
    icon: "ap", kind: "two-way radio",
    benefit: "Lets teams talk instantly at the push of a button without relying on mobile network coverage.",
    problem: "Phone calls are slow or unreliable for coordinating staff on a site, estate or event.",
    who: "Security teams, estates, events, warehouses, sites and outdoor groups.",
    best: ["Team coordination on one site", "Areas with weak mobile coverage"],
    notFor: ["Long-distance calls between cities", "Replacing a phone line"],
    before: [
      "Real talk range depends on terrain, buildings and antenna height; advertised ranges assume open, unobstructed ground.",
      "Professional radios operate on frequencies that may need a licence and programming from the regulator (NCC in Nigeria).",
      "All radios in a group must share compatible frequency bands and channels; check VHF versus UHF.",
      "Battery life depends on how often you transmit; spare batteries and chargers may be sold separately.",
    ],
    installation: "optional", tags: ["radio", "walkie-talkie", "outdoor"],
    coverage: "Depends on terrain, buildings and antenna height — not the advertised maximum", networks: ["Radio (no SIM needed)"],
  },
  "cb-radios": {
    icon: "ap", kind: "CB radio",
    benefit: "Provides voice communication between vehicles and base stations on citizen-band channels.",
    problem: "Drivers and convoys need to talk while moving, independent of mobile networks.",
    who: "Fleets, convoys, logistics teams and radio hobbyists.",
    best: ["Vehicle-to-vehicle communication", "Convoys and fleet coordination"],
    notFor: ["Private or encrypted conversations", "Use without a suitable antenna"],
    before: [
      "Mobile CB radios need a separately purchased, correctly tuned antenna and a 12 V vehicle power connection.",
      "Range depends heavily on the antenna and terrain; advertised figures assume ideal conditions.",
      "CB channels are shared and not private; check local rules on CB use and licensing with the regulator (NCC in Nigeria).",
      "US-market models may use a channel plan that differs from local allocations.",
    ],
    installation: "recommended", tags: ["radio", "cb", "vehicle"],
    coverage: "Depends on antenna, mounting and terrain", networks: ["CB radio (no SIM needed)"],
  },
  "satellite-phones": {
    icon: "mifi", kind: "satellite phone or satellite phone accessory",
    benefit: "Makes calls and sends messages via satellite where there is no mobile network at all.",
    problem: "Remote sites, oil and gas locations, travel and emergencies leave you without mobile coverage.",
    who: "Remote site teams, NGOs, security operations, expeditions and emergency responders.",
    best: ["Remote locations with no mobile coverage", "Emergency and backup communication"],
    notFor: ["Indoor use — satellite phones need a clear view of the sky", "Everyday calls where mobile coverage exists"],
    before: [
      "Satellite phones need an active airtime plan or SIM from the matching network (Iridium, Thuraya or Inmarsat); airtime is separate.",
      "Calls work outdoors with a clear view of the sky; buildings, dense trees and terrain block the signal.",
      "Check local rules: satellite phones may need type approval or registration, and some countries restrict or ban them.",
      "Accessories such as docks, cradles and chargers only fit the specific handset models named in the listing.",
    ],
    installation: "optional", tags: ["satellite", "phone", "outdoor"], labels: ["Best for business"],
    coverage: "Depends on the satellite network's coverage area and a clear view of the sky", networks: ["Satellite"],
  },
  "marine-radios": {
    icon: "ap", kind: "marine VHF radio",
    benefit: "Provides ship-to-ship and ship-to-shore voice communication on international marine VHF channels, with DSC distress calling on supported models.",
    problem: "Vessels need reliable safety and working communication beyond mobile network coverage at sea.",
    who: "Commercial vessels, offshore support boats, marinas, ports and leisure boat owners.",
    best: ["Vessel safety and working communication", "Ship-to-shore and ship-to-ship calls"],
    notFor: ["Land-based team radio use", "Long-range ocean communication beyond VHF line of sight"],
    before: [
      "Marine VHF range is line of sight and depends on antenna height; handhelds reach far less than fixed radios with a mast antenna.",
      "Operating a marine radio needs a ship station licence and an operator certificate; DSC radios must be programmed with the vessel's MMSI number.",
      "GMDSS and SOLAS vessels must use type-approved equipment — confirm the approval and certificate required by your flag state or NIMASA before ordering.",
      "Fixed radios need a separate marine VHF antenna, cable and 12/24 V DC supply; survival-craft radios use batteries with expiry dates.",
    ],
    installation: "recommended", tags: ["radio", "marine", "vhf", "outdoor"], labels: ["Best for business"],
    coverage: "Line of sight — depends on antenna height and sea conditions", networks: ["Marine VHF (no SIM needed)"],
  },
  "marine-navigation": {
    icon: "tool", kind: "marine navigation instrument",
    benefit: "Measures and displays navigation data on the bridge to support safe vessel operation.",
    problem: "Commercial vessels must carry accurate, compliant navigation instruments.",
    who: "Ship owners, operators and marine engineers fitting or replacing bridge equipment.",
    best: ["Commercial vessel bridge equipment", "Replacing or upgrading compliant instruments"],
    notFor: ["Small leisure boats without a suitable hull fitting", "Self-installation"],
    before: [
      "Bridge instruments are supplied as configured systems; the display, sensor, junction box and cabling are confirmed in the quotation.",
      "Installation needs a qualified marine electronics engineer, and hull sensors may need dry-docking.",
      "Confirm the IMO performance standard and type approval your vessel's class and flag require.",
    ],
    installation: "required", tags: ["marine", "navigation"], labels: ["Best for business", "Requires installation"],
    coverage: "Installed on the vessel", networks: ["N/A"],
  },
  "gps-navigators": {
    icon: "tool", kind: "handheld GPS navigator",
    benefit: "Shows your position and tracks routes using satellite positioning, without needing mobile data.",
    problem: "Field teams, surveyors and travellers need reliable navigation where phones lose signal or battery.",
    who: "Surveyors, field teams, hikers, boaters and outdoor professionals.",
    best: ["Field navigation and waypoint marking", "Areas without mobile data"],
    notFor: ["Two-way communication (unless the model states it)", "Vehicle fleet tracking"],
    before: [
      "Preloaded maps vary by model and region; detailed local maps for Nigeria may need to be loaded separately.",
      "Position accuracy drops under dense tree cover, in deep valleys and near tall buildings.",
      "Check the power source (AA batteries or built-in battery) and whether a cable or mount is included.",
    ],
    installation: "not needed", tags: ["gps", "navigation", "outdoor"],
    coverage: "Works worldwide wherever satellites are visible", networks: ["GPS / GNSS"],
  },
};

const specsFromName = (name: string) => {
  const specs: { label: string; value: string }[] = [];
  const ch = name.match(/(\d+)[- ]?(?:Channel|CH)\b/i);
  const pack = name.match(/\((\d+)\s*Pack\)/i);
  if (ch) specs.push({ label: "Channels stated", value: ch[1]! });
  if (pack) specs.push({ label: "Pack size", value: `${pack[1]} units` });
  if (/UHF\/VHF|VHF\/UHF/i.test(name)) specs.push({ label: "Band", value: "UHF or VHF version — confirm before payment" });
  if (/DMR/i.test(name)) specs.push({ label: "Mode", value: "DMR digital stated in listing" });
  if (/handheld/i.test(name)) specs.push({ label: "Form factor", value: "Handheld" });
  if (/camera/i.test(name)) specs.push({ label: "Camera", value: "Built-in camera stated in listing" });
  if (/compass/i.test(name)) specs.push({ label: "Compass", value: "Stated in listing" });
  if (/altimeter/i.test(name)) specs.push({ label: "Altimeter", value: "Stated in listing" });
  return specs;
};

export const radioProducts: Product[] = [...radioRows, ...maritimeRadioRows].map(([brand, slug, name, model, category, price, quote, box]) => {
  const t = templates[category];
  if (!t) throw new Error(`Missing radio template for ${category}`);
  const labels: ProductLabel[] = [...(t.labels ?? [])];
  if (quote) labels.unshift("Available by quotation");
  if (!quote && price > 500000 && !labels.includes("Best for business")) labels.push("Best for business");
  const priceText = quote ? "available by quotation" : `listed at ₦${price.toLocaleString("en-NG")}`;
  const before = [...t.before, CONFIRM];
  return {
    slug, name, brand, model,
    sku: `WS-RAD-${brand.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase()}-${model.replace(/[^A-Za-z0-9]/g, "").slice(0, 14).toUpperCase()}`,
    category, price, ...(quote ? { quoteOnly: true } : {}),
    warranty: "Manufacturer warranty terms are confirmed for this model before payment.",
    delivery: DELIVERY, countries: ["NG"],
    benefit: t.benefit, problemSolved: t.problem, whoFor: t.who, bestFor: t.best, notIdealFor: t.notFor,
    beforeYouBuy: before, users: "Depends on the group size and model", coverage: t.coverage,
    powerBackup: "Runs on its own battery; confirm battery type and runtime for the exact model",
    supportedNetworks: t.networks, compatibleWith: [], voltage: "Confirm charger and battery specification for the exact model",
    requiredAccessories: [], recommendedAccessories: [], installation: t.installation,
    labels, useCase: `${brand} ${t.kind} for ${t.best[0]?.toLowerCase() ?? "communication"}.`,
    specs: [{ label: "Brand", value: brand }, { label: "Model", value: model }, { label: "Product type", value: t.kind }, ...specsFromName(name)],
    inBox: box && box.length ? box : ["Product and accessories supplied with the confirmed model"], alternatives: [],
    faqs: [
      { q: `How much is the ${name} in Nigeria?`, a: `The ${name} is ${priceText} at WiFi Store. Current availability and the final price are confirmed on WhatsApp before payment.` },
      { q: `What is the ${brand} ${model} used for?`, a: `${t.benefit} It suits ${t.best.join(" and ").toLowerCase()}.` },
      { q: `Does the ${brand} ${model} need professional setup?`, a: t.installation === "recommended" ? "Professional fitting is recommended so the antenna, power and channels are set up correctly." : t.installation === "required" ? "Yes. It must be installed by a qualified technician." : "Most customers can set it up themselves; professional radios may need frequency programming." },
      { q: `What should I check before buying the ${brand} ${model}?`, a: before.join(" ") },
      ...(box && box.length ? [{ q: `What is included in the ${brand} ${model} package?`, a: `The ${name} is supplied as a package containing ${box.join(", ")}. Ask us to confirm the full parts list, approvals and warranty for your vessel before payment.` }] : []),
    ],
    relatedGuides: [], tags: [...t.tags, price > 500000 || quote ? "business" : "home"], icon: t.icon,
    accent: quote || price > 500000 ? 2 : 1,
  };
});
