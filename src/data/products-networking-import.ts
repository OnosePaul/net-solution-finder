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


// Manufacturer-verified facts; source retained internally, not shown as an outbound product link.
// TP-Link SM6110-SR V1/V1.20: https://www.tp-link.com/us/business-networking/omada-accessory-module-cable/sm6110-sr/v1.20/
// Reviewed 2026-11-22. Variant-specific dimensions are intentionally omitted.
const manufacturerVerified: Record<string, { name: string; overview: string; specs: Product["specs"]; beforeYouBuy: string[]; problemSolved?: string; whoFor?: string; useCase?: string; benefit?: string; bestFor?: string[]; notIdealFor?: string[] }> = {
  // Manufacturer sources: https://www.planet.com.tw/en/support/catalogue-download/2024-guide-fiber-optic-network-solutions
  "planet-ft-802s15": {
    bestFor: ["100 Mbps copper-to-fibre links", "Single-mode fibre runs up to 15 km"],
    notIdealFor: ["Gigabit Ethernet or multimode fibre links"],
    benefit: "Extend a 100 Mbps copper Ethernet connection over single-mode fibre for links up to 15 km with compatible equipment.",
    problemSolved: "Bridge a 10/100 Mbps RJ45 Ethernet connection to a 100BASE-FX single-mode fibre link.",
    whoFor: "Network installers connecting compatible Fast Ethernet equipment across buildings or longer fibre runs.",
    useCase: "Convert 10/100BASE-TX copper Ethernet to a 1310 nm, SC-connected 100BASE-FX single-mode fibre link.",
    name: "PLANET FT-802S15 10/100BASE-TX to 100BASE-FX Single-Mode Media Converter",
    overview: "The PLANET FT-802S15 converts a 10/100 Mbps copper Ethernet connection to a 100BASE-FX single-mode fibre connection. Its 1310 nm SC optical interface supports links up to 15 km with suitable fibre and equipment.",
    specs: [
      { label: "Brand", value: "PLANET" }, { label: "Model", value: "FT-802S15" },
      { label: "Type", value: "Ethernet-to-fibre media converter" },
      { label: "Copper port", value: "1 × 10/100BASE-TX RJ45" },
      { label: "Optical interface", value: "100BASE-FX single-mode SC" },
      { label: "Wavelength", value: "1310 nm" },
      { label: "Maximum fibre distance", value: "15 km" },
      { label: "Dimensions", value: "94 × 70 × 26 mm" },
    ],
    beforeYouBuy: ["Confirm that the far-end fibre device supports 100BASE-FX single-mode optics at 1310 nm.", "Match fibre connectors and link budget before installation."],
  },
  // Manufacturer sources: https://www.zyxel.com/global/en/products/switch/gs1900-series
  "zyxel-gs1900-10hp": {
    bestFor: ["PoE+ access points, cameras and phones", "Managed Gigabit networks within a 77 W PoE budget"],
    notIdealFor: ["PoE installations exceeding the 77 W shared budget"],
    benefit: "Connect and power compatible PoE+ devices through eight Gigabit ports, with two SFP uplinks and a shared 77 W PoE budget.",
    problemSolved: "Power compatible network devices and manage their Gigabit connections from one smart switch.",
    whoFor: "Small-business network administrators deploying PoE access points, cameras or IP phones.",
    useCase: "Connect up to eight compatible PoE+ devices, keeping combined draw within 77 W, and use supported Gigabit SFP modules for uplinks.",
    name: "Zyxel GS1900-10HP 8-Port Gigabit Smart Managed PoE+ Switch with 2 SFP Uplinks",
    overview: "The Zyxel GS1900-10HP provides eight Gigabit Ethernet PoE+ ports and two Gigabit SFP uplinks. Its 77 W total PoE budget is designed for compatible access points, IP cameras and VoIP phones. Smart management supports network segmentation and traffic prioritisation.",
    specs: [
      { label: "Brand", value: "Zyxel" }, { label: "Model", value: "GS1900-10HP" },
      { label: "Type", value: "Smart managed PoE+ switch" },
      { label: "Copper ports", value: "8 × Gigabit Ethernet" },
      { label: "Fibre uplinks", value: "2 × 100/1000 Mbps SFP" },
      { label: "PoE standard", value: "IEEE 802.3at PoE+" },
      { label: "PoE budget", value: "77 W total" },
      { label: "Switching capacity", value: "20 Gbps" },
      { label: "Forwarding rate", value: "14.88 Mpps" },
    ],
    beforeYouBuy: ["Add the power requirements of all connected PoE devices; the combined demand must fit the 77 W budget.", "Confirm SFP module compatibility and required uplink speeds before ordering."],
  },
  // Manufacturer source: https://www.tp-link.com/uk/home-networking/3g-4g-router/archer-mr500/
  "tp-link-archer-mr500": {
    bestFor: ["Homes and offices with compatible 4G LTE coverage", "Sharing a mobile-data SIM over Wi-Fi and Ethernet"],
    notIdealFor: ["Locations without supported LTE bands or adequate mobile coverage"],
    benefit: "Share a compatible 4G+ Cat6 SIM data connection over dual-band Wi-Fi and Gigabit Ethernet.",
    problemSolved: "Provide internet access over a compatible 4G mobile network where fixed broadband is unavailable or unsuitable.",
    whoFor: "Homes and small offices using a compatible mobile-data SIM for internet access.",
    useCase: "Insert a supported nano SIM and distribute 4G+ connectivity to local Wi-Fi and wired devices; actual speeds depend on network conditions.",
    name: "TP-Link Archer MR500 4G+ Cat6 AC1200 Dual-Band Gigabit Router",
    overview: "The TP-Link Archer MR500 shares a compatible 4G+ Cat6 mobile-data connection over dual-band Wi-Fi and Gigabit Ethernet. It supports up to 300 Mbps LTE download and 50 Mbps upload under suitable network conditions, with one Gigabit LAN/WAN port and three Gigabit LAN ports.",
    specs: [
      { label: "Brand", value: "TP-Link" }, { label: "Model", value: "Archer MR500" },
      { label: "Type", value: "4G+ Cat6 Wi-Fi router" },
      { label: "LTE category", value: "Cat6, up to 300 Mbps down / 50 Mbps up" },
      { label: "Wi-Fi bands", value: "2.4 GHz and 5 GHz" },
      { label: "Wi-Fi link rates", value: "300 Mbps at 2.4 GHz; 867 Mbps at 5 GHz" },
      { label: "Ethernet ports", value: "1 × Gigabit LAN/WAN; 3 × Gigabit LAN" },
      { label: "SIM slot", value: "Nano SIM" },
      { label: "LTE antennas", value: "2 detachable external antennas" },
      { label: "Dimensions", value: "202 × 141 × 33.6 mm" },
    ],
    beforeYouBuy: ["Check the router variant's supported LTE bands against your mobile operator before purchase.", "LTE and Wi-Fi link rates are theoretical; actual internet speeds depend on coverage, congestion and signal conditions."],
  },
  "tp-link-sm6110-sr": {
    bestFor: ["Compatible 10G/25G short-range fibre uplinks", "Multimode LC network connections"],
    notIdealFor: ["Single-mode fibre or incompatible SFP host ports"],
    name: "TP-Link Omada SM6110-SR 10G/25G SFP28 Multimode Optical Transceiver",
    overview: "The TP-Link Omada SM6110-SR is a short-range 850 nm multimode optical transceiver for compatible 10G and 25G network ports. It uses a duplex LC/UPC connection, supports digital diagnostic monitoring and is hot-swappable. Supported reach depends on the fibre grade and link speed.",
    specs: [
      { label: "Brand", value: "TP-Link" },
      { label: "Model", value: "SM6110-SR" },
      { label: "Type", value: "Optical transceiver" },
      { label: "Form factor", value: "SFP28 (10G/25G)" },
      { label: "Data rates", value: "10.31 Gbps / 25.78 Gbps" },
      { label: "Wavelength", value: "850 nm" },
      { label: "Fibre type", value: "Multimode (50/125 µm or 62.5/125 µm)" },
      { label: "Connector", value: "Duplex LC/UPC" },
      { label: "Maximum link distance", value: "70 m on OM3 or 100 m on OM4 at 25.78 Gbps; 300 m on OM3 at 10.31 Gbps" },
      { label: "Digital diagnostics", value: "DDM supported" },
      { label: "Hot-swappable", value: "Yes" },
      { label: "Power supply", value: "3.3 V" },
    ],
    beforeYouBuy: [
      "Confirm the switch port supports the required 10G or 25G SFP+/SFP28 connection.",
      "Use compatible multimode fibre and a matching optical module at the other end; supported reach varies by OM grade and data rate.",
      "Confirm the supplied hardware revision and host-switch compatibility before payment.",
    ],
  },
};

export const networkingImportProducts: Product[] = networkingImportRows.map((row): Product => {
  const p = buildNetworkingProduct(row);
  const verified = manufacturerVerified[p.slug];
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
    ...base, name: verified?.name ?? name,
    sku: `WS-NET-${p.slug.toUpperCase()}`,
    ...(p.slug === "planet-ft-802s15" ? { image: "https://media.stockinthechannel.com/pic/PuyhPjydh0CLsmg2IKrbYA.c-r.jpg" } : networkingImportImages[p.slug] ? { image: networkingImportImages[p.slug] } : {}),
    countries: [],
    delivery: "Delivery location, cost and lead time are confirmed before payment",
    warranty: "Warranty period and coverage for the exact model must be confirmed before payment",
    benefit: verified?.benefit ?? (verified ? `${p.brand} ${p.model}: 10G/25G multimode optical uplink for compatible network equipment.` : `${p.brand} ${p.model}: ${purpose}`),
    overview: verified?.overview ?? (row[7]?.trim() || `${name}. ${purpose} Confirm the exact hardware revision, region, configuration and included parts before ordering.`),
    ...(g ? { problemSolved: verified?.problemSolved ?? (verified ? "Connect compatible 10G/25G network equipment over short-distance multimode fibre." : g.purpose), whoFor: verified?.whoFor ?? (verified ? "Network engineers and IT teams upgrading compatible switches or servers with 10G/25G short-range fibre links." : "Owners and installers of compatible equipment."), bestFor: verified?.bestFor ?? ["Compatible installations", "Model-matched upgrades"], notIdealFor: verified?.notIdealFor ?? ["Use without checking host-device compatibility"], installation: g.install, useCase: verified?.useCase ?? (verified ? "Use a matched pair of compatible 850 nm multimode transceivers to link SFP+/SFP28 network ports over duplex LC fibre within the supported distance for the selected speed and fibre grade." : `${p.brand} ${p.model} for compatible ${g.kind} installations.`) } : {}),
    beforeYouBuy: verified?.beforeYouBuy ?? [...checks, ...extra],
    specs: verified?.specs ?? p.specs.map((spec) => spec.label === "Type" ? { ...spec, value: kind } : spec),
    voltage: "", users: "", coverage: "", powerBackup: "",
    inBox: ["Exact contents and included accessories are confirmed for this model before payment"],
    tags: [...p.tags, ...(/Omada/i.test(name) ? ["omada", "business"] : [])],
    faqs: verified ? [
      { q: `What speeds does ${p.brand} ${p.model} support?`, a: "It supports 10.31 Gbps and 25.78 Gbps on compatible network ports." },
      { q: `What fibre works with ${p.brand} ${p.model}?`, a: "Use compatible multimode fibre with duplex LC/UPC connectors. Maximum reach depends on the fibre grade and link speed." },
      { q: `Will ${p.brand} ${p.model} work with my switch?`, a: "Check that the switch supports the required SFP+/SFP28 interface and module compatibility before ordering." },
    ] : [
      { q: `What is ${p.brand} ${p.model} used for?`, a: purpose },
      { q: `What should I check before buying ${p.brand} ${p.model}?`, a: [...checks, ...extra].join(" ") },
      { q: `What is included with ${p.brand} ${p.model}?`, a: "Confirm the exact hardware revision, quantity, power supply, licences and accessories with WiFi Store before payment. The listing is not proof that optional parts are included." },
      { q: `Will ${p.brand} ${p.model} work during a power cut?`, a: /cable|antenna|accessory|transceiver/.test(kind) ? "This item does not provide backup power. Any connected powered equipment must have its own suitable backup supply." : "Only when the device and all required network equipment have compatible backup power. Runtime depends on the actual load and backup system; no runtime is guaranteed." },
    ],
  };
});