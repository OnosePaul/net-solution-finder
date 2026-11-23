import type { Product } from "./catalog";

// Research: https://www.zterouter.com/product/zte-mf935-4g-lte-mobile-wifi-router-cat4-150mbps-pocket-wifi-hotspot/
// Seller confirms this unit is unlocked and includes an unregistered MTN nano-SIM; warranty remains unconfirmed.
export const zteMf935: Product = {
  slug: "zte-mf935-4g-lte-mifi",
  name: "ZTE MF935 4G LTE Pocket MiFi — 150Mbps",
  brand: "ZTE", model: "MF935", sku: "WS-ZTE-MF935",
  category: "mifi", price: 30000,
  image: "/products/zte-mf935-official.png",
  warranty: "Confirm warranty terms before payment",
  delivery: "Delivery estimate confirmed at checkout", countries: ["NG"],
  benefit: "Unlocked 4G pocket MiFi for up to eight Wi-Fi devices, with an MTN nano-SIM included.",
  overview: "The ZTE MF935 is a pocket-sized, battery-powered mobile hotspot for connecting a phone, laptop or tablet when fixed broadband is unavailable. This network-unlocked unit works with compatible Nigerian mobile-network SIMs, including MTN, Airtel, Glo and 9mobile. An MTN nano-SIM is included: register and activate it, then purchase a data plan before using it. Alternatively, insert your own registered, active nano-SIM. Its LTE Cat 4 rating describes a theoretical network maximum, not a guaranteed Nigerian mobile-data speed.",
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
  users: "Up to 8 simultaneous Wi-Fi devices",
  coverage: "Personal, short-range Wi-Fi hotspot; not a whole-home router",
  powerBackup: "Removable 2,000mAh battery; charge using Micro-USB",
  supportedNetworks: ["Network-unlocked: accepts compatible MTN, Airtel, Glo and 9mobile SIMs; service depends on network coverage and LTE bands"],
  compatibleWith: ["Wi-Fi-enabled smartphones", "Tablets", "Laptops"],
  voltage: "Micro-USB charging",
  requiredAccessories: ["Registered, activated nano-SIM (included MTN SIM can be used after registration)", "Active mobile data plan"],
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
    { q: "How many devices can use the MF935 at once?", a: "Up to eight phones, laptops or other Wi-Fi devices can connect at the same time." },
    { q: "Can I use MTN, Airtel, Glo or 9mobile?", a: "Yes. This unit is network-unlocked for compatible SIMs from those operators. Actual connectivity depends on coverage, network bands and an active data plan." },
    { q: "Is an MTN SIM included, and can I use it immediately?", a: "An MTN nano-SIM is included, but it must first be registered and activated. You will also need an active data plan. You may instead use your own registered nano-SIM." },
    { q: "Does the MF935 need electricity all the time?", a: "No. It uses a removable 2,000mAh battery, although runtime varies with signal, traffic and battery condition." }
  ],
  relatedGuides: [],
  tags: ["zte", "mf935", "mifi", "pocket-wifi", "4g", "lte", "sim", "unlocked", "mtn", "airtel", "glo", "9mobile", "portable", "users-8"],
  icon: "mifi", accent: 1
};
