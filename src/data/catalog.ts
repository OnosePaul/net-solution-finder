import { getOverride } from "@/lib/overrides";
import type { CountryCode } from "./countries";
import { sampleProducts } from "./products";
import { connectivityProducts } from "./products-connectivity";
import { sheetProducts } from "./products-sheet";
import { networkingProducts } from "./products-networking";
import { securityProducts } from "./products-security";
import { powerProducts } from "./products-power";
import { radioProducts } from "./products-radio";
import { reviewedPriceBySlug } from "./price-review";
import { enterpriseUpdates } from "./enterprise-updates";
import { businessImages } from "./business-images";
import { octoberImages } from "./october-images";
import { maritimeImages } from "./maritime-catalogue";
import { octoberProducts } from "./products-october";
import { networkingImportProducts } from "./products-networking-import";
import { mikrotikProducts } from "./products-mikrotik";
import { ubiquitiProducts } from "./products-ubiquiti";
import { ruijieProducts } from "./products-ruijie";
import { verifiedPhotos } from "./verified-photos";
import { marketplaceUsdBySlug } from "./marketplace-prices";
import { applyMarketplacePrice } from "./marketplace-price-rules";
import { deriveCopyPlan } from "./product-copy";

import { sheetPriceBySlug } from "./sheet-catalogue";

/**
 * WiFi Store catalogue — single source of truth until a database backs the store.
 * Products are SAMPLES; replace with the real list and prices.
 */

export type DepartmentId = "networking" | "security" | "power";

export type Department = {
  id: DepartmentId;
  slug: "internet-networking" | "security-surveillance" | "solar-backup-power";
  name: string;
  short: string;
  tagline: string;
  intro: string;
  subgroups: { id: string; name: string }[];
  /** categories owned by another department that also belong here */
  shared: string[];
  notices: string[];
};

export type Category = {
  slug: string;
  name: string;
  dept: DepartmentId;
  sub: string;
  tagline: string;
  /** e.g. /pocket-wifi is the same range as /mifi — canonical points there */
  canonical?: string | undefined;
  facets: FacetSet;
};

export type FacetSet = "router" | "enterprise" | "camera" | "power" | "basic";

export type ProductLabel =
  | "Recommended"
  | "Best value"
  | "Best for home"
  | "Best for business"
  | "Portable"
  | "Requires installation"
  | "Starlink-compatible"
  | "MTN-compatible"
  | "Airtel-compatible"
  | "Solar-compatible"
  | "Enterprise-grade"
  | "Best budget option"
  | "Best for students"
  | "Best for small business"
  | "Best for offices"
  | "Installer favourite"
  | "Premium"
  | "Africa-ready"
  | "Available by quotation"
  | "Compatible with Starlink"
  | "Supports remote monitoring";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced" | "Professional installation recommended";

/** Shown next to every price until supplier pricing is connected. */

export type Product = {
  // general
  slug: string;
  /** Optional manufacturer-style overview shown under the headline benefit. */
  overview?: string;
  /** Optional product photo URL; falls back to the icon tile. */
  image?: string;
  name: string;
  brand: string;
  model: string;
  sku: string;
  category: string;
  alsoIn?: string[];
  videoUrl?: string;
  price: number;
  discountPrice?: number;
  /** enterprise/project items: no retail checkout, sold by quotation */
  quoteOnly?: boolean;
  difficulty?: Difficulty;
  /** Verified quantity when known; omitted when availability must be confirmed. */
  stock?: number;
  warranty: string;
  delivery: string;
  countries: CountryCode[];
  // answers
  benefit: string;
  problemSolved: string;
  whoFor: string;
  bestFor: string[];
  notIdealFor: string[];
  beforeYouBuy: string[];
  users: string;
  coverage: string;
  powerBackup: string;
  // compatibility
  supportedNetworks: string[];
  compatibleWith: string[];
  voltage: string;
  requiredAccessories: string[];
  recommendedAccessories: string[];
  installation: "required" | "recommended" | "optional" | "not needed";
  // commercial
  labels: ProductLabel[];
  useCase: string;
  specs: { label: string; value: string }[];
  inBox: string[];
  alternatives: string[];
  faqs: { q: string; a: string }[];
  relatedGuides: string[];
  tags: string[];
  icon: IconKey;
  accent: 1 | 2 | 3;
};

export type IconKey =
  | "router" | "mifi" | "mesh" | "extender" | "switch" | "ap" | "firewall" | "fibre" | "rack" | "cable"
  | "tool" | "mount" | "camera" | "recorder" | "drive" | "doorbell" | "lock" | "biometric" | "alarm"
  | "sensor" | "monitor" | "inverter" | "battery" | "solar" | "power" | "light" | "breaker";

export const SOLAR_DISCLAIMER =
  "Actual solar performance depends on sunlight, load, battery condition, temperature, cable losses and installation quality.";
export const INSTALLER_NOTICE = "Security products should be installed by qualified technicians.";
export const PRIVACY_NOTICE =
  "Customers must comply with applicable privacy and surveillance laws when monitoring people or property.";

export const departments: Department[] = [
  {
    id: "networking",
    slug: "internet-networking",
    name: "Internet & Networking",
    short: "Internet",
    tagline: "Routers, MiFi, mesh WiFi, Starlink, switches and fibre",
    intro:
      "Get online and spread the connection properly — from one pocket MiFi to access points, switches and fibre for a whole campus.",
    subgroups: [
      { id: "home", name: "Home internet & WiFi" },
      { id: "business", name: "Business networking" },
      { id: "fibre", name: "Fibre, racks & cabling" },
      { id: "starlink", name: "Starlink" },
      { id: "communications", name: "Business communications" },
      { id: "radio", name: "Radios, satellite & GPS" },
    ],
    shared: [],
    notices: [],
  },
  {
    id: "security",
    slug: "security-surveillance",
    name: "Security & Surveillance",
    short: "Security",
    tagline: "CCTV, IP and 4G cameras, recorders, access control and alarms",
    intro:
      "Cameras, recorders, access control and alarms for homes, shops, offices, warehouses and remote sites — sized to what you actually need to see.",
    subgroups: [
      { id: "cameras", name: "Cameras" },
      { id: "recording", name: "Recording & viewing" },
      { id: "access", name: "Access & entry" },
      { id: "alarms", name: "Alarms & sensors" },
      { id: "cctv-acc", name: "CCTV accessories" },
    ],
    shared: ["poe-switches"],
    notices: [INSTALLER_NOTICE, PRIVACY_NOTICE],
  },
  {
    id: "power",
    slug: "solar-backup-power",
    name: "Solar & Backup Power",
    short: "Solar & Power",
    tagline: "Inverters, batteries, solar panels and device UPS",
    intro:
      "Keep internet, cameras and essentials running through outages — from a router mini UPS to a full solar and inverter system.",
    subgroups: [
      { id: "solar", name: "Solar" },
      { id: "storage", name: "Inverters & batteries" },
      { id: "device", name: "Backup for devices" },
      { id: "protection", name: "Protection & distribution" },
    ],
    shared: ["router-ups"],
    notices: [SOLAR_DISCLAIMER],
  },
];

const c = (slug: string, name: string, dept: DepartmentId, sub: string, facets: FacetSet, tagline: string, canonical?: string): Category => ({
  slug, name, dept, sub, facets, tagline, canonical,
});

export const categories: Category[] = [
  // Internet & networking — home
  c("4g-routers", "4G Routers", "networking", "home", "router", "SIM-powered internet for homes and small shops"),
  c("5g-routers", "5G Routers", "networking", "home", "router", "Faster fixed wireless where 5G is live"),
  c("wifi-routers", "WiFi Routers", "networking", "home", "router", "For fibre and wired internet connections"),
  c("mifi", "MiFi & Pocket WiFi", "networking", "home", "router", "Battery-powered internet you carry"),
  c("pocket-wifi", "Pocket WiFi", "networking", "home", "router", "Same range as MiFi — small, portable hotspots", "/mifi"),
  c("usb-modems", "USB Modems", "networking", "home", "router", "Internet for one laptop, no WiFi sharing"),
  c("mesh-wifi", "Mesh WiFi Systems", "networking", "home", "router", "Several units working as one network"),
  c("wifi-extenders", "WiFi Extenders", "networking", "home", "router", "Push WiFi into one or two weak rooms"),
  c("wifi-adapters", "WiFi & USB Adapters", "networking", "home", "basic", "Add or upgrade WiFi on a computer"),
  c("smart-accessories", "Smart Accessories", "networking", "home", "basic", "Smartwatches and earbuds"),
  c("router-ups", "Router UPS Systems", "networking", "home", "power", "Keep the router on during outages"),
  // business
  c("access-points", "Wireless Access Points", "networking", "business", "enterprise", "Ceiling and wall WiFi for offices"),
  c("outdoor-access-points", "Outdoor Access Points", "networking", "business", "enterprise", "Weatherproof WiFi and point-to-point links"),
  c("network-switches", "Network Switches", "networking", "business", "enterprise", "More wired ports for PCs, printers and APs"),
  c("poe-switches", "PoE Switches", "networking", "business", "enterprise", "Power cameras and APs over the network cable"),
  c("managed-switches", "Managed Switches", "networking", "business", "enterprise", "VLANs and control for larger networks"),
  c("business-routers", "Business Routers", "networking", "business", "enterprise", "Dual-WAN, failover and more users"),
  c("firewalls", "Firewalls", "networking", "business", "enterprise", "Protect and segment business networks"),
  c("nas-storage", "NAS & Network Storage", "networking", "business", "enterprise", "Shared files, backups and CCTV storage"),
  c("network-licences", "Network Licences & Subscriptions", "networking", "business", "enterprise", "Firewall security and support renewals"),
  c("two-way-radios", "Two-Way Radios", "networking", "radio", "basic", "Walkie-talkies and professional handheld radios"),
  c("cb-radios", "CB Radios", "networking", "radio", "basic", "Vehicle and handheld citizen-band radios"),
  c("satellite-phones", "Satellite Phones", "networking", "radio", "basic", "Calls where there is no mobile network"),
  c("marine-radios", "Marine Radios", "networking", "radio", "basic", "VHF, DSC and GMDSS radios for vessels"),
  c("marine-navigation", "Marine Navigation", "networking", "radio", "basic", "Bridge instruments for commercial vessels"),
  c("gps-navigators", "Handheld GPS", "networking", "radio", "basic", "Rugged navigation for field teams"),
  c("ip-phones", "IP Phones", "networking", "communications", "basic", "SIP desk, hotel and video phones for business calling"),
  c("conference-phones", "Conference Phones", "networking", "communications", "basic", "Audio conference phones for meeting rooms"),
  c("dect-phones", "Cordless & DECT Phones", "networking", "communications", "basic", "Cordless business handsets and DECT systems"),
  c("phone-accessories", "Phone Accessories", "networking", "communications", "basic", "Base stations, extension modules and conference accessories"),
  c("voip-pbx", "IP PBX & VoIP Gateways", "networking", "communications", "enterprise", "Office phone systems, GSM/LTE and analogue VoIP gateways"),
  c("network-accessories", "Network & AV Accessories", "networking", "business", "basic", "KVM, HDMI switchers and installation parts"),
  c("kvm-switches", "KVM Switches & Consoles", "networking", "business", "basic", "Keyboard, video and mouse switching for compatible computers"),
  c("powerline-adapters", "Powerline Network Adapters", "networking", "home", "basic", "Networking over suitable mains wiring"),
  c("vpn-routers", "VPN Routers", "networking", "business", "enterprise", "Secure links between branches"),
  c("network-monitoring", "Network Monitoring", "networking", "business", "enterprise", "See uptime and usage across sites"),
  c("servers", "Servers & Enterprise Infrastructure", "networking", "business", "enterprise", "Configured server hardware for approved business workloads"),
  c("outdoor-wireless", "Outdoor Wireless", "networking", "business", "enterprise", "Outdoor APs, CPE and point-to-point links", "/outdoor-access-points"),
  c("network-antennas", "Network Antennas", "networking", "home", "router", "WiFi and 4G/5G antennas for better signal"),
  // fibre & cabling
  c("fibre-equipment", "Fibre Equipment", "networking", "fibre", "enterprise", "ONTs, GPON and fibre gear", "/fibre-gpon"),
  c("fibre-gpon", "Fibre & GPON Equipment", "networking", "fibre", "enterprise", "ONTs, OLTs and splitters"),
  c("sfp-modules", "SFP Modules", "networking", "fibre", "enterprise", "Fibre and copper transceivers"),
  c("media-converters", "Network Media Converters", "networking", "fibre", "enterprise", "Connect compatible copper and fibre network links"),
  c("network-racks", "Network Racks", "networking", "fibre", "basic", "Wall and floor cabinets"),
  c("patch-panels", "Patch Panels", "networking", "fibre", "basic", "Tidy, labelled cable terminations"),
  c("ethernet-cables", "Ethernet Cables", "networking", "fibre", "basic", "Cat6 indoor and outdoor cable"),
  c("fibre-cables", "Fibre Cables", "networking", "fibre", "basic", "Drop, patch and outdoor fibre"),
  c("rj45-connectors", "RJ45 Connectors", "networking", "fibre", "basic", "Plugs, keystones and boots"),
  c("network-tools", "Network Tools", "networking", "fibre", "basic", "Crimpers, testers and punch tools"),
  // starlink
  c("starlink-accessories", "Starlink Accessories", "networking", "starlink", "basic", "Mounts, cables, routers and power for Starlink"),

  // Security — cameras
  c("cctv-cameras", "CCTV Cameras", "security", "cameras", "camera", "Every camera we stock, in one place"),
  c("ip-cameras", "IP Cameras", "security", "cameras", "camera", "Network cameras recorded on an NVR"),
  c("wifi-cameras", "WiFi Cameras", "security", "cameras", "camera", "Easy remote viewing without cable runs"),
  c("4g-cctv-cameras", "4G/LTE Cameras", "security", "cameras", "camera", "SIM-connected cameras for sites without WiFi"),
  c("dome-cameras", "Dome Cameras", "security", "cameras", "camera", "Discreet ceiling-mounted cameras"),
  c("bullet-cameras", "Bullet Cameras", "security", "cameras", "camera", "Visible outdoor deterrent cameras"),
  c("ptz-cameras", "PTZ Cameras", "security", "cameras", "camera", "Pan, tilt and zoom for large areas"),
  c("outdoor-cameras", "Outdoor Cameras", "security", "cameras", "camera", "Weatherproof cameras for gates and yards"),
  c("indoor-cameras", "Indoor Cameras", "security", "cameras", "camera", "Rooms, receptions and tills"),
  c("solar-cctv", "Solar-Powered Cameras", "security", "cameras", "camera", "Cameras where there's no mains power"),
  // recording
  c("nvrs", "NVRs", "security", "recording", "camera", "Recorders for IP cameras"),
  c("dvrs", "DVRs", "security", "recording", "camera", "Recorders for analogue CCTV"),
  c("surveillance-hard-drives", "Surveillance Hard Drives", "security", "recording", "basic", "Drives rated for 24/7 recording"),
  c("cctv-monitors", "CCTV Monitors", "security", "recording", "basic", "Screens for guard rooms and tills"),
  // access
  c("video-doorbells", "Video Doorbells", "security", "access", "basic", "See and speak to visitors"),
  c("video-intercoms", "Video Intercoms", "security", "access", "basic", "Gate and door intercom systems"),
  c("access-control", "Access-Control Systems", "security", "access", "basic", "Card, PIN and face door control"),
  c("biometric-attendance", "Biometric Attendance", "security", "access", "basic", "Fingerprint and face clock-in"),
  c("smart-locks", "Smart Locks", "security", "access", "basic", "Keyless locks with app and PIN"),
  c("electric-locks", "Electric Locks", "security", "access", "basic", "Magnetic and strike locks"),
  // alarms
  c("door-sensors", "Door Sensors", "security", "alarms", "basic", "Know when doors and windows open"),
  c("motion-sensors", "Motion Sensors", "security", "alarms", "basic", "PIR sensors for alarm zones"),
  c("alarm-systems", "Alarm Systems", "security", "alarms", "basic", "Intruder alarm panels and kits"),
  c("sirens", "Sirens", "security", "alarms", "basic", "Indoor and outdoor sirens"),
  // cctv accessories
  c("camera-mounts", "Camera Mounts", "security", "cctv-acc", "basic", "Wall, pole and corner brackets"),
  c("junction-boxes", "Junction Boxes", "security", "cctv-acc", "basic", "Weatherproof cable enclosures"),
  c("cctv-cables", "CCTV Cables", "security", "cctv-acc", "basic", "Coax, siamese and Cat6"),
  c("camera-power-supplies", "Camera Power Supplies", "security", "cctv-acc", "basic", "12V adaptors and PSU boxes"),
  c("smoke-alarms", "Smoke Alarms", "security", "alarms", "basic", "Early warning for smoke and possible fire"),
  c("laptop-locks", "Laptop Locks", "security", "access", "basic", "Cable locks for laptops in shared spaces"),
  c("security-safes", "Security Safes", "security", "access", "basic", "Lockable storage for documents and valuables"),
  c("card-readers", "Card Readers & Encoders", "security", "access", "basic", "Credential readers for authorised systems"),
  c("fingerprint-scanners", "Fingerprint Scanners", "security", "access", "basic", "Biometric enrolment and verification hardware"),
  c("card-printers", "ID Card Printers", "security", "access", "basic", "Print staff, visitor and membership cards"),
  c("counterfeit-detectors", "Counterfeit Detectors", "security", "access", "basic", "Tools that support manual cash checks"),
  c("security-cash-drawers", "Security Cash Drawers", "security", "access", "basic", "Controlled cash storage for tills"),
  c("baby-monitor-cameras", "Baby Monitor Cameras", "security", "cameras", "camera", "Add-on cameras for compatible baby monitors"),
  c("hidden-cameras", "Specialist Concealed Cameras", "security", "cameras", "camera", "Lawful, authorised loss-prevention monitoring"),
  c("dummy-cameras", "Imitation Security Cameras", "security", "cameras", "camera", "Visible deterrents that do not record"),
  c("vehicle-cameras", "Vehicle Camera Systems", "security", "cameras", "camera", "Rear-view and fleet camera systems"),
  c("security-accessories", "Security Accessories", "security", "cctv-acc", "basic", "Specialist accessories for compatible systems"),

  // Power — solar
  c("solar-panels", "Solar Panels", "power", "solar", "power", "Mono panels for home and site systems"),
  c("charge-controllers", "Charge Controllers", "power", "solar", "power", "MPPT and PWM controllers"),
  c("solar-generators", "Solar Generators", "power", "solar", "power", "Power station plus panel kits"),
  c("solar-floodlights", "Solar Floodlights", "power", "solar", "basic", "Compound and yard lighting"),
  c("solar-cables", "Solar Cables", "power", "solar", "basic", "UV-rated PV cable"),
  c("mc4-connectors", "MC4 Connectors", "power", "solar", "basic", "Panel connectors and branches"),
  c("mounting-structures", "Mounting Structures", "power", "solar", "basic", "Roof and ground panel frames"),
  // storage
  c("hybrid-inverters", "Hybrid Inverters", "power", "storage", "power", "Inverter and solar controller in one"),
  c("inverters", "Standard Inverters", "power", "storage", "power", "Battery backup from the grid"),
  c("solar-batteries", "Solar Batteries", "power", "storage", "power", "Deep-cycle storage for solar"),
  c("lithium-batteries", "Lithium Batteries", "power", "storage", "power", "LiFePO4 — long life, low maintenance"),
  c("tubular-batteries", "Tubular Batteries", "power", "storage", "power", "Affordable lead-acid storage"),
  c("battery-cables", "Battery Cables", "power", "storage", "basic", "Lugs and heavy-gauge cable"),
  // device backup
  c("portable-power-stations", "Portable Power Stations", "power", "device", "power", "Plug-and-play backup, no installation"),
  c("power-banks", "Power Banks", "power", "device", "basic", "Pocket batteries for phones and MiFi"),
  c("ups-systems", "UPS Systems", "power", "device", "power", "Minutes of backup for computers, routers and recorders"),
  c("dc-ups", "DC UPS Systems", "power", "device", "power", "Direct DC backup for network gear"),
  c("cctv-backup-power", "CCTV Backup Power", "power", "device", "power", "Keep recorders and cameras on"),
  c("dc-lighting", "DC Lighting", "power", "device", "basic", "Low-draw 12V lighting"),
  c("generators", "Generators", "power", "storage", "power", "Petrol and diesel sets for longer outages"),
  // protection
  c("fuses-breakers", "Fuses & Breakers", "power", "protection", "basic", "DC and AC protection"),
  c("surge-protection", "Surge Protection", "power", "protection", "basic", "Protect equipment from spikes"),
  c("distribution-boards", "Distribution Boards", "power", "protection", "basic", "Changeover and DB enclosures"),
  c("rack-pdus", "Rack PDUs", "power", "protection", "basic", "Tidy power distribution inside cabinets"),
  c("power-supplies", "Power Supplies & Chargers", "power", "protection", "basic", "Matched adapters and chargers for equipment"),
  c("power-cables", "Power Cables & Leads", "power", "protection", "basic", "Mains leads, extensions and connectors"),
];


const suppliedAccessPointSlugs = new Set([
  "mikrotik-cap-ac", "mikrotik-cap-xl-ac", "tp-link-omada-eap225", "tp-link-eap225-outdoor",
  "ubiquiti-uap-ac-lr", "ubiquiti-u6-pro", "ubiquiti-u7-pro", "ubiquiti-nanostation-5ac-loco",
  "ubiquiti-uap-ac-lite", "ubiquiti-u6-mesh", "ubiquiti-u6", "ubiquiti-u7-outdoor",
  "ubiquiti-uap-ac-pro", "nodewave-ceiling-ap-6", "ubiquiti-u6-lr",
]);

/** Repeat listings of the same brand + model imported from different sheets — one page kept per item. */
const duplicateSlugs = new Set([
  "tenda-rx3-ax1800-dual-band-gigabit-wifi6-router", "ubiquiti-networks-u6-mesh-access-point",
  "tp-link-re450-1750-wi-fi-range-extender", "tp-link-sg105-5-port-gigabit-switch",
  "tp-link-cpe510-pharos-outdoor-5ghz-13dbi-wifi-poe-access-point-300mbps-n",
  "tp-link-mc220l-media-converter-gigabit-ethernet-to-1000base-sx-lx-lh-fib",
  "tenda-ac6-v5-0-ac1200-smart-dual-band-wifi-router", "tenda-ac8-ac1200-dual-band-gigabit-wireless-router",
  "tenda-ac21-ac2100-dual-band-gigabit-wireless-router", "tenda-ac23-ac2100-dual-band-gigabit-router",
  "ubiquiti-u6-lr-unifi-long-range-wifi6-access-point-dual-band-2-4-ghz-5-g",
  "netgear-r7000-nighthawk-ac1900-smart-wi-fi-router", "asustor-as5104t-4-bay-nas-diskless",
  "netgear-jgs516-prosafe-16-port-gigabit-switch", "netgear-wax214-ax1800-dual-band-access-point",
  "d-link-dgs-1210-28p-24-port-gigabit-smart-managed-switch", "d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch",
  "asus-rt-n12-wireless-superspeed-n-router", "linksys-ea7500-ac1900-wifi-router",
  "linksys-ea6350-ac1200-dual-band-smart-wi-fi-gigabit-router", "cisco-4451-x-integrated-services-router",
  "cisco-business-cbs350-48p-managed-switch-48-port-ge-poe-4x1g-sfp-limited",
  "cisco-catalyst-9200-48-port-poe-network-essentials", "tp-link-tl-wr841n-wireless-n-router",
  "cisco-asa-5508-x-network-security-firewall-appliance-8port",
  "netgear-d7800-nighthawk-x4s-ac2600-simultaneous-dual-band",
]);

const productRows: Product[] = [...sampleProducts, ...connectivityProducts]
  .map((p): Product => {
    const price = sheetPriceBySlug[p.slug];
    if (price == null) return p;
    const { discountPrice: _d, ...rest } = p;
    return { ...rest, price };
  })
  .concat(sheetProducts)
  .concat(networkingProducts)
  .concat(securityProducts)
  .concat(powerProducts)
  .concat(radioProducts)
  .concat(octoberProducts)
  .concat(networkingImportProducts)
  .concat(mikrotikProducts)
  .concat(ubiquitiProducts)
  .concat(ruijieProducts)
  .filter((p) => !duplicateSlugs.has(p.slug))
  // No warehouse stock feed exists: placeholder stock counts are dropped so pages and schema never claim stock.
  .map((p): Product => { if (p.stock == null) return p; const { stock: _s, ...rest } = p; return rest; })
  .map((p): Product => { const image = verifiedPhotos[p.slug] ?? businessImages[p.slug] ?? p.image ?? octoberImages[p.slug] ?? maritimeImages[p.slug]; return image ? { ...p, image } : p; })
  .map((p): Product => {
    const up = enterpriseUpdates[p.slug];
    if (!up) return p;
    const quote = up.price > 5000000;
    const priceText = `₦${up.price.toLocaleString("en-NG")}`;
    const { discountPrice: _d, ...rest } = p;
    return {
      ...rest, price: up.price, overview: up.overview, benefit: up.overview.split(/(?<=\.)\s/)[0]!,
      ...(quote ? { quoteOnly: true } : {}),
      faqs: p.faqs.map((f, i) => i === 0 && /how much/i.test(f.q)
        ? { ...f, a: quote ? `The ${p.brand} ${p.model} is priced on quotation because licensing and configuration vary. Send your requirements on WhatsApp for a quote.` : `The ${p.brand} ${p.model} costs ${priceText} at WiFi Store, with delivery across Nigeria. The final price and availability are confirmed on WhatsApp before you pay by bank transfer.` }
        : f),
    };
  })
  .map((p): Product => {
    const reviewed = enterpriseUpdates[p.slug] ? undefined : reviewedPriceBySlug[p.slug];
    const withAnswers = suppliedAccessPointSlugs.has(p.slug) && p.faqs.length === 0
      ? {
          ...p,
          faqs: [
            { q: `How much is the ${p.name} in Nigeria?`, a: `The ${p.brand} ${p.model} costs ₦${(reviewed ?? p.price).toLocaleString("en-NG")} at WiFi Store. The final price and availability are confirmed on WhatsApp before payment.` },
            { q: `Who is the ${p.brand} ${p.model} for?`, a: `${p.whoFor} It is best suited to ${p.bestFor.join(" and ").toLowerCase()}.` },
            { q: `Does the ${p.brand} ${p.model} need professional installation?`, a: p.installation === "required" ? "Yes. Professional installation is required for correct mounting, cabling and setup." : "Professional installation is recommended for correct placement, PoE power and controller setup." },
            { q: `What should I check before buying the ${p.brand} ${p.model}?`, a: [...p.beforeYouBuy, "Confirm the exact model version, controller compatibility, PoE requirement and warranty before payment."].join(" ") },
          ],
        }
      : p;
    if (reviewed != null && !p.quoteOnly) {
      const { discountPrice: _d, ...rest } = withAnswers;
      return { ...rest, price: reviewed };
    }
    if (!withAnswers.price) return withAnswers;
    const r = (n: number) => Math.max(1000, Math.round(n / 1000) * 1000);
    return { ...withAnswers, price: r(withAnswers.price), ...(withAnswers.discountPrice ? { discountPrice: r(withAnswers.discountPrice) } : {}) };
  })
  // Owner decision (Nov 2026): items priced above ₦5m show their price instead of "Price on quotation".
  .map((p): Product => {
    if (!p.quoteOnly || !(p.price > 5_000_000)) return p;
    const { quoteOnly: _q, ...rest } = p;
    const priceText = `₦${p.price.toLocaleString("en-NG")}`;
    return {
      ...rest,
      faqs: p.faqs.map((f) => /how much|price/i.test(f.q) && /quot/i.test(f.a)
        ? { ...f, a: `The ${p.brand} ${p.model} costs ${priceText} at WiFi Store. Final price, availability and delivery are confirmed on WhatsApp before you pay by bank transfer.` }
        : f),
    };
  })
  .map((p): Product => applyMarketplacePrice(p, marketplaceUsdBySlug[p.slug]));

const baseProducts: Product[] = productRows;

// Per-product copy: replaces templated/duplicated benefit, overview, whoFor and
// before-you-buy text with unique, spec-grounded wording (see product-copy.ts).
const copyPlan = deriveCopyPlan(productRows, new Map(categories.map((c) => [c.slug, c.name])));

export const products: Product[] = baseProducts.map((p) => {
  const copy = copyPlan.get(p.slug);
  if (!copy) return p;
  return { ...p, ...copy } as Product;
});

const productIndex = new Map(products.map((p) => [p.slug, p]));
export const productBySlug = (slug: string) => productIndex.get(slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const departmentById = (id: DepartmentId) => departments.find((d) => d.id === id)!;
export const productsInCategory = (slug: string) => {
  const target = categoryBySlug(slug)?.canonical?.slice(1) ?? slug;
  return products.filter((p) => p.category === target || p.alsoIn?.includes(target));
};
export const categoriesInDepartment = (d: Department) =>
  categories.filter((c) => c.dept === d.id || d.shared.includes(c.slug));
export const effectivePrice = (p: Product) => getOverride(p.slug)?.price ?? p.discountPrice ?? p.price;
export const isHidden = (p: Product) => getOverride(p.slug)?.hidden === true;
const nairaFormatter = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 });
export const formatNaira = (n: number) => nairaFormatter.format(n);

/** Everyday words → categories. Checked against the query before plain text matching. */
export const searchSynonyms: { terms: string[]; categories: string[] }[] = [
  { terms: ["wifi booster", "booster", "repeater", "extender", "weak wifi"], categories: ["wifi-extenders", "mesh-wifi"] },
  { terms: ["mifi", "pocket wifi", "hotspot", "portable wifi"], categories: ["mifi"] },
  { terms: ["modem", "dongle"], categories: ["4g-routers", "5g-routers", "usb-modems"] },
  { terms: ["cctv camera", "cctv", "camera", "security camera"], categories: ["cctv-cameras", "ip-cameras", "wifi-cameras"] },
  { terms: ["solar cctv", "solar camera"], categories: ["solar-cctv"] },
  { terms: ["router ups", "mini ups", "ups"], categories: ["router-ups", "dc-ups", "ups-systems"] },
  { terms: ["generator", "gen", "diesel generator", "petrol generator"], categories: ["generators", "solar-generators"] },
  { terms: ["walkie talkie", "walkie-talkie", "radio", "two way radio"], categories: ["two-way-radios", "cb-radios"] },
  { terms: ["horn antenna", "sector antenna", "twistport", "5ghz antenna"], categories: ["network-antennas"] },
  { terms: ["marine radio", "vhf radio", "marine vhf", "gmdss", "dsc radio", "boat radio", "icom marine", "sailor"], categories: ["marine-radios"] },
  { terms: ["speed log", "doppler log", "marine navigation", "bridge equipment"], categories: ["marine-navigation"] },
  { terms: ["satellite phone", "sat phone", "thuraya", "iridium"], categories: ["satellite-phones"] },
  { terms: ["gps", "navigator"], categories: ["gps-navigators"] },
  { terms: ["pdu", "power strip", "extension", "power cable"], categories: ["rack-pdus", "surge-protection", "power-cables"] },
  { terms: ["ip phone", "voip phone", "sip phone", "office phone", "hotel phone"], categories: ["ip-phones"] },
  { terms: ["pbx", "ip pbx", "ipbx", "pabx", "phone system", "voip gateway", "gsm gateway", "fxo", "fxs", "ucm"], categories: ["voip-pbx"] },
  { terms: ["conference phone", "meeting room phone"], categories: ["conference-phones"] },
  { terms: ["dect phone", "cordless phone", "wireless office phone"], categories: ["dect-phones"] },
  { terms: ["phone base station", "phone extension module"], categories: ["phone-accessories"] },
  { terms: ["charger", "adapter", "power supply", "psu"], categories: ["power-supplies", "network-accessories"] },
  { terms: ["fingerprint machine", "fingerprint", "attendance", "biometric"], categories: ["biometric-attendance"] },
  { terms: ["inverter"], categories: ["inverters", "hybrid-inverters", "portable-power-stations"] },
  { terms: ["internet backup", "backup internet", "nepa", "light off"], categories: ["router-ups", "4g-routers", "portable-power-stations"] },
  { terms: ["starlink"], categories: ["starlink-accessories"] },
  { terms: ["battery", "batteries"], categories: ["solar-batteries", "lithium-batteries", "tubular-batteries"] },
  { terms: ["access point", "ceiling wifi"], categories: ["access-points", "outdoor-access-points"] },
  { terms: ["switch", "poe"], categories: ["network-switches", "poe-switches"] },
  { terms: ["recorder", "nvr", "dvr"], categories: ["nvrs", "dvrs"] },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

export function matchedSynonymCategories(query: string): string[] {
  const q = norm(query);
  const hits = new Set<string>();
  for (const s of searchSynonyms) if (s.terms.some((t) => q.includes(t))) s.categories.forEach((c) => hits.add(c));
  return [...hits];
}

export function searchProducts(query: string): Product[] {
  const q = norm(query);
  if (!q) return [];
  const syn = new Set(matchedSynonymCategories(q));
  const words = q.split(" ").filter((w) => w.length > 1);
  const scored = products.map((p) => {
    const hay = norm([p.name, p.brand, p.model, p.category, ...(p.alsoIn ?? []), ...p.tags].join(" "));
    let score = 0;
    if (syn.has(p.category) || p.alsoIn?.some((c) => syn.has(c))) score += 5;
    if (hay.includes(q)) score += 4;
    for (const w of words) if (hay.includes(w)) score += 1;
    // require most words to match when there's no synonym hit
    const wordHits = words.filter((w) => hay.includes(w)).length;
    if (!syn.size && wordHits < Math.ceil(words.length / 2)) score = 0;
    return { p, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).map((s) => s.p);
}

export function suggestCategories(query: string): Category[] {
  const q = norm(query);
  const syn = matchedSynonymCategories(q);
  const words = q.split(" ").filter((w) => w.length > 2);
  const byWord = categories.filter((c) => words.some((w) => norm(c.name + " " + c.tagline).includes(w)));
  const all = [...syn.map((s) => categoryBySlug(s)!).filter(Boolean), ...byWord];
  return all.filter((c, i) => all.findIndex((x) => x.slug === c.slug) === i);
}

/** Filters differ by category type. Each option matches a product tag. */
export const filterFacets: Record<FacetSet, { heading: string; options: { label: string; tag: string }[] }[]> = {
  router: [
    { heading: "Network", options: [
      { label: "4G", tag: "4g" }, { label: "5G", tag: "5g" }, { label: "Fibre / wired", tag: "fibre" }, { label: "SIM slot", tag: "sim" },
    ] },
    { heading: "Works with", options: [
      { label: "MTN", tag: "mtn" }, { label: "Airtel", tag: "airtel" }, { label: "Glo", tag: "glo" }, { label: "9mobile", tag: "9mobile" }, { label: "Starlink", tag: "starlink" },
    ] },
    { heading: "Use", options: [
      { label: "Indoor", tag: "indoor" }, { label: "Outdoor", tag: "outdoor" }, { label: "Portable", tag: "portable" }, { label: "Up to 10 users", tag: "users-10" }, { label: "20+ users", tag: "users-20" },
    ] },
    { heading: "WiFi standard", options: [{ label: "WiFi 5", tag: "wifi5" }, { label: "WiFi 6", tag: "wifi6" }] },
  ],
  enterprise: [
    { heading: "Ports & power", options: [
      { label: "8 ports or fewer", tag: "ports-8" }, { label: "16+ ports", tag: "ports-16" }, { label: "Gigabit", tag: "gigabit" }, { label: "PoE", tag: "poe" }, { label: "Fibre / SFP", tag: "sfp" },
    ] },
    { heading: "Management", options: [
      { label: "Managed", tag: "managed" }, { label: "Unmanaged", tag: "unmanaged" }, { label: "Controller support", tag: "controller" },
    ] },
    { heading: "Mounting", options: [
      { label: "Indoor", tag: "indoor" }, { label: "Outdoor", tag: "outdoor" }, { label: "Ceiling", tag: "ceiling" }, { label: "Wall", tag: "wall" },
    ] },
  ],
  camera: [
    { heading: "Connection", options: [
      { label: "IP / PoE", tag: "poe" }, { label: "WiFi", tag: "wifi" }, { label: "4G SIM", tag: "4g" }, { label: "Analogue", tag: "analogue" },
    ] },
    { heading: "Placement", options: [{ label: "Indoor", tag: "indoor" }, { label: "Outdoor", tag: "outdoor" }, { label: "Solar", tag: "solar" }] },
    { heading: "Features", options: [{ label: "Colour night vision", tag: "colour-night" }, { label: "Two-way audio", tag: "audio" }] },
  ],
  power: [
    { heading: "Type", options: [
      { label: "Lithium", tag: "lithium" }, { label: "Lead-acid", tag: "lead-acid" }, { label: "Solar-ready", tag: "solar" }, { label: "Portable", tag: "portable" },
    ] },
    { heading: "Powers", options: [
      { label: "Router", tag: "router-load" }, { label: "Starlink", tag: "starlink" }, { label: "CCTV", tag: "cctv-load" }, { label: "Home essentials", tag: "home-load" },
    ] },
  ],
  basic: [],
};

export const deptRoute = {
  "internet-networking": "/internet-networking",
  "security-surveillance": "/security-surveillance",
  "solar-backup-power": "/solar-backup-power",
} as const;
