/**
 * Sample catalogue for WiFi Store (wifistore.ng).
 * Replace products/prices with the real list when available — the shape below
 * mirrors the agreed product data model.
 */

export type CategoryGroup = "home" | "business" | "starlink" | "security" | "power";

export type DepartmentId = "networking" | "security" | "power";

export type Department = {
  id: DepartmentId;
  slug: "internet-networking" | "security-surveillance" | "solar-backup-power";
  name: string;
  short: string;
  tagline: string;
  intro: string;
  groups: CategoryGroup[];
  notices: string[];
};

export type Category = {
  slug: string;
  name: string;
  group: CategoryGroup;
  tagline: string;
  intro: string;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  model: string;
  sku: string;
  category: string; // category slug
  alsoIn?: string[]; // extra category slugs (e.g. every camera also lists under CCTV cameras)
  price: number;
  discountPrice?: number;
  inStock: boolean;
  warranty: string;
  delivery: string;
  benefit: string;
  problemSolved: string;
  bestFor: string[];
  notIdealFor: string[];
  beforeYouBuy: string[];
  coverage: string;
  recommendedUsers: string;
  specs: { label: string; value: string }[];
  inBox: string[];
  accessories: string[];
  alternatives: string[];
  installationAvailable: boolean;
  tags: string[]; // filter + search tags
  icon:
    | "router"
    | "mifi"
    | "mesh"
    | "extender"
    | "switch"
    | "ap"
    | "power"
    | "cable"
    | "mount"
    | "camera"
    | "recorder"
    | "biometric"
    | "inverter"
    | "battery"
    | "solar";
  accent: 1 | 2 | 3;
};

export const SOLAR_DISCLAIMER =
  "Actual solar performance depends on equipment consumption, battery condition, sunlight, temperature, cable losses and installation quality. Runtime is an estimate until a site survey confirms your load.";
export const INSTALLER_NOTICE = "Security products should be installed by qualified technicians.";
export const PRIVACY_NOTICE =
  "Customers must comply with applicable privacy and surveillance laws when monitoring people or property.";

export const departments: Department[] = [
  {
    id: "networking",
    slug: "internet-networking",
    name: "Internet & Networking",
    short: "Internet",
    tagline: "Routers, MiFi, mesh WiFi, Starlink and office networking",
    intro:
      "Get online and spread the connection properly — from one pocket MiFi to access points and switches for a whole office.",
    groups: ["home", "business", "starlink"],
    notices: [],
  },
  {
    id: "security",
    slug: "security-surveillance",
    name: "Security & Surveillance",
    short: "Security",
    tagline: "CCTV, IP and 4G cameras, recorders and access control",
    intro:
      "Cameras, recorders and access control for homes, shops, offices, warehouses and remote sites — sized to what you actually need to see.",
    groups: ["security"],
    notices: [INSTALLER_NOTICE, PRIVACY_NOTICE],
  },
  {
    id: "power",
    slug: "solar-backup-power",
    name: "Solar & Backup Power",
    short: "Solar & Power",
    tagline: "Inverters, batteries, solar panels and router UPS",
    intro:
      "Keep your internet, cameras and essentials running through outages — from a router mini UPS to a full solar and inverter system.",
    groups: ["power"],
    notices: [SOLAR_DISCLAIMER],
  },
];

export const departmentForGroup = (g: CategoryGroup) =>
  departments.find((d) => d.groups.includes(g))!;

export const categories: Category[] = [
  {
    slug: "4g-routers",
    name: "4G Routers",
    group: "home",
    tagline: "SIM-powered internet for homes and small shops",
    intro:
      "Plug a data SIM in and share it over WiFi. Best where fibre is unavailable and 4G signal is reasonable.",
  },
  {
    slug: "5g-routers",
    name: "5G Routers",
    group: "home",
    tagline: "Fast fixed wireless where 5G is live",
    intro:
      "Higher speeds and more simultaneous users than 4G, but only in areas with active 5G coverage.",
  },
  {
    slug: "wifi-routers",
    name: "Home WiFi Routers",
    group: "home",
    tagline: "For fibre and wired internet connections",
    intro: "Connect to an existing fibre or Ethernet service and spread WiFi through the home.",
  },
  {
    slug: "mifi",
    name: "MiFi & Pocket WiFi",
    group: "home",
    tagline: "Battery-powered internet you carry",
    intro: "Small devices for travel, students, and light use by a handful of people.",
  },
  {
    slug: "mesh-wifi",
    name: "WiFi Mesh Systems",
    group: "home",
    tagline: "One network across a large or multi-storey home",
    intro: "Several units work as one network so you keep signal as you move between rooms.",
  },
  {
    slug: "wifi-extenders",
    name: "WiFi Extenders",
    group: "home",
    tagline: "A budget fix for one weak corner",
    intro:
      "Cheapest way to push signal a little further. Halves speed in most cases — mesh is better for whole homes.",
  },
  {
    slug: "ethernet-cables",
    name: "Ethernet Cables",
    group: "home",
    tagline: "Wired links that beat WiFi every time",
    intro: "Indoor and outdoor rated cables for routers, access points, and Starlink runs.",
  },
  {
    slug: "business-routers",
    name: "Business Routers",
    group: "business",
    tagline: "Multi-WAN gateways for offices",
    intro: "Combine two internet lines, segment staff and guest traffic, and stay online at scale.",
  },
  {
    slug: "access-points",
    name: "Wireless Access Points",
    group: "business",
    tagline: "Professional WiFi coverage, room by room",
    intro: "Ceiling or wall mounted units wired back to a switch. The right answer for offices and hotels.",
  },
  {
    slug: "network-switches",
    name: "Network Switches",
    group: "business",
    tagline: "Wired capacity for desks and cameras",
    intro: "Gigabit switching, with PoE options to power access points and cameras over the same cable.",
  },
  {
    slug: "starlink-accessories",
    name: "Starlink Accessories",
    group: "starlink",
    tagline: "Mounts, cables and WiFi extension for Starlink",
    intro:
      "Starlink gives you the internet; these parts get it onto your roof and through your whole building.",
  },
  // Security & surveillance
  {
    slug: "cctv-cameras",
    name: "CCTV Cameras",
    group: "security",
    tagline: "Every camera we stock, indoor and outdoor",
    intro:
      "IP, WiFi, 4G and solar cameras in one place. Higher resolution helps, but lens, lighting and mounting position decide whether you can identify a face.",
  },
  {
    slug: "ip-cameras",
    name: "IP Cameras",
    group: "security",
    tagline: "Wired PoE cameras for reliable recording",
    intro: "Network cameras powered and connected over one Ethernet cable, recorded on an NVR.",
  },
  {
    slug: "4g-cctv-cameras",
    name: "4G CCTV Cameras",
    group: "security",
    tagline: "Cameras that work where there is no WiFi",
    intro: "A data SIM inside the camera sends video to your phone — for sites without internet.",
  },
  {
    slug: "solar-cctv",
    name: "Solar CCTV",
    group: "security",
    tagline: "Surveillance without mains electricity",
    intro:
      "Camera, solar panel and battery in one kit for farms, construction sites and remote yards.",
  },
  {
    slug: "nvrs",
    name: "NVRs & Storage",
    group: "security",
    tagline: "Record IP cameras for days or weeks",
    intro: "Network video recorders and surveillance-grade hard drives for IP camera systems.",
  },
  {
    slug: "dvrs",
    name: "DVRs",
    group: "security",
    tagline: "Recorders for coaxial (analogue) cameras",
    intro: "For upgrading or expanding older coax CCTV systems without re-cabling.",
  },
  {
    slug: "access-control",
    name: "Access Control & Attendance",
    group: "security",
    tagline: "Fingerprint, face and card entry",
    intro: "Biometric attendance terminals and door access control for offices, schools and branches.",
  },
  // Solar & backup power
  {
    slug: "inverters",
    name: "Inverters",
    group: "power",
    tagline: "Hybrid and standard inverters",
    intro: "Convert battery and solar power to run your home or office when the grid is off.",
  },
  {
    slug: "solar-batteries",
    name: "Solar Batteries",
    group: "power",
    tagline: "Lithium and tubular storage",
    intro: "Battery capacity decides how long you last through the night. Usable capacity is less than the label.",
  },
  {
    slug: "solar-panels",
    name: "Solar Panels",
    group: "power",
    tagline: "Monocrystalline panels for daily charging",
    intro: "Panels recharge your batteries during the day. Output drops with cloud, heat and shade.",
  },
  {
    slug: "portable-power-stations",
    name: "Portable Power Stations",
    group: "power",
    tagline: "Plug-and-play backup, no installation",
    intro: "Battery, inverter and charger in one box for Starlink, laptops, routers and small loads.",
  },
  {
    slug: "router-ups",
    name: "Router UPS",
    group: "power",
    tagline: "Stay online through power cuts",
    intro: "Mini DC UPS units keep a router or ONT running for hours during an outage.",
  },
];

export const categoryGroups: { id: CategoryGroup; name: string; blurb: string }[] = [
  { id: "home", name: "Home Networking", blurb: "Routers, MiFi, mesh systems and cables for homes." },
  { id: "business", name: "Business Networking", blurb: "Access points, switches and gateways for offices." },
  { id: "starlink", name: "Starlink", blurb: "Mounting, cabling and WiFi extension for Starlink users." },
  { id: "security", name: "Security & Surveillance", blurb: "CCTV, IP and 4G cameras, recorders and access control." },
  { id: "power", name: "Solar & Backup Power", blurb: "Inverters, batteries, solar panels and router UPS." },
];

import { securityPowerProducts } from "./products-security-power";

const naira = (n: number) => n;

export const products: Product[] = [
  {
    slug: "mtn-5g-home-router",
    name: "5G Home Router (SIM)",
    brand: "Hexanet",
    model: "HX-5G200",
    sku: "WS-5G-200",
    category: "5g-routers",
    price: naira(285000),
    discountPrice: naira(259000),
    inStock: true,
    warranty: "12 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "Fixed home internet on a 5G SIM, for households of 6-15 people.",
    problemSolved:
      "You have no fibre on your street but 5G is live nearby, and phone hotspots cannot serve the whole house.",
    bestFor: ["Homes with live 5G coverage", "6-15 connected devices", "Work-from-home video calls"],
    notIdealFor: ["Areas with no 5G signal", "Carrying around — it needs mains power"],
    beforeYouBuy: [
      "Speed depends on your network operator's signal at your address, not on the router alone.",
      "Check 5G availability on your street first; the router falls back to 4G where 5G is absent.",
      "Add an external antenna if indoor signal bars are low.",
    ],
    coverage: "Roughly 100-140 sqm indoors, one floor",
    recommendedUsers: "6-15 devices",
    specs: [
      { label: "Device type", value: "SIM router (indoor CPE)" },
      { label: "Network generation", value: "5G / 4G LTE fallback" },
      { label: "SIM support", value: "Nano SIM, all Nigerian networks" },
      { label: "WiFi standard", value: "WiFi 6 (AX3000)" },
      { label: "Max theoretical speed", value: "2.9 Gbps aggregate" },
      { label: "LAN ports", value: "2 × Gigabit" },
      { label: "External antenna", value: "2 × SMA ports" },
      { label: "Power input", value: "12V DC, ~18W" },
    ],
    inBox: ["Router", "Power adapter", "Ethernet cable", "Quick start guide"],
    accessories: ["mini-ups-router", "cat6-outdoor-30m"],
    alternatives: ["4g-dual-band-router", "fibre-wifi6-router"],
    installationAvailable: true,
    tags: ["5g", "sim", "router", "indoor", "mtn", "airtel", "wifi6", "many-users"],
    icon: "router",
    accent: 1,
  },
  {
    slug: "4g-dual-band-router",
    name: "4G LTE Dual-Band Router",
    brand: "Hexanet",
    model: "HX-4G120",
    sku: "WS-4G-120",
    category: "4g-routers",
    price: naira(112000),
    inStock: true,
    warranty: "12 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "Reliable SIM internet for small homes and shops with up to 10 devices.",
    problemSolved: "You need always-on internet in an area with 4G only, without paying 5G prices.",
    bestFor: ["Small flats and shops", "4-10 devices", "Backup line beside fibre"],
    notIdealFor: ["Heavy 4K streaming across many rooms", "Large duplexes on one unit"],
    beforeYouBuy: [
      "Real speed follows your SIM network's 4G signal at that address.",
      "A single router rarely covers two floors — plan mesh or an access point if it must.",
    ],
    coverage: "Roughly 70-90 sqm indoors",
    recommendedUsers: "4-10 devices",
    specs: [
      { label: "Device type", value: "SIM router" },
      { label: "Network generation", value: "4G LTE Cat6" },
      { label: "SIM support", value: "Micro SIM, all networks" },
      { label: "WiFi standard", value: "WiFi 5 (AC1200)" },
      { label: "LAN ports", value: "3 × Fast Ethernet" },
      { label: "Power input", value: "12V DC, ~12W" },
    ],
    inBox: ["Router", "Power adapter", "2 antennas", "Guide"],
    accessories: ["mini-ups-router"],
    alternatives: ["mtn-5g-home-router", "pocket-mifi-4g"],
    installationAvailable: true,
    tags: ["4g", "sim", "router", "indoor", "mtn", "glo", "airtel", "9mobile", "budget"],
    icon: "router",
    accent: 2,
  },
  {
    slug: "fibre-wifi6-router",
    name: "WiFi 6 Fibre Router",
    brand: "Nodewave",
    model: "NW-AX3000",
    sku: "WS-RT-AX3000",
    category: "wifi-routers",
    price: naira(96000),
    inStock: true,
    warranty: "18 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "Gets the most out of an existing fibre or Ethernet line.",
    problemSolved: "Your ISP's free router drops calls and slows down when everyone is home.",
    bestFor: ["Fibre and Starlink users", "Up to 25 devices", "Gaming and video calls"],
    notIdealFor: ["Homes without a wired internet line — this has no SIM slot"],
    beforeYouBuy: [
      "This is not a SIM device; you need fibre, Starlink or another wired service.",
      "WiFi 6 speeds need WiFi 6 phones and laptops to show their full benefit.",
    ],
    coverage: "Roughly 110 sqm, one floor",
    recommendedUsers: "Up to 25 devices",
    specs: [
      { label: "Device type", value: "WiFi router" },
      { label: "WAN", value: "1 × Gigabit WAN" },
      { label: "WiFi standard", value: "WiFi 6 (AX3000)" },
      { label: "LAN ports", value: "4 × Gigabit" },
      { label: "Mesh support", value: "Yes, with same-brand units" },
    ],
    inBox: ["Router", "Power adapter", "Ethernet cable"],
    accessories: ["cat6-indoor-5m", "mini-ups-router"],
    alternatives: ["mesh-wifi-3pack", "ceiling-access-point"],
    installationAvailable: true,
    tags: ["router", "fibre", "wifi6", "starlink", "indoor"],
    icon: "router",
    accent: 3,
  },
  {
    slug: "pocket-mifi-4g",
    name: "Pocket MiFi 4G",
    brand: "Roam",
    model: "RM-M20",
    sku: "WS-MF-M20",
    category: "mifi",
    price: naira(38500),
    inStock: true,
    warranty: "6 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "Battery WiFi in your pocket for up to 10 devices.",
    problemSolved: "You move around and need your own internet at work, school or on the road.",
    bestFor: ["Students and travel", "1-6 devices", "Temporary sites and events"],
    notIdealFor: ["Whole-home coverage", "Heavy streaming for a full household"],
    beforeYouBuy: [
      "Battery life falls as more devices connect.",
      "Coverage is a room, not a house. For a house, choose a home router.",
    ],
    coverage: "One room, about 10-15 m",
    recommendedUsers: "1-6 devices",
    specs: [
      { label: "Device type", value: "Mobile hotspot (MiFi)" },
      { label: "Network generation", value: "4G LTE" },
      { label: "Battery", value: "3000 mAh, up to 8 hours" },
      { label: "WiFi standard", value: "WiFi 4/5 dual band" },
      { label: "Display", value: "Small status screen" },
    ],
    inBox: ["MiFi", "Battery", "USB-C cable"],
    accessories: [],
    alternatives: ["4g-dual-band-router"],
    installationAvailable: false,
    tags: ["mifi", "pocket wifi", "hotspot", "portable", "4g", "sim", "battery", "budget"],
    icon: "mifi",
    accent: 2,
  },
  {
    slug: "mesh-wifi-3pack",
    name: "Mesh WiFi System (3-pack)",
    brand: "Nodewave",
    model: "NW-MESH3",
    sku: "WS-MSH-3",
    category: "mesh-wifi",
    price: naira(214000),
    discountPrice: naira(198000),
    inStock: true,
    warranty: "18 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "One WiFi name across a large or two-storey home, no dead corners.",
    problemSolved: "WiFi is strong in the sitting room and unusable in the bedrooms upstairs.",
    bestFor: ["Duplexes and 3-5 bedroom homes", "Two floors", "20-40 devices"],
    notIdealFor: ["Single small rooms — one router is cheaper", "Replacing a missing internet line"],
    beforeYouBuy: [
      "Mesh spreads the internet you already have; it does not increase your ISP's speed.",
      "Wiring the units with Ethernet gives noticeably better results than wireless linking.",
    ],
    coverage: "Up to about 300 sqm across two floors",
    recommendedUsers: "20-40 devices",
    specs: [
      { label: "Device type", value: "Mesh WiFi system" },
      { label: "Units", value: "3 (1 main + 2 nodes)" },
      { label: "WiFi standard", value: "WiFi 6 (AX1800 per unit)" },
      { label: "Backhaul", value: "Wireless or Ethernet" },
      { label: "Ports per unit", value: "2 × Gigabit" },
    ],
    inBox: ["3 mesh units", "3 power adapters", "1 Ethernet cable"],
    accessories: ["cat6-indoor-5m", "mini-ups-router"],
    alternatives: ["wifi-extender-ac1200", "ceiling-access-point"],
    installationAvailable: true,
    tags: ["mesh", "wifi booster", "large house", "two floors", "indoor", "wifi6", "starlink"],
    icon: "mesh",
    accent: 1,
  },
  {
    slug: "wifi-extender-ac1200",
    name: "WiFi Extender AC1200",
    brand: "Roam",
    model: "RM-E12",
    sku: "WS-EX-12",
    category: "wifi-extenders",
    price: naira(34000),
    inStock: true,
    warranty: "12 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "Pushes existing WiFi into one nearby weak room.",
    problemSolved: "Signal is fine in most of the flat but drops in the last bedroom.",
    bestFor: ["One weak room", "Light browsing and streaming", "Tight budgets"],
    notIdealFor: ["Whole houses", "Video calls in the extended area", "Two-storey coverage"],
    beforeYouBuy: [
      "Extenders typically halve the speed in the extended area.",
      "It must sit where signal is still decent — not in the dead zone itself.",
      "For whole-home coverage, a mesh system performs far better.",
    ],
    coverage: "One extra room, about 15-20 m from the router",
    recommendedUsers: "2-5 light devices",
    specs: [
      { label: "Device type", value: "WiFi range extender" },
      { label: "WiFi standard", value: "WiFi 5 (AC1200)" },
      { label: "Ports", value: "1 × Fast Ethernet" },
      { label: "Mounting", value: "Wall socket" },
    ],
    inBox: ["Extender"],
    accessories: [],
    alternatives: ["mesh-wifi-3pack", "ceiling-access-point"],
    installationAvailable: false,
    tags: ["extender", "wifi booster", "repeater", "budget", "indoor", "weak wifi"],
    icon: "extender",
    accent: 3,
  },
  {
    slug: "mini-ups-router",
    name: "Mini UPS for Router",
    brand: "Voltkeep",
    model: "VK-DC12",
    sku: "WS-UPS-12",
    category: "router-ups",
    price: naira(46500),
    inStock: true,
    warranty: "12 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "Keeps your router or ONT online for hours when power goes out.",
    problemSolved: "Your internet dies with every power cut, even though the network is fine.",
    bestFor: ["Router + ONT", "Work-from-home", "CCTV recorders on 12V"],
    notIdealFor: ["Powering laptops, TVs or fridges"],
    beforeYouBuy: [
      "Check your router's voltage (9V/12V) matches the output you select.",
      "Runtime falls as you add more devices to the same unit.",
    ],
    coverage: "n/a",
    recommendedUsers: "1-2 devices",
    specs: [
      { label: "Device type", value: "DC mini UPS" },
      { label: "Capacity", value: "10,400 mAh" },
      { label: "Outputs", value: "9V / 12V DC + USB" },
      { label: "Runtime", value: "4-8 hours with one router" },
    ],
    inBox: ["Mini UPS", "DC cable set", "Adapter"],
    accessories: [],
    alternatives: [],
    installationAvailable: false,
    tags: ["ups", "power", "internet backup", "power outage", "backup"],
    icon: "power",
    accent: 2,
  },
  {
    slug: "ceiling-access-point",
    name: "Ceiling WiFi 6 Access Point (PoE)",
    brand: "Nodewave",
    model: "NW-AP6",
    sku: "WS-AP-6",
    category: "access-points",
    price: naira(148000),
    inStock: true,
    warranty: "24 months",
    delivery: "Lagos 1-2 days · nationwide 2-4 days",
    benefit: "Professional, evenly spread WiFi for offices, hotels and large homes.",
    problemSolved: "Staff or guests keep losing WiFi as they move between rooms and floors.",
    bestFor: ["Offices, schools, hotels", "50+ devices per floor with several units", "Ceiling mounting"],
    notIdealFor: ["Homes without Ethernet cabling", "Standalone use without a router"],
    beforeYouBuy: [
      "Needs an Ethernet cable run back to a PoE switch or injector.",
      "Number of units depends on your floor plan — ask for a quick site survey.",
    ],
    coverage: "About 90-120 sqm per unit indoors",
    recommendedUsers: "40-60 devices per unit",
    specs: [
      { label: "Device type", value: "Wireless access point" },
      { label: "WiFi standard", value: "WiFi 6 (AX3000)" },
      { label: "PoE", value: "802.3af PoE in" },
      { label: "Mounting", value: "Ceiling or wall" },
      { label: "Controller", value: "Cloud/software controller supported" },
    ],
    inBox: ["Access point", "Mount kit", "PoE injector"],
    accessories: ["poe-switch-8", "cat6-indoor-5m"],
    alternatives: ["mesh-wifi-3pack"],
    installationAvailable: true,
    tags: ["access point", "poe", "office", "hotel", "ceiling", "wifi6", "managed", "many-users"],
    icon: "ap",
    accent: 1,
  },
  {
    slug: "poe-switch-8",
    name: "8-Port Gigabit PoE Switch",
    brand: "Nodewave",
    model: "NW-SW8P",
    sku: "WS-SW-8P",
    category: "network-switches",
    price: naira(132000),
    inStock: true,
    warranty: "24 months",
    delivery: "Lagos 1-2 days · nationwide 2-4 days",
    benefit: "Powers and connects access points and cameras over one cable each.",
    problemSolved: "You need more wired ports and power for ceiling access points or CCTV.",
    bestFor: ["Small offices", "Access points and IP cameras", "Rack or desk mounting"],
    notIdealFor: ["Homes with only one or two wired devices"],
    beforeYouBuy: [
      "Add up the PoE draw of your devices and keep it under the 120W budget.",
      "A switch does not create internet; it shares the line you already have.",
    ],
    coverage: "n/a",
    recommendedUsers: "Up to 8 wired devices",
    specs: [
      { label: "Device type", value: "PoE network switch" },
      { label: "Ports", value: "8 × Gigabit PoE+ · 2 × uplink" },
      { label: "PoE budget", value: "120W total" },
      { label: "Management", value: "Unmanaged with PoE priority" },
    ],
    inBox: ["Switch", "Power cord", "Rack ears"],
    accessories: ["cat6-indoor-5m"],
    alternatives: [],
    installationAvailable: true,
    tags: ["switch", "poe switch", "gigabit", "office", "unmanaged", "8 ports"],
    icon: "switch",
    accent: 3,
  },
  {
    slug: "dual-wan-business-router",
    name: "Dual-WAN Business Router",
    brand: "Nodewave",
    model: "NW-GW200",
    sku: "WS-GW-200",
    category: "business-routers",
    price: naira(236000),
    inStock: true,
    warranty: "24 months",
    delivery: "Lagos 1-2 days · nationwide 2-4 days",
    benefit: "Joins two internet lines so the office stays online when one fails.",
    problemSolved: "A single ISP outage stops all work in your office.",
    bestFor: ["Offices of 10-80 staff", "Fibre + 4G/5G backup", "Guest and staff network separation"],
    notIdealFor: ["Homes with a single internet line"],
    beforeYouBuy: [
      "You need two active internet services for failover to be meaningful.",
      "Configuration is included with our installation service.",
    ],
    coverage: "n/a (pair with access points)",
    recommendedUsers: "10-80 staff",
    specs: [
      { label: "Device type", value: "Business gateway / router" },
      { label: "WAN", value: "2 × Gigabit WAN with failover" },
      { label: "LAN ports", value: "4 × Gigabit" },
      { label: "Features", value: "VLANs, guest network, VPN, firewall" },
    ],
    inBox: ["Gateway", "Power adapter", "Rack ears"],
    accessories: ["poe-switch-8", "ceiling-access-point"],
    alternatives: ["fibre-wifi6-router"],
    installationAvailable: true,
    tags: ["business router", "firewall", "office", "dual wan", "vpn", "managed"],
    icon: "router",
    accent: 1,
  },
  {
    slug: "starlink-roof-mount",
    name: "Starlink Roof Mount Kit",
    brand: "Fixpoint",
    model: "FP-SLM1",
    sku: "WS-SL-MNT",
    category: "starlink-accessories",
    price: naira(58000),
    inStock: true,
    warranty: "12 months",
    delivery: "Lagos 1-2 days · nationwide 2-4 days",
    benefit: "Mounts a Starlink dish safely on a roof or wall with a clear sky view.",
    problemSolved: "Your dish sits on the ground with trees or a building blocking the sky.",
    bestFor: ["Roof and wall mounting", "Homes with tree obstruction", "Permanent installs"],
    notIdealFor: ["Portable/roaming use"],
    beforeYouBuy: [
      "Confirm the mount matches your dish generation before ordering.",
      "Roof work is safer with our installation team; DIY at your own risk.",
    ],
    coverage: "n/a",
    recommendedUsers: "n/a",
    specs: [
      { label: "Device type", value: "Mounting accessory" },
      { label: "Material", value: "Powder-coated steel" },
      { label: "Fit", value: "Standard / Gen 3 dish" },
      { label: "Rating", value: "Outdoor" },
    ],
    inBox: ["Mount", "Bolts and brackets", "Weather seal"],
    accessories: ["cat6-outdoor-30m", "mesh-wifi-3pack"],
    alternatives: [],
    installationAvailable: true,
    tags: ["starlink", "mount", "outdoor", "accessory"],
    icon: "mount",
    accent: 2,
  },
  {
    slug: "cat6-outdoor-30m",
    name: "Cat6 Outdoor Cable · 30 m",
    brand: "Linkline",
    model: "LL-C6O30",
    sku: "WS-CBL-O30",
    category: "ethernet-cables",
    price: naira(29500),
    inStock: true,
    warranty: "6 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "UV-resistant run from a roof dish or outdoor AP back into the building.",
    problemSolved: "Indoor cable outdoors cracks in the sun and the link fails within months.",
    bestFor: ["Starlink and outdoor runs", "Roof to router", "Building-to-building"],
    notIdealFor: ["Neat indoor desk cabling — use the indoor version"],
    beforeYouBuy: ["Measure the full route including bends before choosing a length."],
    coverage: "30 m",
    recommendedUsers: "n/a",
    specs: [
      { label: "Device type", value: "Ethernet cable" },
      { label: "Category", value: "Cat6 UTP, pure copper" },
      { label: "Rating", value: "Outdoor, UV resistant" },
      { label: "Speed", value: "1 Gbps" },
    ],
    inBox: ["30 m cable with connectors"],
    accessories: [],
    alternatives: ["cat6-indoor-5m"],
    installationAvailable: true,
    tags: ["cable", "ethernet", "outdoor", "starlink", "cat6"],
    icon: "cable",
    accent: 3,
  },
  {
    slug: "cat6-indoor-5m",
    name: "Cat6 Indoor Patch Cable · 5 m",
    brand: "Linkline",
    model: "LL-C6I5",
    sku: "WS-CBL-I5",
    category: "ethernet-cables",
    price: naira(6500),
    inStock: true,
    warranty: "6 months",
    delivery: "Lagos same/next day · nationwide 2-4 days",
    benefit: "A wired link that is always faster and steadier than WiFi.",
    problemSolved: "Your desktop, console or TV keeps buffering on WiFi.",
    bestFor: ["Desks, TVs, consoles", "Linking mesh units", "Switch to router"],
    notIdealFor: ["Outdoor runs"],
    beforeYouBuy: ["Choose a length with a little slack for tidy routing."],
    coverage: "5 m",
    recommendedUsers: "n/a",
    specs: [
      { label: "Device type", value: "Ethernet cable" },
      { label: "Category", value: "Cat6 UTP" },
      { label: "Speed", value: "1 Gbps" },
    ],
    inBox: ["5 m patch cable"],
    accessories: [],
    alternatives: ["cat6-outdoor-30m"],
    installationAvailable: false,
    tags: ["cable", "ethernet", "indoor", "cat6", "budget"],
    icon: "cable",
    accent: 1,
  },
  ...securityPowerProducts,
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const productsInCategory = (slug: string) =>
  products.filter((p) => p.category === slug || p.alsoIn?.includes(slug));
export const effectivePrice = (p: Product) => p.discountPrice ?? p.price;

export const formatNaira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });

/** Search synonyms → tags/categories, per the agreed mapping. */
const synonyms: Record<string, string[]> = {
  "cctv camera": ["camera", "cctv", "ip camera", "wifi camera"],
  cctv: ["camera", "cctv", "nvr", "dvr"],
  camera: ["camera", "cctv"],
  "solar cctv": ["solar cctv", "solar"],
  "router ups": ["ups", "power"],
  "fingerprint machine": ["biometric", "attendance", "fingerprint machine"],
  fingerprint: ["biometric", "attendance"],
  attendance: ["biometric", "attendance"],
  inverter: ["inverter", "power station", "battery", "backup"],
  "solar generator": ["power station", "solar generator"],
  "power station": ["power station"],
  battery: ["battery", "lithium"],
  solar: ["solar", "solar panel", "inverter"],
  nvr: ["nvr", "recorder"],
  dvr: ["dvr", "recorder"],
  mifi: ["mifi", "pocket wifi", "hotspot"],
  "pocket wifi": ["mifi", "pocket wifi", "hotspot"],
  hotspot: ["mifi", "hotspot"],
  modem: ["router", "sim", "4g", "5g"],
  "wifi booster": ["extender", "mesh", "wifi booster"],
  booster: ["extender", "mesh"],
  repeater: ["extender"],
  extender: ["extender", "mesh"],
  "internet backup": ["ups", "internet backup", "4g", "backup"],
  backup: ["ups", "backup", "internet backup"],
  ups: ["ups", "power"],
  "weak wifi": ["mesh", "extender", "access point"],
  starlink: ["starlink", "mount", "cable", "mesh"],
  "access point": ["access point", "poe"],
  switch: ["switch", "poe switch"],
  "poe switch": ["poe switch", "switch"],
  ethernet: ["cable", "ethernet"],
  cable: ["cable", "ethernet"],
  router: ["router"],
  "4g router": ["4g", "router"],
  "5g router": ["5g", "router"],
  "mesh wifi": ["mesh"],
  mesh: ["mesh"],
};

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = new Set<string>([q, ...q.split(/\s+/)]);
  for (const [key, mapped] of Object.entries(synonyms)) {
    if (q.includes(key)) mapped.forEach((m) => terms.add(m));
  }

  const scored = products.map((p) => {
    const haystack = [
      p.name,
      p.brand,
      p.model,
      p.benefit,
      p.category,
      categoryBySlug(p.category)?.name ?? "",
      ...p.tags,
    ]
      .join(" ")
      .toLowerCase();

    let score = 0;
    for (const term of terms) {
      if (!term || term.length < 2) continue;
      if (haystack.includes(term)) score += term.length > 3 ? 3 : 1;
      if (p.name.toLowerCase().includes(term)) score += 4;
    }
    return { p, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.p);
}

export function suggestCategories(query: string): Category[] {
  const results = searchProducts(query);
  const slugs = new Set(results.map((r) => r.category));
  return categories.filter((c) => slugs.has(c.slug) || c.name.toLowerCase().includes(query.toLowerCase()));
}

/** Filter facets per category group. */
export const filterFacets: Record<string, { label: string; tag: string }[]> = {
  home: [
    { label: "4G", tag: "4g" },
    { label: "5G", tag: "5g" },
    { label: "SIM supported", tag: "sim" },
    { label: "Portable", tag: "portable" },
    { label: "Mesh", tag: "mesh" },
    { label: "WiFi 6", tag: "wifi6" },
    { label: "Works with Starlink", tag: "starlink" },
    { label: "Many users", tag: "many-users" },
  ],
  business: [
    { label: "PoE", tag: "poe" },
    { label: "Gigabit", tag: "gigabit" },
    { label: "Managed", tag: "managed" },
    { label: "Ceiling mount", tag: "ceiling" },
    { label: "WiFi 6", tag: "wifi6" },
    { label: "Office", tag: "office" },
  ],
  security: [
    { label: "Outdoor", tag: "outdoor" },
    { label: "Indoor", tag: "indoor" },
    { label: "PoE", tag: "poe" },
    { label: "4G / SIM", tag: "sim" },
    { label: "Solar", tag: "solar" },
    { label: "Night vision", tag: "night vision" },
    { label: "Remote viewing", tag: "remote viewing" },
  ],
  power: [
    { label: "Solar", tag: "solar" },
    { label: "Lithium", tag: "lithium" },
    { label: "Portable", tag: "portable" },
    { label: "Works with Starlink", tag: "starlink" },
    { label: "Power outage backup", tag: "power outage" },
  ],
  starlink: [
    { label: "Outdoor", tag: "outdoor" },
    { label: "Mounting", tag: "mount" },
    { label: "Cabling", tag: "cable" },
    { label: "Mesh WiFi", tag: "mesh" },
  ],
};
