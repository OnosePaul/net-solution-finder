import type { Product, IconKey } from "./catalog";
import { buildNetworkingProduct } from "./products-networking";
import { ubiquitiRows, ubiquitiPhotos } from "./ubiquiti-catalogue";

const guidance: Record<string, { icon: IconKey; who: string; best: string[]; limits: string[]; warning: string }> = {
  "access-control": { icon: "lock", who: "Access-control installers and facilities teams.", best: ["Compatible UniFi Access doors and gates"], limits: ["Doors without a matched lock, hub and safe exit arrangement"], warning: "Confirm UniFi Access hub/reader compatibility, lock voltage, door handing and emergency egress. Kits do not automatically include the door lock." },
  "security-accessories": { icon: "sensor", who: "Owners and installers of compatible UniFi Protect systems.", best: ["Extending a compatible Protect system"], limits: ["Use as a standalone camera or recorder"], warning: "This is a system accessory, not a complete camera or recorder. Confirm the exact host, application version and power requirements." },
  "camera-mounts": { icon: "mount", who: "Camera installers and facilities teams.", best: ["Mounting the stated compatible camera"], limits: ["Use as a camera — mounting hardware does not record"], warning: "This is mounting hardware only. Match the stated camera model, ceiling depth, fixing surface and load before ordering." },
  "ip-cameras": { icon: "camera", who: "Homes, businesses and managed premises using UniFi Protect.", best: ["Authorised property monitoring"], limits: ["Use without matching power and recording equipment"], warning: "Confirm UniFi Protect recorder compatibility, storage and the precise PoE standard. Image detail depends on lighting, distance and lens. Follow privacy and surveillance laws." },
  "ptz-cameras": { icon: "camera", who: "Professional CCTV operators and facilities teams.", best: ["Operator-controlled or configured PTZ monitoring"], limits: ["Simultaneous fixed coverage in every direction"], warning: "Confirm Protect compatibility, PoE budget, mounting load and PTZ presets. Moving the camera leaves other directions unwatched; follow privacy and surveillance laws." },
  "wifi-cameras": { icon: "camera", who: "Owners of compatible UniFi Protect systems with WiFi at the camera location.", best: ["App-based property monitoring"], limits: ["Sites without stable WiFi and power"], warning: "WiFi cameras still need power and a compatible Protect recording system. Check signal strength and power accessories; follow privacy and surveillance laws." },
  "video-doorbells": { icon: "doorbell", who: "Homes and managed entrances using UniFi Protect.", best: ["Entrance viewing and two-way audio"], limits: ["Use as a complete door-access system"], warning: "Confirm PoE power, Protect compatibility, chime and mounting. A video doorbell does not automatically operate an electric lock; follow privacy and surveillance laws." },
  "video-intercoms": { icon: "doorbell", who: "Managed buildings using UniFi Access and Protect.", best: ["Integrated entrance management"], limits: ["Unplanned door release without safe egress"], warning: "Confirm Access and Protect integration, lock wiring, power and emergency exit requirements. Privacy and surveillance laws apply." },
  "network-antennas": { icon: "ap", who: "Wireless installers, ISPs and owners of matching radios.", best: ["Antenna upgrades for compatible radios"], limits: ["Standalone WiFi — this is an antenna, not a radio"], warning: "A matching radio is separate. Check frequency, connector, mounting and beam direction; an antenna cannot create an internet service." },
  "phone-accessories": { icon: "monitor", who: "Teams using compatible UniFi Talk phones.", best: ["Extending a matching Talk phone"], limits: ["Standalone telephone service"], warning: "This is a handset accessory. Confirm compatibility with your G3 Touch phone and the exact charging accessories included." },
  "power-supplies": { icon: "power", who: "Network installers and facilities teams.", best: ["Powering voltage-compatible network equipment"], limits: ["Use with an incompatible voltage or battery chemistry"], warning: "EdgePower battery input supports 12 V lead-acid only; the battery is separate. Do not connect lithium or another battery chemistry. Check passive PoE voltage, polarity and total load." },
  "network-accessories": { icon: "cable", who: "Installers and owners of compatible Ubiquiti equipment.", best: ["Matched power or cabling installations"], limits: ["Universal compatibility with every network device"], warning: "Confirm exact host compatibility, power standard, output voltage and cable type. Passive PoE and IEEE PoE are not interchangeable; SmartPower cables provide no battery backup by themselves." },
  "5g-routers": { icon: "router", who: "UniFi users seeking cellular WAN or failover.", best: ["Verified compatible UniFi cellular deployments"], limits: ["Guaranteed Nigerian network compatibility without a band and SIM check"], warning: "This is a 5G cellular modem, not an outdoor WiFi bridge. Confirm regional LTE/5G bands, SIM/eSIM support, carrier approval and compatible UniFi host before purchase; no Nigerian carrier support is assumed." },
  "4g-routers": { icon: "router", who: "Teams needing a compact cellular connection.", best: ["Compatible LTE and mobile deployments"], limits: ["5G service — this model is LTE"], warning: "Confirm the exact regional model, Nigerian LTE bands, SIM compatibility and signal at the installation point. A data plan is separate." },
};

export const ubiquitiProducts: Product[] = ubiquitiRows.map(item => {
  const base = buildNetworkingProduct(["Ubiquiti", item.slug, item.name, item.model, item.category, 0, 1, item.overview]);
  const { stock: _stock, ...rest } = base;
  const g = guidance[item.category];
  const image = ubiquitiPhotos[item.photoIndex];
  const warning = g?.warning ?? (item.category === "sfp-modules"
    ? "Match connector, fibre type, speed and host compatibility at both ends. DAC and AOC cables have fixed lengths; GPON OLT optics are not ordinary Ethernet SFP modules."
    : item.category === "nas-storage"
    ? "Confirm supported drives and whether any disks are included. A NAS is not a tape drive or a Protect NVR. RAID is not a backup; keep an independent copy and use a correctly sized UPS."
    : item.category === "nvrs"
    ? "Confirm Protect camera compatibility, supported drive capacity and included storage. A recorder does not automatically supply camera PoE power. Follow privacy and surveillance laws."
    : item.category === "outdoor-access-points"
    ? "Confirm matching radios, line of sight, regional frequencies and PoE requirements. Distance and throughput depend on alignment, interference and weather; confirm whether a single unit or paired kit is supplied."
    : item.category === "access-points"
    ? "Confirm UniFi Network compatibility and precise PoE requirements. 6 GHz availability is country-dependent and is not assumed for Nigeria. WiFi speed ratings and coverage are not guaranteed real-world results."
    : item.category === "ip-phones"
    ? "Confirm UniFi Talk regional calling support, phone lock status, SIP requirements and power. Nigerian service availability is not assumed."
    : "Confirm exact UniFi/UISP management requirements, port speeds and software version. Non-PoE variants cannot power connected devices; PoE budgets depend on the exact model and power source.");
  const inBox = item.inBox;
  return {
    ...rest, ...(image ? { image } : {}), quoteOnly: true, countries: [],
    sku: `WS-UI-${item.model.toUpperCase()}`,
    warranty: "Warranty terms confirmed for the exact model and region before payment",
    delivery: "Lagos: 1–2 working days; outside Lagos: 3–5 working days after availability is confirmed. Delivery charge varies by location.",
    specs: [{ label: "Model", value: item.model }, ...item.specs], inBox,
    beforeYouBuy: [warning, "Confirm exact package, price and availability before payment."],
    ...(g ? { icon: g.icon, whoFor: g.who, bestFor: g.best, notIdealFor: g.limits, problemSolved: item.overview, useCase: item.overview, installation: "recommended" as const, tags: ["ubiquiti", "unifi", item.category] } : {}),
    faqs: [
      { q: `How much is the ${item.name} in Nigeria?`, a: `A verified selling price has not been supplied for ${item.model}. Request the current price and availability from WiFi Store before payment; this model is quotation-only.` },
      { q: `What is the ${item.model} used for?`, a: item.overview },
      { q: `What should I check before buying the ${item.model}?`, a: warning },
      { q: `What comes with the ${item.model}?`, a: `${inBox.join("; ")}. Confirm the exact package before payment. Installation and separately required equipment are quoted separately.` },
    ],
  };
});