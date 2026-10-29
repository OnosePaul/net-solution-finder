import type { CountryCode } from "./countries";
import { products, type Product } from "./catalog";
import { solarRows } from "./solar-catalogue";
import { cctvSecurityRows, cctvNetworkRows } from "./cctv-catalogue";
import { networkingImportRows } from "./networking-import-catalogue";
import { enterpriseRows } from "./enterprise-catalogue";

/**
 * Controlled brand ecosystem. Tier decides how a brand is sold:
 * 1 consumer (online checkout), 2 professional/SME (checkout + quotes), 3 enterprise (quotation only).
 * Sourcing records (supplier, support contact, certification) are captured by staff before a model is listed.
 */
export type BrandTier = 1 | 2 | 3;
export type Brand = {
  slug: string;
  name: string;
  tier: BrandTier;
  dept: ("networking" | "security" | "power")[];
  positioning: string;
  intro: string;
  customers: string[];
  categories: string[];
  warranty: string;
  installation: string;
  solutions: string[];
  countries: CountryCode[];
  /** product.brand values that belong to this brand page */
  match?: string[];
  launch: boolean;
  notes?: string[];
};

export const tierInfo: Record<BrandTier, { name: string; short: string; sales: string }> = {
  1: { name: "Consumer & entry-level", short: "Consumer", sales: "Buy online" },
  2: { name: "Professional & SME", short: "Professional", sales: "Buy online or request a quote" },
  3: { name: "Enterprise & project", short: "Enterprise", sales: "Quotation only — sourced per approved project" },
};

const b = (x: Omit<Brand, "countries" | "launch"> & Partial<Pick<Brand, "countries" | "launch">>): Brand => ({ countries: ["NG"], launch: true, ...x });
const STD_WARRANTY = "Manufacturer warranty handled through our supplier; we log and track claims for you.";
const Q = "Supplied and installed by our team after a site survey.";

export const brands: Brand[] = [
  // Tier 1
  b({ slug: "itel", name: "itel", tier: 1, dept: ["networking", "power"], positioning: "Affordable MiFi, power and smart accessories",
    intro: "itel is a trusted, affordable consumer brand across Africa. We stock it for portable internet, power banks, power stations and entry-level energy products. It is not an enterprise networking brand.",
    customers: ["Students", "Travellers", "Renters", "Small businesses"], categories: ["mifi", "pocket-wifi", "usb-modems", "portable-power-stations", "solar-generators", "router-ups"],
    warranty: STD_WARRANTY, installation: "Not needed for most itel products.", solutions: ["portable-internet", "internet-backup", "router-backup-power"],
    notes: ["Exact itel models are added once our supplier confirms stock and warranty in Nigeria. Ask on WhatsApp for current models."] }),
  b({ slug: "tp-link", name: "TP-Link", tier: 1, dept: ["networking"], positioning: "Home WiFi, Deco mesh and 4G routers", match: ["TP-Link"],
    intro: "TP-Link covers home routers, 4G/5G routers, Deco mesh, extenders and affordable switches. For business networks see TP-Link Omada.",
    customers: ["Homes", "Small shops", "Home offices"], categories: ["4g-routers", "5g-routers", "wifi-routers", "mesh-wifi", "wifi-extenders", "network-switches", "poe-switches"],
    warranty: STD_WARRANTY, installation: "Optional — mesh installation recommended for large homes.", solutions: ["weak-wifi", "wifi-for-large-house", "wifi-for-two-storey-house", "starlink-wifi-extension"] }),
  b({ slug: "tenda", name: "Tenda", tier: 1, dept: ["networking"], positioning: "Budget routers, 4G routers and extenders",
    intro: "Tenda is our value option for renters, students and small shops who need reliable basics at a lower price.",
    customers: ["Students", "Renters", "Small shops"], categories: ["4g-routers", "wifi-routers", "wifi-extenders", "mesh-wifi"],
    warranty: STD_WARRANTY, installation: "Not needed.", solutions: ["weak-wifi", "portable-internet"] }),
  b({ slug: "mercusys", name: "Mercusys", tier: 1, dept: ["networking"], positioning: "Low-cost routers and extenders",
    intro: "Mercusys (a TP-Link sister brand) makes simple, low-cost routers, extenders and USB adapters.",
    customers: ["Students", "Renters", "Price-sensitive homes"], categories: ["wifi-routers", "wifi-extenders", "mesh-wifi"],
    warranty: STD_WARRANTY, installation: "Not needed.", solutions: ["weak-wifi"] }),
  b({ slug: "d-link", name: "D-Link", tier: 1, dept: ["networking"], positioning: "Routers, switches and cabling",
    intro: "D-Link routers, switches and structured cabling for homes and small offices.", customers: ["Homes", "Small offices"],
    categories: ["wifi-routers", "network-switches", "ethernet-cables"], warranty: STD_WARRANTY, installation: "Optional.", solutions: ["office-network"] }),
  b({ slug: "huawei", name: "Huawei", tier: 1, dept: ["networking"], positioning: "Mobile broadband, 5G CPE and fibre ONTs",
    intro: "Huawei is widely used across Africa for 4G/5G routers, MiFi, USB modems and fibre ONTs. Huawei Enterprise networking is sold separately by quotation.",
    customers: ["Homes", "SMEs", "ISPs"], categories: ["5g-routers", "4g-routers", "mifi", "usb-modems", "fibre-gpon"],
    warranty: STD_WARRANTY, installation: "Not needed for consumer devices.", solutions: ["internet-backup", "portable-internet"] }),
  b({ slug: "zte", name: "ZTE", tier: 1, dept: ["networking"], positioning: "5G routers, MiFi and GPON",
    intro: "ZTE makes popular 5G indoor routers, MiFi devices and fibre/GPON equipment used by African operators.",
    customers: ["Homes", "SMEs", "ISPs"], categories: ["5g-routers", "4g-routers", "mifi", "fibre-gpon"],
    warranty: STD_WARRANTY, installation: "Not needed.", solutions: ["internet-backup"] }),
  b({ slug: "ezviz", name: "Ezviz", tier: 1, dept: ["security"], positioning: "Self-install WiFi and 4G smart cameras",
    intro: "Ezviz (Hikvision's consumer brand) makes app-based WiFi cameras, 4G battery cameras and doorbells you can install yourself.",
    customers: ["Homes", "Small shops", "Short-lets"], categories: ["wifi-cameras", "4g-cctv-cameras", "indoor-cameras", "video-doorbells"],
    warranty: STD_WARRANTY, installation: "Optional.", solutions: ["home-security", "shop-security", "solar-cctv"] }),
  b({ slug: "imou", name: "Imou", tier: 1, dept: ["security"], positioning: "Affordable smart cameras",
    intro: "Imou (Dahua's consumer brand) offers low-cost indoor, outdoor and pan-and-tilt WiFi cameras.",
    customers: ["Homes", "Small shops"], categories: ["wifi-cameras", "indoor-cameras", "outdoor-cameras"],
    warranty: STD_WARRANTY, installation: "Not needed.", solutions: ["home-security"] }),
  b({ slug: "felicity-solar", name: "Felicity Solar", tier: 1, dept: ["power"], positioning: "Entry inverters, lithium and panels", match: ["Felicity Solar"],
    intro: "Felicity is a well-known Nigerian-market solar brand for entry and mid-level inverters, lithium batteries and panels.",
    customers: ["Homes", "Small shops"], categories: ["hybrid-inverters", "inverters", "lithium-batteries", "tubular-batteries", "solar-panels", "charge-controllers"],
    warranty: STD_WARRANTY, installation: "Required — qualified installer.", solutions: ["cctv-backup-power", "router-backup-power"] }),
  b({ slug: "must", name: "MUST", tier: 1, dept: ["power"], positioning: "Budget hybrid inverters",
    intro: "MUST offers affordable hybrid and off-grid inverters for small homes and shops.", customers: ["Homes", "Small shops"],
    categories: ["hybrid-inverters", "inverters", "charge-controllers"], warranty: STD_WARRANTY, installation: "Required.", solutions: ["cctv-backup-power"] }),
  b({ slug: "ecoflow", name: "EcoFlow", tier: 1, dept: ["power"], positioning: "Portable power stations",
    intro: "EcoFlow power stations give plug-and-play backup for routers, laptops and Starlink — no installation.",
    customers: ["Renters", "Remote workers", "Starlink users"], categories: ["portable-power-stations", "solar-generators"],
    warranty: STD_WARRANTY, installation: "Not needed.", solutions: ["solar-for-starlink", "internet-backup"] }),
  b({ slug: "bluetti", name: "BLUETTI", tier: 1, dept: ["power"], positioning: "Portable power stations",
    intro: "BLUETTI makes LiFePO4 power stations from compact router backup to larger home units.", customers: ["Students", "Renters", "Small offices"],
    categories: ["portable-power-stations", "solar-generators"], warranty: STD_WARRANTY, installation: "Not needed.", solutions: ["router-backup-power", "solar-for-starlink"] }),
  b({ slug: "porodo", name: "Porodo", tier: 1, dept: ["power"], positioning: "Power banks and chargers", launch: false,
    intro: "Porodo power banks, chargers and cables.", customers: ["Everyone"], categories: ["portable-power-stations"], warranty: STD_WARRANTY, installation: "Not needed.", solutions: [] }),

  // Tier 2
  b({ slug: "ubiquiti", name: "Ubiquiti", tier: 2, dept: ["networking", "security"], positioning: "UniFi and airMAX professional WiFi and links",
    intro: "Ubiquiti UniFi (gateways, access points, switches, cameras) and airMAX/UISP (outdoor links and ISP gear). Every Ubiquiti product can be ordered with installation and configuration.",
    customers: ["Premium homes", "Offices", "Hotels", "Schools", "Churches", "ISPs"], categories: ["access-points", "outdoor-access-points", "network-switches", "poe-switches", "business-routers"],
    warranty: STD_WARRANTY, installation: "Installation and configuration offered on every product.", solutions: ["office-network", "connect-multiple-buildings", "remote-site-connectivity"] }),
  b({ slug: "mikrotik", name: "MikroTik", tier: 2, dept: ["networking"], positioning: "RouterOS routers, CPE and wireless links",
    intro: "MikroTik is a favourite of ISPs, WISPs and IT teams for load balancing, VPN, hotspot management and multi-WAN. Each product shows a difficulty level.",
    customers: ["ISPs & WISPs", "Corporate IT", "Hotels", "Advanced home users"], categories: ["business-routers", "wifi-routers", "outdoor-access-points", "network-switches", "sfp-modules"],
    warranty: STD_WARRANTY, installation: "Professional configuration recommended.", solutions: ["office-network", "connect-multiple-buildings"] }),
  b({ slug: "rf-elements", name: "RF Elements", tier: 2, dept: ["networking"], positioning: "High-performance 5 GHz antennas for WISPs and outdoor links",
    intro: "RF Elements horn and sector antennas focus the signal into a clean beam with near-zero side lobes — the professional choice for noise-heavy tower sites, point-to-multipoint coverage and building-to-building links.",
    customers: ["ISPs & WISPs", "Estates", "Campuses", "Network installers"], categories: ["network-antennas", "outdoor-access-points"],
    warranty: STD_WARRANTY, installation: "Professional pole mounting and alignment recommended.", solutions: ["connect-multiple-buildings", "office-network"] }),
  b({ slug: "tp-link-omada", name: "TP-Link Omada", tier: 2, dept: ["networking"], positioning: "Affordable managed business networks",
    intro: "Omada gateways, access points, switches and controllers — centrally managed business networking at SME prices.",
    customers: ["Small offices", "Hotels", "Schools", "Retail"], categories: ["business-routers", "access-points", "poe-switches", "managed-switches", "vpn-routers"],
    warranty: STD_WARRANTY, installation: "Recommended.", solutions: ["office-network"] }),
  b({ slug: "cambium", name: "Cambium Networks", tier: 2, dept: ["networking"], positioning: "Outdoor wireless and ISP networks",
    intro: "Cambium point-to-point, point-to-multipoint and enterprise WiFi.", customers: ["ISPs", "Estates", "Campuses"], categories: ["outdoor-access-points", "access-points"],
    warranty: STD_WARRANTY, installation: Q, solutions: ["connect-multiple-buildings"] }),
  b({ slug: "grandstream", name: "Grandstream", tier: 2, dept: ["networking", "security"], positioning: "Access points, switches, IP phones and intercoms", launch: true,
    intro: "Grandstream WiFi, networking and door systems for offices.", customers: ["Offices", "Hotels"], categories: ["access-points", "managed-switches", "ip-phones", "conference-phones", "dect-phones", "phone-accessories", "video-intercoms"], warranty: STD_WARRANTY, installation: "Recommended.", solutions: ["office-network"] }),
  b({ slug: "hikvision", name: "Hikvision", tier: 2, dept: ["security"], positioning: "IP, ColorVu and Turbo HD CCTV",
    intro: "Hikvision IP and Turbo HD cameras, ColorVu and AcuSense ranges, NVRs/DVRs, intercoms and access control. Widely supported by installers across Africa.",
    customers: ["Homes", "Shops", "Offices", "Warehouses", "Schools"], categories: ["ip-cameras", "dome-cameras", "bullet-cameras", "ptz-cameras", "nvrs", "dvrs", "video-intercoms", "access-control"],
    warranty: STD_WARRANTY, installation: "Recommended; installation offered on every CCTV product.", solutions: ["home-security", "office-cctv", "shop-security", "warehouse-surveillance"] }),
  b({ slug: "dahua", name: "Dahua", tier: 2, dept: ["security"], positioning: "HDCVI, IP and WizSense CCTV",
    intro: "Dahua HDCVI and IP cameras, WizSense AI range, NVRs/DVRs, access control and thermal cameras.",
    customers: ["Shops", "Offices", "Warehouses", "Estates"], categories: ["ip-cameras", "bullet-cameras", "dome-cameras", "ptz-cameras", "nvrs", "dvrs", "access-control"],
    warranty: STD_WARRANTY, installation: "Recommended.", solutions: ["office-cctv", "warehouse-surveillance"] }),
  b({ slug: "uniview", name: "Uniview", tier: 2, dept: ["security"], positioning: "Value IP surveillance",
    intro: "Uniview IP cameras, NVRs and AI cameras for commercial systems at competitive prices.", customers: ["Shops", "Schools", "Offices"],
    categories: ["ip-cameras", "bullet-cameras", "dome-cameras", "nvrs"], warranty: STD_WARRANTY, installation: "Recommended.", solutions: ["shop-security", "office-cctv"] }),
  b({ slug: "tiandy", name: "Tiandy", tier: 2, dept: ["security"], positioning: "IP cameras and recorders", launch: false,
    intro: "Tiandy cameras and NVRs.", customers: ["Shops", "Offices"], categories: ["ip-cameras", "nvrs"], warranty: STD_WARRANTY, installation: "Recommended.", solutions: [] }),
  b({ slug: "zkteco", name: "ZKTeco", tier: 2, dept: ["security"], positioning: "Biometric attendance and access control",
    intro: "ZKTeco fingerprint and face attendance, RFID readers, access panels, electric locks and turnstiles.",
    customers: ["Offices", "Schools", "Factories", "Hospitals"], categories: ["biometric-attendance", "access-control", "electric-locks"],
    warranty: STD_WARRANTY, installation: "Recommended.", solutions: ["office-cctv"] }),
  b({ slug: "growatt", name: "Growatt", tier: 2, dept: ["power"], positioning: "Off-grid and hybrid inverters",
    intro: "Growatt off-grid, hybrid and grid-tie inverters with monitoring.", customers: ["Homes", "Offices", "Commercial"],
    categories: ["hybrid-inverters", "inverters"], warranty: STD_WARRANTY, installation: "Required.", solutions: ["cctv-backup-power", "solar-for-starlink"] }),
  b({ slug: "deye", name: "Deye", tier: 2, dept: ["power"], positioning: "Hybrid inverters with app monitoring",
    intro: "Deye hybrid inverters are an installer favourite for homes, offices and commercial systems.", customers: ["Larger homes", "Offices", "Clinics"],
    categories: ["hybrid-inverters"], warranty: STD_WARRANTY, installation: "Required — commissioned by our installers.", solutions: ["cctv-backup-power", "solar-for-starlink"] }),
  b({ slug: "sunsynk", name: "Sunsynk", tier: 2, dept: ["power"], positioning: "Hybrid inverters", launch: true,
    intro: "Sunsynk hybrid inverters and monitoring for homes and businesses.", customers: ["Homes", "Offices"], categories: ["hybrid-inverters"], warranty: STD_WARRANTY, installation: "Required.", solutions: [] }),
  b({ slug: "victron", name: "Victron Energy", tier: 2, dept: ["power"], positioning: "Premium modular power systems", match: ["Victron Energy"],
    intro: "Victron MultiPlus and Quattro inverters, MPPT controllers, Cerbo GX monitoring and battery monitors for critical and off-grid systems.",
    customers: ["Banks", "Clinics", "Telecom sites", "Premium homes"], categories: ["inverters", "charge-controllers"], warranty: STD_WARRANTY, installation: Q, solutions: ["remote-site-connectivity"] }),
  b({ slug: "pylontech", name: "Pylontech", tier: 2, dept: ["power"], positioning: "Stackable 48V lithium batteries",
    intro: "Pylontech LiFePO4 modules compatible with most major hybrid inverters.", customers: ["Homes", "Offices"], categories: ["lithium-batteries", "solar-batteries"], warranty: STD_WARRANTY, installation: "Required.", solutions: [] }),
  b({ slug: "dyness", name: "Dyness", tier: 2, dept: ["power"], positioning: "Lithium storage", intro: "Dyness low- and high-voltage lithium storage.", customers: ["Homes", "Offices"], categories: ["lithium-batteries"], warranty: STD_WARRANTY, installation: "Required.", solutions: [] }),
  b({ slug: "jinkosolar", name: "JinkoSolar", tier: 2, dept: ["power"], positioning: "Tier-1 solar panels", intro: "JinkoSolar mono panels for home and commercial arrays.", customers: ["Homes", "Commercial"], categories: ["solar-panels"], warranty: STD_WARRANTY, installation: "Required.", solutions: [] }),
  b({ slug: "ja-solar", name: "JA Solar", tier: 2, dept: ["power"], positioning: "Tier-1 solar panels", intro: "JA Solar high-output mono panels.", customers: ["Homes", "Commercial"], categories: ["solar-panels"], warranty: STD_WARRANTY, installation: "Required.", solutions: [] }),
  b({ slug: "longi", name: "LONGi", tier: 2, dept: ["power"], positioning: "Tier-1 solar panels", intro: "LONGi Hi-MO mono panels.", customers: ["Homes", "Commercial"], categories: ["solar-panels"], warranty: STD_WARRANTY, installation: "Required.", solutions: [] }),

  // Tier 3 — quotation
  ...([
    ["cisco", "Cisco", ["networking"], "Enterprise switching, routing, security and IP phones", ["managed-switches", "firewalls", "business-routers", "access-points", "ip-phones"]],
    ["hpe-aruba", "HPE Aruba", ["networking"], "Enterprise WiFi and switching", ["access-points", "managed-switches"]],
    ["huawei-enterprise", "Huawei Enterprise", ["networking"], "Campus, data-centre and ISP networks", ["managed-switches", "access-points", "fibre-gpon"]],
    ["juniper", "Juniper", ["networking"], "Carrier and enterprise routing", ["business-routers", "managed-switches", "firewalls"]],
    ["ruijie", "Ruijie", ["networking", "power"], "Ruijie and Reyee WiFi, routing, switching and network accessories", ["access-points", "outdoor-access-points", "wifi-routers", "business-routers", "network-switches", "managed-switches", "poe-switches", "sfp-modules", "network-antennas", "network-accessories", "power-supplies"]],
    ["fiberhome", "FiberHome", ["networking"], "Fibre and GPON for operators", ["fibre-gpon"]],
    ["nokia", "Nokia", ["networking"], "Operator fibre and IP networks", ["fibre-gpon"]],
    ["axis", "Axis", ["security"], "Premium IP surveillance", ["ip-cameras", "ptz-cameras"]],
    ["bosch", "Bosch", ["security"], "Premium surveillance and intrusion", ["ip-cameras", "alarm-systems"]],
    ["hanwha-vision", "Hanwha Vision", ["security"], "Wisenet enterprise surveillance", ["ip-cameras", "ptz-cameras"]],
    ["huawei-solar", "Huawei Solar", ["power"], "Commercial inverters and storage", ["hybrid-inverters"]],
    ["sungrow", "Sungrow", ["power"], "Commercial and utility inverters", ["hybrid-inverters", "inverters"]],
    ["sma", "SMA", ["power"], "Premium solar inverters", ["inverters"]],
    ["goodwe", "GoodWe", ["power"], "Hybrid and commercial inverters", ["hybrid-inverters"]],
    ["byd", "BYD", ["power"], "High-voltage battery systems", ["lithium-batteries"]],
    ["canadian-solar", "Canadian Solar", ["power"], "Tier-1 panels for projects", ["solar-panels"]],
    ["trina-solar", "Trina Solar", ["power"], "Tier-1 panels for projects", ["solar-panels"]],
  ] as const).map(([slug, name, dept, positioning, cats]) => b({
    slug, name, tier: 3, dept: [...dept], positioning, categories: [...cats],
    intro: `${name} equipment is supplied for approved projects. We don't hold large stock — our sales team sources the exact model, licensing and support terms for your quotation.`,
    customers: dept[0] === "power" ? ["Commercial sites", "Telecom sites", "Government", "Estates"] : ["Banks & fintech", "Telecoms", "Government", "Hospitals", "Universities", "Multi-branch companies"],
    warranty: "Per manufacturer and support contract, agreed in the quotation.", installation: Q,
    solutions: dept[0] === "security" ? ["warehouse-surveillance"] : dept[0] === "power" ? ["remote-site-connectivity"] : ["office-network", "connect-multiple-buildings"],
    launch: !["fiberhome", "nokia", "huawei-solar", "goodwe", "canadian-solar", "trina-solar"].includes(slug),
  })),

  // Expanded networking range
  ...([
    ["fortinet", "Fortinet", 2, "FortiGate firewalls, FortiAP and security licences", ["firewalls", "network-licences", "access-points"], "Fortinet FortiGate firewalls protect office and branch networks; FortiGuard subscriptions add web filtering, IPS and antivirus.", ["Fortinet", "FortiGate"]],
    ["netgear", "NETGEAR", 1, "Nighthawk routers, Orbi mesh and business switches", ["wifi-routers", "mesh-wifi", "network-switches"], "NETGEAR makes Nighthawk gaming routers, Orbi mesh systems and plug-and-play switches for homes and small offices.", null],
    ["asus", "ASUS", 1, "Gaming routers and ZenWiFi mesh", ["wifi-routers", "mesh-wifi", "wifi-adapters"], "ASUS routers and ZenWiFi mesh systems, including ROG gaming models and DSL modem routers.", null],
    ["synology", "Synology", 2, "NAS storage for offices and homes", ["nas-storage"], "Synology DiskStation and RackStation NAS units centralise files, backups and CCTV recording with easy management software.", null],
    ["qnap", "QNAP", 2, "NAS and network storage", ["nas-storage"], "QNAP NAS systems for file sharing, virtualisation and backups.", null],
    ["asustor", "Asustor", 2, "Affordable NAS storage", ["nas-storage"], "Asustor NAS units for home media and small-office backups.", null],
    ["zyxel", "Zyxel", 2, "Business firewalls, switches and routers", ["firewalls", "managed-switches", "business-routers"], "Zyxel USG firewalls, Nebula switches and routers for SMEs.", null],
    ["linksys", "Linksys", 1, "Home routers and Velop mesh", ["wifi-routers", "mesh-wifi"], "Linksys routers and Velop mesh for homes.", null],
    ["sophos", "Sophos", 2, "XGS firewalls and security", ["firewalls", "network-licences"], "Sophos firewalls with synchronised security for offices.", null],
    ["watchguard", "WatchGuard", 2, "Firebox firewalls", ["firewalls", "network-licences"], "WatchGuard Firebox appliances and security subscriptions.", null],
    ["sonicwall", "SonicWall", 2, "Business firewalls", ["firewalls"], "SonicWall TZ and NSa firewalls for SMEs and branches.", null],
    ["teltonika", "Teltonika", 2, "Industrial 4G/5G routers", ["4g-routers", "business-routers"], "Teltonika RUT routers are rugged cellular routers for sites, ATMs and remote monitoring.", null],
    ["draytek", "DrayTek", 2, "VPN and DSL business routers", ["business-routers", "access-points"], "DrayTek Vigor routers for VPN, load balancing and DSL.", null],
    ["starlink", "Starlink", 1, "Satellite internet kits and accessories", ["starlink-accessories"], "Official Starlink kits, mesh routers, mounts and cables. The Starlink subscription is paid directly to Starlink.", ["Starlink"]],
    ["apc", "APC", 2, "UPS systems, surge protection and power management", ["ups-systems", "surge-protection", "rack-pdus", "network-monitoring"], "APC by Schneider Electric supplies Back-UPS units for homes and small offices and Smart-UPS systems for comms rooms, plus surge protection and rack power distribution. Larger online and modular systems are supplied by quotation.", null],
    ["wd", "WD", 1, "My Cloud network storage", ["nas-storage"], "Western Digital My Cloud NAS for home and small-office storage.", null],
  ] as const).map(([slug, name, tier, positioning, cats, intro, match]) => b({
    slug, name, tier, dept: ["networking"], positioning, categories: [...cats], intro,
    ...(match ? { match: [...match] } : {}),
    customers: tier === 1 ? ["Homes", "Home offices", "Small offices"] : ["SMEs", "Offices", "Schools", "Multi-branch companies"],
    warranty: STD_WARRANTY, installation: tier === 1 ? "Optional — most customers set up themselves." : "Configuration by our engineers is recommended.",
    solutions: ["office-network"],
  })),
  ...([
    ["extreme-networks", "Extreme Networks", "Enterprise switching and wireless", ["managed-switches", "access-points"]],
    ["extron", "Extron", "Enterprise AV distribution and cabling", ["network-accessories"]],
    ["crestron", "Crestron", "Enterprise AV and control", ["network-accessories"]],
  ] as const).map(([slug, name, positioning, cats]) => b({
    slug, name, tier: 3, dept: ["networking"], positioning, categories: [...cats],
    intro: `${name} equipment is supplied for approved projects. Our sales team sources the exact model, licensing and support terms for your quotation.`,
    customers: ["Banks & fintech", "Government", "Universities", "Large offices"], warranty: "Per manufacturer and support contract, agreed in the quotation.", installation: Q, solutions: ["office-network"],
  })),

  // Added brands
  b({ slug: "honeywell", name: "Honeywell", tier: 2, dept: ["security"], positioning: "Professional intruder alarms and sensors",
    intro: "Honeywell (now sold under Honeywell Home / Resideo for security) makes professional alarm panels and detectors used by installers worldwide.",
    customers: ["Homes", "Shops", "Offices", "Estates"], categories: ["alarm-systems", "motion-sensors", "door-sensors", "sirens"],
    warranty: STD_WARRANTY, installation: "Alarm panels need programming by a trained installer.", solutions: ["home-security", "shop-security", "office-cctv"] }),
  b({ slug: "allied-telesis", name: "Allied Telesis", tier: 2, dept: ["networking"], positioning: "Managed and PoE switches for offices and campuses",
    intro: "Allied Telesis builds managed switches used in hospitals, schools and corporate networks. Smart switches can be bought online; Layer 3 and core switches are supplied by quotation.",
    customers: ["Offices", "Hospitals", "Schools", "Banks"], categories: ["managed-switches", "poe-switches", "network-switches", "sfp-modules"],
    warranty: STD_WARRANTY, installation: "Configuration by our network engineers recommended.", solutions: ["office-network", "office-cctv"] }),
  b({ slug: "valrack-netrack", name: "Valrack / Netrack", tier: 2, dept: ["networking"], positioning: "Wall and floor network cabinets", match: ["Valrack", "Netrack"],
    intro: "Valrack and Netrack are widely used rack brands for wall cabinets and floor-standing server cabinets in Nigerian offices and comms rooms.",
    customers: ["Shops", "Offices", "Schools", "Server rooms"], categories: ["network-racks", "patch-panels"],
    warranty: STD_WARRANTY, installation: "Wall cabinets should be fixed to solid masonry; floor cabinets need delivery and positioning.", solutions: ["office-network", "office-cctv"] }),
  b({ slug: "megarack", name: "MegaRack", tier: 2, dept: ["networking"], positioning: "Affordable wall and floor network cabinets",
    intro: "MegaRack cabinets tidy switches, patch panels and recorders into lockable wall-mount and floor-standing enclosures for shops, offices and comms rooms.",
    customers: ["Shops", "Offices", "Schools", "Server rooms"], categories: ["network-racks"],
    warranty: STD_WARRANTY, installation: "Wall cabinets should be fixed to solid masonry; floor cabinets need delivery and positioning.", solutions: ["office-network", "office-cctv"] }),
  b({ slug: "commscope", name: "CommScope", tier: 2, dept: ["networking"], positioning: "SYSTIMAX structured cabling",
    intro: "CommScope (SYSTIMAX) supplies structured cabling — copper and fibre cable, patch panels and connectivity — for offices and data rooms.",
    customers: ["Offices", "Banks", "Data rooms", "Installers"], categories: ["ethernet-cables", "patch-panels", "fibre-cables", "rj45-connectors"],
    warranty: "Extended system warranty only applies to certified installations.", installation: "Structured cabling should be installed and tested by our team.", solutions: ["office-network", "connect-multiple-buildings"] }),
  b({ slug: "dintek", name: "Dintek", tier: 2, dept: ["networking"], positioning: "Structured cabling and connectivity",
    intro: "Dintek supplies Cat5e/Cat6/Cat6A cabling, patch panels, keystone jacks and connectors for office and comms-room cabling projects.",
    customers: ["Offices", "Schools", "Data rooms", "Installers"], categories: ["ethernet-cables", "patch-panels", "rj45-connectors"],
    warranty: STD_WARRANTY, installation: "Cabling should be installed and certified by our team.", solutions: ["office-network", "connect-multiple-buildings"] }),
  b({ slug: "molex", name: "Molex", tier: 2, dept: ["networking"], positioning: "Copper and fibre structured cabling",
    intro: "Molex premise networks supplies Cat6 cable, patch panels and fibre connectivity for commercial cabling projects.",
    customers: ["Offices", "Estates", "Installers"], categories: ["ethernet-cables", "patch-panels", "fibre-cables", "rj45-connectors"],
    warranty: STD_WARRANTY, installation: "Recommended for tested, labelled installations.", solutions: ["office-network", "office-cctv"] }),
  b({ slug: "mean-well", name: "Mean Well", tier: 2, dept: ["security", "power"], positioning: "Reliable 12V/24V power supplies", match: ["Mean Well"],
    intro: "Mean Well makes industrial power supplies used to power CCTV, access control, alarms and LED lighting.",
    customers: ["CCTV installers", "Access control installers", "Lighting projects"], categories: ["camera-power-supplies", "dc-lighting"],
    warranty: "3-year Mean Well warranty handled through our supplier.", installation: "Open-frame and DIN-rail units must be fitted in an enclosure by a technician.", solutions: ["office-cctv", "cctv-backup-power"] }),
  ...([
    ["hid", "HID", 2, "Identity and smart-card readers", ["card-readers"]],
    ["kensington", "Kensington", 1, "Physical security locks for laptops", ["laptop-locks"]],
    ["deftun", "Deftun", 2, "Magnetic-stripe readers and encoders", ["card-readers"]],
    ["x-sense", "X-Sense", 1, "Connected and standalone smoke alarms", ["smoke-alarms"]],
    ["first-alert", "First Alert", 1, "Residential smoke alarms", ["smoke-alarms"]],
    ["yi-technology", "YI Technology", 1, "App-connected home cameras", ["wifi-cameras"]],
    ["annke", "ANNKE", 1, "Home and small-business CCTV systems", ["dome-cameras"]],
    ["foscam", "Foscam", 1, "Indoor and outdoor IP cameras", ["wifi-cameras", "bullet-cameras", "ptz-cameras"]],
    ["arlo", "Arlo", 1, "Wireless smart-home cameras", ["wifi-cameras"]],
    ["lorex", "Lorex", 1, "Home monitoring and add-on cameras", ["baby-monitor-cameras"]],
    ["engenius", "EnGenius", 2, "Network-connected security cameras", ["dome-cameras", "indoor-cameras"]],
    ["belkin", "Belkin", 1, "Connected home cameras", ["wifi-cameras"]],
    ["canon-security", "Canon", 2, "Professional network cameras", ["dome-cameras"]],
    ["swann", "Swann", 1, "Home and small-business surveillance", ["hidden-cameras"]],
    ["zebra", "Zebra", 2, "ID card printing systems", ["card-printers"]],
    ["secugen", "SecuGen", 2, "Biometric fingerprint readers", ["fingerprint-scanners"]],
    ["id-tech", "ID Tech", 2, "Card and credential readers", ["card-readers"]],
    ["dri-mark", "Dri-Mark", 1, "Counterfeit-detection tools", ["counterfeit-detectors"]],
    ["star-micronics", "Star Micronics", 2, "Point-of-sale cash drawers", ["security-cash-drawers"]],
    ["amazon-security", "Amazon", 1, "Lockable storage for documents and valuables", ["security-safes"]],
    ["vdo360", "VDO360", 2, "USB PTZ cameras", ["ptz-cameras"]],
    ["defender", "Defender", 1, "Visible security deterrents", ["dummy-cameras"]],
    ["rear-view-safety", "Rear View Safety", 2, "Vehicle camera systems", ["vehicle-cameras"]],
  ] as const).map(([slug, name, tier, positioning, cats]) => b({
    slug, name, tier, dept: ["security"], positioning, categories: [...cats],
    intro: `${name} products for physical security, safety and authorised identity workflows. Exact model compatibility and current availability are confirmed before payment.`,
    customers: tier === 1 ? ["Homes", "Small businesses"] : ["Offices", "Retail", "Security teams", "Installers"],
    warranty: STD_WARRANTY, installation: tier === 1 ? "Optional; check each product page." : "Professional setup is recommended for integrated systems.",
    solutions: ["home-security", "shop-security", "office-cctv"],
  })),
  // Samsung is listed for cameras and for portable storage, so the page covers both.
  b({ slug: "samsung-security", name: "Samsung", tier: 2, dept: ["security", "networking"], positioning: "Professional IP cameras and portable storage",
    intro: "Samsung supplies professional and home IP cameras, plus portable solid-state drives for carrying and backing up large files. Exact model, region and warranty are confirmed on WhatsApp before payment.",
    customers: ["Homes", "Shops", "Offices", "Creators"], categories: ["bullet-cameras", "ptz-cameras", "nas-storage"],
    warranty: STD_WARRANTY, installation: "Cameras need positioning and app setup by a technician; portable drives need none.", solutions: ["home-security", "office-cctv"] }),

  // Radio, satellite and GPS range
  ...([
    ["motorola", "Motorola", 2, "Consumer and professional two-way radios", ["two-way-radios"]],
    ["kenwood", "Kenwood", 2, "Professional handheld radios", ["two-way-radios"]],
    ["arcshell", "Arcshell", 1, "Budget rechargeable walkie-talkies", ["two-way-radios"]],
    ["cobra", "Cobra", 1, "Vehicle and handheld CB radios", ["cb-radios"]],
    ["uniden", "Uniden", 1, "CB radios for vehicles and fleets", ["cb-radios"]],
    ["midland", "Midland", 1, "Compact CB radios", ["cb-radios"]],
    ["garmin", "Garmin", 2, "Rugged handheld GPS and radio navigators", ["gps-navigators", "two-way-radios"]],
    ["iridium", "Iridium", 2, "Global-coverage satellite phones", ["satellite-phones"]],
    ["thuraya", "Thuraya", 2, "Regional satellite phones", ["satellite-phones"]],
    ["inmarsat", "Inmarsat", 2, "IsatPhone satellite handsets", ["satellite-phones"]],
    ["sattrans", "Sattrans", 2, "Satellite phone docking units", ["satellite-phones"]],
    ["satstation", "SatStation", 2, "Satellite phone cradles", ["satellite-phones"]],
  ] as const).map(([slug, name, tier, positioning, cats]) => b({
    slug, name, tier, dept: ["networking"], positioning, categories: [...cats],
    intro: `${name} communication products for teams that need to stay in touch beyond mobile coverage. Frequency, airtime, licensing and current availability are confirmed before payment.`,
    customers: tier === 1 ? ["Families", "Small teams", "Drivers"] : ["Security teams", "Remote sites", "NGOs", "Field operations"],
    warranty: STD_WARRANTY,
    installation: "Handhelds are ready to use; vehicle radios need antenna fitting and professional radios may need frequency programming.",
    solutions: ["office-network"],
  })),
  // Power management range
  ...([
    ["anker", "Anker", 1, ["power"], "Portable power stations and power banks", ["portable-power-stations", "power-banks"]],
    ["goal-zero", "Goal Zero", 2, ["power"], "Expedition-grade portable power stations", ["portable-power-stations"]],
    ["renogy", "Renogy", 2, ["power"], "Portable power and solar charging", ["portable-power-stations", "solar-panels"]],
    ["zendure", "Zendure", 2, ["power"], "High-capacity portable power stations", ["portable-power-stations"]],
    ["geneverse", "Geneverse", 2, ["power"], "Lithium home backup power stations", ["portable-power-stations"]],
    ["agfaphoto", "AgfaPhoto", 1, ["power"], "Portable power stations", ["portable-power-stations"]],
    ["duracell", "Duracell", 1, ["power"], "Portable charging hubs and batteries", ["power-banks"]],
    ["cyberpower", "CyberPower", 2, ["power"], "UPS systems and mobile inverters", ["ups-systems", "inverters"]],
    ["tripp-lite", "Tripp Lite", 2, ["power"], "UPS, inverters and power distribution", ["ups-systems", "inverters", "rack-pdus"]],
    ["eaton", "Eaton", 2, ["power"], "UPS and power protection", ["ups-systems"]],
    ["mercury-power", "Mercury", 1, ["power"], "Affordable UPS units for homes and shops", ["ups-systems"]],
    ["maxtron", "Maxtron", 1, ["power"], "Entry-level UPS units", ["ups-systems"]],
    ["xantrex", "Xantrex", 2, ["power"], "Inverter/chargers for vehicles and off-grid use", ["inverters"]],
    ["power-bright", "Power Bright", 1, ["power"], "Compact DC to AC inverters", ["inverters"]],
    ["thermocool", "Thermocool", 1, ["power"], "Petrol generator sets for homes and shops", ["generators"]],
    ["champion-power", "Champion", 1, ["power"], "Portable petrol generators", ["generators"]],
    ["durostar", "DuroStar", 1, ["power"], "Portable generator sets", ["generators"]],
    ["firman", "Firman", 1, ["power"], "Inverter and portable generators", ["generators"]],
    ["noco", "NOCO", 1, ["power"], "Smart battery chargers and maintainers", ["power-supplies"]],
    ["skyrc", "SkyRC", 1, ["power"], "Balance chargers for battery packs", ["power-supplies"]],
    ["kmc", "KMC", 1, ["power"], "Surge-protected power strips", ["surge-protection"]],
    ["bayco", "Bayco", 1, ["power"], "Extension cord reels and work power", ["power-cables"]],
    ["lms-data", "LMS Data", 2, ["power"], "Rackmount power distribution units", ["rack-pdus"]],
  ] as const).map(([slug, name, tier, dept, positioning, cats]) => b({
    slug, name, tier, dept: [...dept], positioning, categories: [...cats],
    intro: `${name} power products supplied with the ratings, warranty terms and availability confirmed before payment. Size any backup on your real load in watts.`,
    customers: tier === 1 ? ["Homes", "Shops", "Small offices"] : ["Offices", "Comms rooms", "Installers", "Sites"],
    warranty: STD_WARRANTY,
    installation: tier === 1 ? "Most units are plug-and-play; generators and inverters need a qualified electrician." : "Fitting and electrical connection by qualified technicians is recommended.",
    solutions: ["cctv-backup-power", "office-network"],
  })),
  ...([
    ["cummins", "Cummins", ["generators"]],
    ["fg-wilson", "FG Wilson", ["generators"]],
    ["pramac", "Pramac", ["generators"]],
  ] as const).map(([slug, name, cats]) => b({
    slug, name, tier: 3, dept: ["power"], positioning: "Industrial diesel generator sets", categories: [...cats],
    intro: `${name} diesel generator sets are supplied for approved projects. Our team confirms sizing, installation, changeover, fuel and service terms in your quotation.`,
    customers: ["Factories", "Hospitals", "Estates", "Large offices"],
    warranty: "Per manufacturer and service agreement, confirmed in the quotation.",
    installation: Q, solutions: ["cctv-backup-power"],
  })),
  ...([
    ["dell", "Dell", 2, "Docking stations and laptop power", ["network-accessories", "power-supplies"]],
    ["hp-power", "HP", 2, "Docking and power accessories", ["network-accessories", "power-supplies"]],
    ["logitech", "Logitech", 1, "Conference room cables and accessories", ["network-accessories"]],
    ["plantronics", "Plantronics", 2, "Headset cables and adapters", ["network-accessories"]],
    ["poly", "Poly", 2, "Conference phone power kits and accessories", ["power-supplies", "network-accessories"]],
    ["jabra", "Jabra", 2, "Headset cords and adapters", ["network-accessories"]],
    ["clearone", "ClearOne", 2, "Conference audio power and expansion kits", ["power-supplies", "network-accessories"]],
    ["biamp", "Biamp", 2, "PoE audio expanders", ["network-accessories"]],
    ["shure", "Shure", 2, "Conference audio adapters", ["network-accessories"]],
    ["konftel", "Konftel", 2, "Conference phone power cables", ["power-cables"]],
    ["aver", "AVer", 2, "Conference camera power supplies", ["power-supplies"]],
    ["avaya", "Avaya", 2, "Business IP phones and phone accessories", ["ip-phones", "power-supplies"]],
    ["fanvil", "Fanvil", 2, "Business, hotel and video IP phones", ["ip-phones"]],
    ["yealink", "Yealink", 2, "Business, conference and cordless IP phones", ["ip-phones", "conference-phones", "dect-phones", "phone-accessories"]],
    ["alcatel", "Alcatel", 2, "Business desk phones for compatible call platforms", ["ip-phones"]],
    ["htek", "Htek", 2, "Business IP phones and extension modules", ["ip-phones", "phone-accessories"]],
    ["escene", "Escene", 2, "Wireless business IP phones", ["ip-phones", "dect-phones"]],
    ["yeastar", "Yeastar", 2, "IP PBX phone systems and GSM/LTE VoIP gateways", ["voip-pbx"]],
    ["legrand", "Legrand", 2, "Floor boxes, sockets and power outlets", ["network-accessories", "surge-protection"]],
    ["wavlink", "Wavlink", 1, "Budget WiFi access points and range extenders", ["access-points", "outdoor-access-points"]],
    ["comfast", "Comfast", 1, "Budget outdoor access points and wireless bridges", ["outdoor-access-points", "access-points"]],
    ["targus", "Targus", 1, "USB hubs and laptop accessories", ["network-accessories"]],
    ["atolla", "Atolla", 1, "Powered USB hubs", ["network-accessories"]],
    ["baseus", "Baseus", 1, "Charging and display cables", ["network-accessories"]],
    ["plugable", "Plugable", 1, "USB-C chargers and docks", ["power-supplies", "network-accessories"]],
    ["linq", "LINQ", 1, "USB-C multiport hubs", ["network-accessories"]],
    ["startech", "StarTech.com", 2, "Adapters, KVM and installation cables", ["network-accessories", "power-cables"]],
    ["alxum", "Alxum", 1, "Drive and USB adapters", ["network-accessories"]],
    ["evercool", "Evercool", 1, "Drive adapter cables", ["network-accessories"]],
    ["neewer", "Neewer", 1, "Expansion cards and adapters", ["network-accessories"]],
    ["intel", "Intel", 2, "ATX power supplies", ["power-supplies"]],
    ["dtech", "DTech", 1, "Display and monitor cables", ["network-accessories"]],
    ["gls-audio", "GLS Audio", 1, "Speaker and audio cables", ["network-accessories"]],
    ["cables-to-go", "Cables To Go", 2, "Cable testers and connectivity", ["network-tools", "network-accessories"]],
    ["fixed", "Fixed", 1, "Magnetic power banks", ["power-banks"]],
  ] as const).map(([slug, name, tier, positioning, cats]) => b({
    slug, name, tier, dept: ["networking"], positioning, categories: [...cats],
    intro: `${name} accessories for powering and connecting compatible equipment. Confirm the exact device, connector and power requirement before ordering.`,
    customers: tier === 1 ? ["Homes", "Home offices"] : ["Offices", "IT teams", "Installers"],
    warranty: STD_WARRANTY,
    installation: "Not usually required; compatibility should be confirmed first.",
    solutions: ["office-network"],
  })),
];


export const brandBySlug = (slug: string) => brands.find((x) => x.slug === slug);
export const brandForProduct = (p: Product) => brands.find((x) => (x.match ?? [x.name]).includes(p.brand));
export const productsForBrand = (br: Brand) => products.filter((p) => (br.match ?? [br.name]).includes(p.brand));

// Brand pages for the solar price-list import — text derived from each brand's listed range.
const solarCatNames: Record<string, string> = {
  "hybrid-inverters": "hybrid solar inverters", inverters: "standard inverters", "lithium-batteries": "lithium batteries",
  "tubular-batteries": "tubular batteries", "solar-batteries": "gel and deep-cycle batteries", "solar-panels": "solar panels",
  "charge-controllers": "charge controllers", "solar-generators": "solar generators", "solar-floodlights": "solar street and flood lights",
};
const solarBrandNames = [...new Set(solarRows.map((r) => r[0]))].filter(
  (n) => !brands.some((x) => (x.match ?? [x.name]).includes(n)),
);
for (const name of solarBrandNames) {
  const rows = solarRows.filter((r) => r[0] === name);
  const cats = [...new Set(rows.map((r) => r[4]))];
  const prices = rows.map((r) => r[5]);
  const lo = Math.min(...prices).toLocaleString("en-NG"), hi = Math.max(...prices).toLocaleString("en-NG");
  const list = cats.map((c) => solarCatNames[c] ?? c);
  const listText: string = list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : (list[0] ?? "solar products");
  const lighting = cats.every((c) => c === "solar-floodlights");
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  brands.push(b({
    slug: brands.some((x) => x.slug === slug) ? `${slug}-solar` : slug, name, tier: 1, dept: ["power"],
    positioning: `${listText[0]!.toUpperCase()}${listText.slice(1)} in Nigeria`,
    intro: `WiFi Store lists ${rows.length} ${name} product${rows.length > 1 ? "s" : ""} covering ${listText}, priced from ₦${lo}${lo === hi ? "" : ` to ₦${hi}`}. Ratings come from the listing, so we confirm the exact model, warranty and availability on WhatsApp before payment${lighting ? "." : ", and size every system against your real load after a site survey."}`,
    customers: lighting ? ["Estates", "Compounds", "Schools", "Businesses"] : ["Homes", "Small shops", "Offices"],
    categories: cats, warranty: STD_WARRANTY,
    installation: lighting ? "Pole mounting by a technician is recommended." : "Required — qualified solar installer or electrician.",
    solutions: lighting ? ["solar-cctv"] : ["router-backup-power", "cctv-backup-power"],
  }));
}

// Maritime and multi-WAN brands from the October maritime price list.
brands.push(
  b({ slug: "peplink", name: "Peplink", tier: 2, dept: ["networking"], positioning: "Multi-WAN and mobile routers for always-on internet",
    intro: "Peplink makes multi-WAN routers that combine or fail over between fibre, 4G/5G and satellite links, plus rugged mobile routers for vehicles, vessels and remote sites. Licence bundles and modem versions are confirmed per model before payment.",
    customers: ["Offices", "Clinics", "Branches", "Fleets and vessels"], categories: ["business-routers", "4g-routers"],
    warranty: STD_WARRANTY, installation: "Recommended — configuration of WAN links and failover by our team.", solutions: ["internet-backup", "office-network"] }),
  b({ slug: "cobham-sailor", name: "Cobham SAILOR", tier: 2, dept: ["networking"], positioning: "Commercial marine VHF and GMDSS radios", match: ["Cobham"],
    intro: "SAILOR marine radios are built for commercial vessels, including GMDSS-compliant VHF DSC systems. Systems are quoted with the exact control units, handsets and cabling your vessel needs.",
    customers: ["Commercial vessels", "Offshore support", "Ports"], categories: ["marine-radios"],
    warranty: STD_WARRANTY, installation: "Required — marine electronics technician; licence and MMSI programming needed.", solutions: [] }),
  b({ slug: "furuno", name: "Furuno", tier: 2, dept: ["networking"], positioning: "Marine radios and bridge electronics",
    intro: "Furuno supplies marine communication and navigation electronics, including GMDSS VHF radiotelephones. Prices and type approval are confirmed for each vessel before ordering.",
    customers: ["Commercial vessels", "Fishing fleets", "Offshore support"], categories: ["marine-radios"],
    warranty: STD_WARRANTY, installation: "Required — marine electronics technician.", solutions: [] }),
  b({ slug: "icom", name: "ICOM", tier: 2, dept: ["networking"], positioning: "Marine VHF handhelds, fixed radios and GMDSS portables",
    intro: "ICOM marine radios range from buoyant leisure handhelds to fixed DSC radios and GMDSS survival-craft portables. Operators need the appropriate ship station licence and certificate.",
    customers: ["Leisure boats", "Commercial vessels", "Marinas", "Offshore crews"], categories: ["marine-radios"],
    warranty: STD_WARRANTY, installation: "Handhelds need no installation; fixed radios need an antenna and DC supply fitted.", solutions: [] }),
  b({ slug: "jrc", name: "JRC", tier: 3, dept: ["networking"], positioning: "Commercial bridge radios and navigation systems",
    intro: "JRC (Japan Radio Co.) makes Class A VHF radios, MF/HF radios and bridge navigation instruments such as Doppler speed logs for commercial vessels. These are configured systems sold by quotation.",
    customers: ["Ship owners", "Ship managers", "Marine engineers"], categories: ["marine-radios", "marine-navigation"],
    warranty: STD_WARRANTY, installation: "Required — marine electronics engineer; some sensors need dry-docking.", solutions: [] }),
);

// Camera, recorder and rack brands from the October CCTV list that had no page yet.
const cctvCatNames: Record<string, string> = { "solar-cctv": "solar cameras", "wifi-cameras": "WiFi cameras", "4g-cctv-cameras": "4G cameras", "cctv-cameras": "camera kits", "dvrs": "DVR recorders", "indoor-cameras": "indoor cameras", "cctv-cables": "CCTV cable", "network-racks": "network racks", "ethernet-cables": "network cable", "surveillance-hard-drives": "hard drives" };
const cctvAll = [...cctvSecurityRows, ...cctvNetworkRows];
for (const name of [...new Set(cctvAll.map((r) => r[0]))].filter((n) => n !== "Generic" && !brands.some((x) => x.name.toLowerCase() === n.toLowerCase() || x.match?.some((m) => m.toLowerCase() === n.toLowerCase())))) {
  const rows = cctvAll.filter((r) => r[0] === name);
  const cats = [...new Set(rows.map((r) => r[4]))];
  const list = cats.map((c) => cctvCatNames[c] ?? c.replace(/-/g, " "));
  const listText: string = list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : (list[0] ?? "security products");
  const prices = rows.map((r) => r[5]);
  const lo = Math.min(...prices).toLocaleString("en-NG"), hi = Math.max(...prices).toLocaleString("en-NG");
  const net = cats.every((c) => c === "network-racks" || c === "ethernet-cables");
  const solar = cats.includes("solar-cctv");
  brands.push(b({
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), name, tier: 1, dept: [net ? "networking" : "security"],
    positioning: `${listText[0]!.toUpperCase()}${listText.slice(1)} in Nigeria`,
    intro: `WiFi Store lists ${rows.length} ${name} product${rows.length > 1 ? "s" : ""} covering ${listText}, priced from ₦${lo}${lo === hi ? "" : ` to ₦${hi}`}. Specifications come from the listing, so we confirm the exact unit, warranty and availability on WhatsApp before payment${solar ? ", and solar camera runtime depends on sunlight at your site." : "."}`,
    customers: net ? ["Installers", "Offices", "Homes"] : ["Homes", "Shops", "Sites and estates"],
    categories: cats, warranty: STD_WARRANTY,
    installation: net ? "Optional — our team can install and terminate." : "Recommended — positioning and app setup by a CCTV technician.",
    solutions: net ? ["office-network"] : solar ? ["solar-cctv"] : ["office-cctv"],
  }));
}

// Manufacturer pages use only the imported range, not unverified company claims.
for (const name of new Set(networkingImportRows.map(r => r[0]))) {
  const cats = [...new Set(networkingImportRows.filter(r => r[0] === name).map(r => r[4]))];
  const existing = brands.find(br => (br.match ?? [br.name]).some(n => n.toLowerCase() === name.toLowerCase()));
  if (existing) {
    existing.categories = [...new Set([...existing.categories, ...cats])];
    continue;
  }
  const list = cats.map(c => c.replace(/-/g, " ")).join(", ");
  brands.push(b({
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name, tier: 2, dept: ["networking"], categories: cats,
    positioning: `${name} network equipment and accessories`,
    intro: `Browse the ${name} range listed by WiFi Store, including ${list}. Match the exact model, hardware revision and required connections to your installation. Stock, delivery, warranty and included parts must be confirmed before payment.`,
    customers: ["IT teams", "Installers", "Owners of compatible equipment"],
    warranty: "Exact warranty period and coverage are confirmed before payment.",
    installation: "Depends on the exact product and installation; request model-specific advice.",
    solutions: ["office-network"], countries: [],
  }));
}

// Brands from the October enterprise list without a page yet.
for (const name of new Set(enterpriseRows.map((r) => r[0]))) {
  if (name === "Generic") continue;
  const rows = enterpriseRows.filter((r) => r[0] === name);
  const cats = [...new Set(rows.map((r) => r[4]))];
  const existing = brands.find((br) => (br.match ?? [br.name]).some((n) => n.toLowerCase() === name.toLowerCase()));
  if (existing) { existing.categories = [...new Set([...existing.categories, ...cats])]; continue; }
  const lightning = cats.includes("surge-protection");
  brands.push(b({
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    name, tier: 2, dept: [lightning ? "power" : "networking"], categories: cats,
    positioning: lightning ? `${name} lightning protection in Nigeria` : `${name} enterprise WiFi in Nigeria`,
    intro: lightning
      ? `WiFi Store lists ${rows.length} ${name} Prevectron lightning air terminals for buildings, masts and rooftop equipment. Protection radius depends on height and the site design, so every system is designed, earthed and installed by a qualified installer.`
      : `WiFi Store lists ${rows.length} ${name} access points for offices, schools, hotels and outdoor areas. Coverage depends on the building, so we confirm the model, PoE power and number of units for your site before payment.`,
    customers: lightning ? ["Commercial buildings", "Telecom sites", "Estates"] : ["Offices", "Hotels", "Schools"],
    warranty: "Exact warranty period and coverage are confirmed before payment.",
    installation: "Required — installed by a qualified technician.",
    solutions: ["office-network"], countries: [],
  }));
}
