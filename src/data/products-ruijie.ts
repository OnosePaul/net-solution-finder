import type { IconKey, Product } from "./catalog";
import { buildNetworkingProduct } from "./products-networking";
import { ruijieRows } from "./ruijie-catalogue";

const guidance: Record<string, { icon: IconKey; warning: string; who: string; limits: string[] }> = {
  "4g-routers": { icon: "router", who: "Homes and small offices using compatible LTE SIM internet.", warning: "This is a 4G LTE router, not a 5G router. Confirm the exact regional LTE bands, unlocked SIM support and network signal at your address before payment. A SIM and data plan are separate; no Nigerian carrier compatibility or availability is assumed.", limits: ["5G service", "Sites without usable compatible LTE signal"] },
  "access-points": { icon: "ap", who: "Homes, offices, hotels and network installers.", warning: "Confirm the exact Ruijie/Reyee management platform, Ethernet uplink and power requirements. An access point needs an existing router and internet service. Radio ratings are not guaranteed internet speeds; walls and placement affect coverage.", limits: ["Replacing a SIM modem or internet subscription", "Guaranteed whole-building coverage from one AP"] },
  "outdoor-access-points": { icon: "ap", who: "Outdoor WiFi and building-to-building network installers.", warning: "Confirm whether this is an outdoor WiFi AP or a directional bridge. Bridges need compatible equipment at both ends, clear line of sight and correct alignment. Match PoE voltage, weather protection, mounting and regional radio rules.", limits: ["Links obstructed by buildings or trees", "Assuming a single radio includes the second endpoint"] },
  "network-antennas": { icon: "ap", who: "Wireless network engineers using compatible radios.", warning: "This is an antenna, not an access point or internet router. A matching radio is separate. Confirm frequency, connectors, beam angle, mounting and permitted transmission power before installation.", limits: ["Standalone internet or WiFi", "Use with an unmatched radio or frequency"] },
  "sfp-modules": { icon: "fibre", who: "Network engineers connecting compatible switch or router ports.", warning: "Match the host compatibility list, port speed and transceiver type at both ends. Optical modules need the correct fibre and connector; copper RJ45 modules do not use optical fibre. Distance depends on the exact module and cable specification.", limits: ["Ports outside the manufacturer's compatibility list"] },
  "network-accessories": { icon: "power", who: "Installers powering compatible network devices.", warning: "This is a PoE injector, not a network switch or battery backup. Confirm output voltage, IEEE or passive PoE type, Ethernet speed and the powered device's maximum draw. Never treat passive PoE as automatically compatible with IEEE PoE.", limits: ["Battery backup", "Devices requiring a different voltage or PoE standard"] },
  "power-supplies": { icon: "power", who: "Network installers replacing or adding a compatible power supply.", warning: "This is a power supply, not a UPS, inverter or power-distribution board. Confirm the exact host, voltage, connectors, load rating, airflow and mounting. Electrical connection should be performed by a qualified technician.", limits: ["Battery backup", "Use with incompatible equipment"] },
  "wifi-routers": { icon: "router", who: "Homes and small offices with an existing wired internet connection.", warning: "An internet subscription and compatible modem or fibre ONT are separate. This is not a 4G/5G SIM router. Confirm WAN/LAN speeds and WiFi bands; advertised wireless rates are not internet speed or whole-house coverage guarantees.", limits: ["SIM internet without a separate modem", "Guaranteed multi-floor coverage from one unit"] },
  "business-routers": { icon: "router", who: "IT teams managing office, branch and hospitality networks.", warning: "Confirm WAN/LAN port assignment, management requirements and supported software features. Internet lines are separate. Routing, VPN, security and traffic shaping have different throughput limits; any PoE output must match the exact model's budget.", limits: ["Assuming port rate equals VPN throughput", "Use without an existing internet service"] },
  "network-switches": { icon: "switch", who: "Homes and offices adding wired network ports.", warning: "Confirm port count and speed. An unmanaged switch does not replace a router and should not be assumed to support VLAN configuration or PoE. A Gigabit link does not increase the speed of your internet subscription.", limits: ["Routing or wireless internet", "PoE output or advanced management unless explicitly specified"] },
  "managed-switches": { icon: "switch", who: "IT teams building structured office and campus networks.", warning: "Confirm port speeds, uplinks, supported management features and software version. Optics and cables are separate unless confirmed. Non-PoE variants cannot power connected APs or cameras; switching capacity is not internet throughput.", limits: ["Powering PoE devices from a non-PoE port", "Replacing an internet router"] },
  "poe-switches": { icon: "switch", who: "CCTV, office WiFi and industrial network installers.", warning: "Match the exact PoE standard and per-port limit, and size the total PoE budget against every connected device. Confirm uplink speed and power supply. Industrial or outdoor ratings apply only to the exact model and require appropriate enclosure, earthing and installation.", limits: ["Loads exceeding the total PoE budget", "Assuming every port supplies PoE"] },
};

export const ruijieProducts: Product[] = ruijieRows.map(item => {
  const base = buildNetworkingProduct(["Ruijie", item.slug, item.name, item.model, item.category, 0, 1, item.overview]);
  const { stock: _stock, ...rest } = base;
  const g = guidance[item.category] ?? guidance["network-accessories"];
  const warning = [item.warning, g?.warning].filter(Boolean).join(" ");
  const contents = item.inBox.length ? item.inBox : [`${item.model} unit; exact accessory and power-supply package must be confirmed before payment`];
  return {
    ...rest, ...(item.image ? { image: item.image } : {}), quoteOnly: true, countries: [],
    sku: `WS-RG-${item.model.toUpperCase()}`,
    warranty: "Warranty and support terms confirmed for the exact model before payment",
    delivery: "Lagos: 1–2 working days; outside Lagos: 3–5 working days after availability is confirmed. Delivery charge varies by location.",
    specs: [{ label: "Model", value: item.model }, ...item.specs], inBox: contents,
    beforeYouBuy: [warning, "Confirm exact model revision, package, price and availability before payment."],
    icon: g?.icon ?? base.icon, whoFor: g?.who ?? base.whoFor, notIdealFor: g?.limits ?? base.notIdealFor,
    problemSolved: item.overview, useCase: item.overview, tags: ["ruijie", "reyee", item.model.toLowerCase(), item.category],
    installation: item.category === "network-switches" ? "not needed" : item.category === "outdoor-access-points" ? "required" : "recommended",
    faqs: [
      { q: `How much is the ${item.name} in Nigeria?`, a: `A verified selling price has not been supplied for ${item.model}. Request the current price and availability from WiFi Store before payment; this listing is quotation-only.` },
      { q: `What is the ${item.model} used for?`, a: item.overview },
      { q: `What should I check before buying the ${item.model}?`, a: warning },
      { q: `What comes with the ${item.model}?`, a: `${contents.join("; ")}. Confirm the exact package before payment. Installation and any separately required equipment are quoted separately.` },
    ],
  };
});