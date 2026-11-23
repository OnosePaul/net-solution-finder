import type { Product } from "./catalog";

// Research: https://www.zterouter.com/product/zte-mf935-4g-lte-mobile-wifi-router-cat4-150mbps-pocket-wifi-hotspot/
// Seller confirms this unit is unlocked and includes an unregistered MTN nano-SIM; warranty remains unconfirmed.
export const zteMf935: Product = {
  slug: "zte-mf935-4g-lte-mifi",
  name: "ZTE MF935 4G LTE Pocket MiFi — 150Mbps",
  brand: "ZTE", model: "MF935", sku: "WS-ZTE-MF935",
  category: "mifi", price: 30000,
  warranty: "Confirm warranty terms before payment",
  delivery: "Delivery estimate confirmed at checkout", countries: ["NG"],
  benefit: "Carry one 4G data connection and share it over Wi-Fi with up to eight devices.",
  overview: "The ZTE MF935 is a pocket-sized, battery-powered mobile hotspot for connecting a phone, laptop or tablet when fixed broadband is unavailable. Use a compatible activated nano-SIM with a data plan, turn on the hotspot and connect your devices to its 2.4GHz Wi-Fi network. This unit is network-unlocked and includes an MTN nano-SIM that must be registered before use. Its LTE Cat 4 rating describes a theoretical network maximum, not a guaranteed Nigerian mobile-data speed.",
  problemSolved: "Share a mobile-data plan with several devices without using your phone as a hotspot.",
  whoFor: "Students, travellers, remote workers and small groups who need portable 4G internet.",
  bestFor: ["Internet on the move", "A laptop and phone sharing one SIM connection", "Short-term backup connectivity"],
  notIdealFor: ["5G connectivity or dual-band Wi-Fi", "Large homes requiring Ethernet or wide coverage", "Locations without usable 4G signal"],
  beforeYouBuy: [
    "This unit is network-unlocked and accepts SIMs from Nigerian mobile operators, subject to coverage and compatible frequency bands.",
    "Check your operator's coverage and supported LTE bands at your location.",
    "An MTN nano-SIM is included but must be registered and activated before use; an active data plan is required. No bonus data is promised.",
    "Battery runtime depends on signal strength, usage and battery condition."
  ],
  users: "Up to 8 connected Wi-Fi devices",
  coverage: "Personal, short-range Wi-Fi hotspot; not a whole-home router",
  powerBackup: "Removable 2,000mAh battery; charge using Micro-USB",
  supportedNetworks: ["Network-unlocked: accepts compatible MTN, Airtel, Glo and 9mobile SIMs; service depends on network coverage and LTE bands"],
  compatibleWith: ["Wi-Fi-enabled smartphones", "Tablets", "Laptops"],
  voltage: "Micro-USB charging",
  requiredAccessories: ["Activated nano-SIM and compatible data plan"],
  recommendedAccessories: [],
  installation: "not needed",
  labels: ["Portable"],
  useCase: "Personal 4G internet sharing for travel, study and temporary workspaces.",
  specs: [
    { label: "Mobile network", value: "LTE Cat 4; 3G fallback" },
    { label: "Maximum LTE speed", value: "150Mbps download / 50Mbps upload (theoretical)" },
    { label: "Wi-Fi", value: "2.4GHz IEEE 802.11b/g/n" },
    { label: "Connections", value: "Up to 8 simultaneous Wi-Fi users" },
    { label: "Battery", value: "Removable 2,000mAh; up to approximately 7 hours depending on use" },
    { label: "SIM", value: "Nano-SIM (4FF)" },
    { label: "Charging", value: "Micro-USB" },
    { label: "LTE FDD bands", value: "B1 / B3 / B7 / B8 / B20 / B28 (published model specification; verify variant)" },
    { label: "LTE TDD bands", value: "B38 / B40 / B41 (published model specification; verify variant)" },
    { label: "Indicators", value: "Network, Wi-Fi and battery LEDs" }
  ],
  inBox: ["ZTE MF935 hotspot", "MTN nano-SIM (registration required)", "Other accessories to be confirmed"],
  alternatives: [],
  faqs: [
    { q: "Is the ZTE MF935 a 5G MiFi?", a: "No. It is a 4G LTE Cat 4 hotspot, with theoretical downloads up to 150Mbps." },
    { q: "How many devices can use the MF935 at once?", a: "The published specification supports up to eight connected Wi-Fi devices." },
    { q: "Does it work with every Nigerian SIM?", a: "This unit is network-unlocked and accepts compatible SIMs from Nigerian operators. Service still depends on local coverage, data-plan activation and frequency-band compatibility." },
    { q: "Does the MF935 need electricity all the time?", a: "No. It uses a removable 2,000mAh battery, although runtime varies with signal, traffic and battery condition." }
  ],
  relatedGuides: [],
  tags: ["zte", "mf935", "mifi", "pocket-wifi", "4g", "lte", "sim", "portable", "users-8"],
  icon: "mifi", accent: 1
};
