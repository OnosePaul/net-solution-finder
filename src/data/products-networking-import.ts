import type { Product } from "./catalog";
import { buildNetworkingProduct } from "./products-networking";
import { networkingImportRows } from "./networking-import-catalogue";
import { networkingImportImages } from "./networking-import-images";

const guidance: Record<string, { kind: string; purpose: string; checks: string[]; install: Product["installation"] }> = {
  "media-converters": { kind: "media converter", purpose: "Connect compatible copper and fibre network segments.", checks: ["Match fibre mode, wavelength, connector and supported Ethernet speed at both ends.", "Confirm whether optics and the power adapter are included; this is not an internet modem."], install: "recommended" },
  "kvm-switches": { kind: "KVM device", purpose: "Share compatible keyboard, display and mouse connections between computers.", checks: ["Check whether this exact model is a switch, extender or console and match its display and USB connectors.", "Confirm resolution, refresh rate, computer count and included cables; it does not add Ethernet ports."], install: "optional" },
  "powerline-adapters": { kind: "powerline adapter", purpose: "Extend a compatible network through suitable mains wiring.", checks: ["Needs a compatible adapter at each end; confirm whether this listing is one unit or a kit.", "Performance depends on wiring, circuits and interference. Use wall sockets, not surge strips; link rates are not guaranteed internet speeds."], install: "optional" },
  "ethernet-cables": { kind: "network cable", purpose: "Connect matching wired network ports using the listed cable variant.", checks: ["Confirm the exact length, connector, cable category, shielding and conductor material.", "Outdoor or buried use requires the appropriate jacket rating. Cable category alone does not guarantee network speed."], install: "optional" },
  "sfp-modules": { kind: "network transceiver", purpose: "Provide a compatible optical or copper uplink for network equipment.", checks: ["Match the host port format, vendor support, link speed, connector, fibre mode, wavelength and distance.", "A matching module may be needed at the other end; SFP, SFP+ and QSFP are not automatically interchangeable."], install: "recommended" },
  "network-accessories": { kind: "network accessory", purpose: "Connect, mount or support the matching network or AV equipment.", checks: ["This is the named accessory, not the complete appliance; send the host device model before ordering.", "Confirm connector, generation, power requirements and exact included parts."], install: "optional" },
  "network-tools": { kind: "network installation tool", purpose: "Support installation or testing of compatible network cabling.", checks: ["Confirm the cable type, connectors and functions supported by this exact tool.", "Basic continuity testing is not the same as certification; confirm calibration and accessory requirements."], install: "not needed" },
  "network-antennas": { kind: "network antenna", purpose: "Provide the listed antenna connection for a compatible radio.", checks: ["An antenna needs a matching radio: confirm frequency range, connector, polarity and mounting.", "It does not create internet service; gain is not a guaranteed coverage distance. Outdoor links need a site assessment."], install: "recommended" },
  "power-supplies": { kind: "equipment power supply", purpose: "Power the compatible device using its required electrical input.", checks: ["Match the exact device, output voltage, current, polarity and connector before connecting.", "This is a power supply, not a UPS; it provides no battery backup."], install: "recommended" },
  "fibre-gpon": { kind: "fibre network device", purpose: "Support a compatible fibre network deployment.", checks: ["Confirm network architecture, optical standards, licence and compatible endpoint requirements.", "This does not include internet service; deployment needs a qualified network engineer."], install: "required" },
};

export const networkingImportProducts: Product[] = networkingImportRows.map((row): Product => {
  const p = buildNetworkingProduct(row);
  const g = guidance[p.category];
  const checks = g?.checks ?? p.beforeYouBuy;
  const kind = g?.kind ?? p.specs.find(s => s.label === "Type")?.value ?? "network product";
  const purpose = g?.purpose ?? p.benefit;
  const switches = ["network-switches", "managed-switches", "poe-switches"].includes(p.category);
  const injector = /injector|adapter|splitter|^POE-/i.test(p.name) && p.category === "poe-switches";
  const extra = switches ? [injector
    ? "This is a PoE accessory, not a multi-port switch. Match active/passive PoE, voltage, connector and device power demand."
    : "Confirm port count and speed, managed/unmanaged operation, uplinks and the total PoE budget where applicable."] : [];
  const { stock: _stock, ...base } = p;
  const name = p.name.replace(/,?\s*(?:\d+-Year Limited Hardware Warranty|Limited Lifetime Protection|Enhanced Limited Lifetime Warranty|90-Day.*Warranty).*$/i, "").trim();
  return {
    ...base, name,
    sku: `WS-NET-${p.slug.toUpperCase()}`,
    ...(networkingImportImages[p.slug] ? { image: networkingImportImages[p.slug] } : {}),
    countries: [],
    delivery: "Delivery location, cost and lead time are confirmed before payment",
    warranty: "Warranty period and coverage for the exact model must be confirmed before payment",
    benefit: `${p.brand} ${p.model}: ${purpose}`,
    overview: `${name}. The named features come from the supplied listing; confirm the exact hardware revision, region, configuration and included parts before ordering.`,
    ...(g ? { problemSolved: g.purpose, whoFor: "Owners and installers of compatible equipment.", bestFor: ["Compatible installations", "Model-matched upgrades"], notIdealFor: ["Use without checking host-device compatibility"], installation: g.install, useCase: `${p.brand} ${p.model} for compatible ${g.kind} installations.` } : {}),
    beforeYouBuy: [...checks, ...extra],
    specs: [{ label: "Brand", value: p.brand }, { label: "Model", value: p.model }, { label: "Type", value: kind }],
    voltage: "", users: "", coverage: "", powerBackup: "",
    inBox: ["Exact contents and included accessories are confirmed for this model before payment"],
    tags: [...p.tags, ...(/Omada/i.test(name) ? ["omada", "business"] : [])],
    faqs: [
      { q: `What is ${p.brand} ${p.model} used for?`, a: purpose },
      { q: `What should I check before buying ${p.brand} ${p.model}?`, a: [...checks, ...extra].join(" ") },
      { q: `What is included with ${p.brand} ${p.model}?`, a: "Confirm the exact hardware revision, quantity, power supply, licences and accessories with WiFi Store before payment. The listing is not proof that optional parts are included." },
      { q: `Will ${p.brand} ${p.model} work during a power cut?`, a: /cable|antenna|accessory|transceiver/.test(kind) ? "This item does not provide backup power. Any connected powered equipment must have its own suitable backup supply." : "Only when the device and all required network equipment have compatible backup power. Runtime depends on the actual load and backup system; no runtime is guaranteed." },
    ],
  };
});