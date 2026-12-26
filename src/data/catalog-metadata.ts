import type { CountryCode } from "./countries";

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
  /** Staff switched the price off: the page shows "Request price" and cannot be bought online. */
  priceHidden?: boolean;
  /** Set when staff imported a description: the intro shows it in place of the generated one-liner. */
  importedIntro?: boolean;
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
  c("usb-modems", "USB Modems", "networking", "home", "router", "Mobile internet for compatible USB-connected equipment"),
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


export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const departmentById = (id: DepartmentId) => {
  const department = departments.find((d) => d.id === id);
  if (!department) throw new Error(`Unknown department: ${id}`);
  return department;
};
export const categoriesInDepartment = (d: Department) => categories.filter((c) => c.dept === d.id || d.shared.includes(c.slug));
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
