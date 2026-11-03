import type { Difficulty, IconKey, Product, ProductLabel } from "./catalog";

/**
 * Initial connectivity catalogue (brief: ≥10 listings per approved networking brand).
 * Real manufacturer models only. Prices are estimates from public Nigerian and
 * international listings — confirm with the supplier before publishing as final.
 */
const LAGOS = "Lagos 1–2 working days · rest of Nigeria 2–5 working days";
const SIM = ["MTN 4G", "Airtel 4G", "Glo 4G", "9mobile 4G"];
const SIM5 = ["MTN 5G/4G", "Airtel 5G/4G", "Glo 4G", "9mobile 4G"];

type D = {
  cat: string; price: number; icon: IconKey; tags: string[];
  benefit: string; problem: string; who: string;
  best: string[]; notFor: string[]; before: string[];
  specs: [string, string][];
  users?: string; coverage?: string; labels?: ProductLabel[];
  install?: Product["installation"]; alsoIn?: string[]; quote?: boolean; diff?: Difficulty;
  nets?: string[]; volt?: string; backup?: string; rec?: string[]; accent?: 1 | 2 | 3; warranty?: string; compat?: string[]; box?: string[]; faqs?: { q: string; a: string }[];
};

const make = (brand: string, slug: string, name: string, model: string, d: D): Product => ({
  slug, name, brand, model,
  sku: `WS-${brand.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase()}-${model.replace(/[^A-Za-z0-9]/g, "").toUpperCase()}`,
  category: d.cat, price: d.price,
  ...(d.alsoIn ? { alsoIn: d.alsoIn } : {}), ...(d.quote ? { quoteOnly: true } : {}), ...(d.diff ? { difficulty: d.diff } : {}),
  stock: d.quote ? 0 : 8, warranty: d.warranty ?? "12 months (manufacturer, via supplier)", delivery: LAGOS, countries: ["NG"],
  benefit: d.benefit, problemSolved: d.problem, whoFor: d.who, bestFor: d.best, notIdealFor: d.notFor, beforeYouBuy: d.before,
  users: d.users ?? "—", coverage: d.coverage ?? "—", powerBackup: d.backup ?? (d.volt ? `${d.volt} — pair with a matching router UPS` : "—"),
  supportedNetworks: d.nets ?? [], compatibleWith: d.compat ?? [], voltage: d.volt ?? "—",
  requiredAccessories: [], recommendedAccessories: d.rec ?? [], installation: d.install ?? "optional",
  labels: d.labels ?? [], useCase: d.benefit, specs: d.specs.map(([label, value]) => ({ label, value })),
  inBox: d.box ?? ["Unit", "Power adaptor (where supplied)", "Quick-start guide"], alternatives: [], faqs: d.faqs ?? [], relatedGuides: [],
  tags: d.tags, icon: d.icon, accent: d.accent ?? 1,
});

const UPS = ["voltkeep-router-mini-ups", "linkline-cat6-5m"];
const SPEED = "Real speed depends on your network signal and data plan, not the device maximum.";
const OMADA_CTRL = "Best managed with an Omada controller (free software, app, or OC200 hardware).";
const UNIFI_CTRL = "Needs a UniFi controller: a UniFi gateway, CloudKey or self-hosted Network app.";
const POE_AT = "Powered by PoE — needs a PoE switch or injector (not always in the box).";
const ROUTEROS = "Runs RouterOS — setup needs networking knowledge; we offer configuration.";

const tp = (s: string, n: string, m: string, d: D) => make("TP-Link", s, n, m, d);
const om = (s: string, n: string, m: string, d: D) => make("TP-Link Omada", s, n, m, { accent: 2, ...d });
const tn = (s: string, n: string, m: string, d: D) => make("Tenda", s, n, m, d);
const mc = (s: string, n: string, m: string, d: D) => make("Mercusys", s, n, m, d);
const hw = (s: string, n: string, m: string, d: D) => make("Huawei", s, n, m, d);
const zt = (s: string, n: string, m: string, d: D) => make("ZTE", s, n, m, d);
const mt = (s: string, n: string, m: string, d: D) => make("MikroTik", s, n, m, { accent: 2, ...d });
const ub = (s: string, n: string, m: string, d: D) => make("Ubiquiti", s, n, m, { accent: 2, ...d });

export const connectivityProducts: Product[] = [
  // ───────── TP-Link (standard) ─────────
  tp("tp-link-archer-c6", "TP-Link Archer C6 AC1200 Dual-Band Router", "Archer C6", {
    cat: "wifi-routers", price: 38000, icon: "router", tags: ["fibre", "wifi5", "indoor", "users-10", "home"],
    benefit: "Reliable dual-band router for fibre or cable internet in a flat.", problem: "Your ISP router's WiFi is weak or slow.",
    who: "Homes and small flats on fibre.", best: ["Flats up to 3 bedrooms", "Streaming on a few devices"], notFor: ["SIM internet — it has no SIM slot", "Large duplexes"],
    before: ["Needs an existing wired internet line (fibre ONT or modem).", SPEED], specs: [["WiFi", "AC1200 dual-band"], ["Ports", "4 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~10 active devices", coverage: "A typical flat on one floor", labels: ["Best for home", "Best value"], volt: "12V DC", rec: UPS,
  }),
  tp("tp-link-archer-ax23", "TP-Link Archer AX23 WiFi 6 Router", "Archer AX23", {
    cat: "wifi-routers", price: 62000, icon: "router", tags: ["fibre", "wifi6", "indoor", "users-20", "home"],
    benefit: "Entry WiFi 6 router that handles more devices at once.", problem: "Many phones and TVs slow each other down.",
    who: "Busy homes on fibre.", best: ["10–20 devices", "Newer WiFi 6 phones and laptops"], notFor: ["SIM internet", "Multi-floor homes without mesh"],
    before: ["Needs a wired internet line.", "Older devices won't get WiFi 6 speeds."], specs: [["WiFi", "AX1800 WiFi 6"], ["Ports", "4 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~20 active devices", coverage: "One floor of a medium home", labels: ["Best for home"], volt: "12V DC", rec: UPS,
  }),
  tp("tp-link-archer-be230", "TP-Link Archer BE230 WiFi 7 Router", "Archer BE230", {
    cat: "wifi-routers", price: 145000, icon: "router", tags: ["fibre", "wifi7", "indoor", "users-20", "home"],
    benefit: "WiFi 7 router with 2.5G ports for fast fibre plans.", problem: "Your fibre plan is faster than your WiFi.",
    who: "Homes on high-speed fibre with new devices.", best: ["Fibre plans above 300 Mbps", "Gaming and 4K streaming"], notFor: ["SIM or slow internet — no benefit", "Tight budgets"],
    before: ["WiFi 7 speeds need WiFi 7 devices.", "Needs a wired internet line."], specs: [["WiFi", "BE3600 WiFi 7 dual-band"], ["Ports", "2 × 2.5G, 3 × Gigabit"]],
    users: "Up to ~30 active devices", coverage: "One floor of a large home", labels: ["Premium"], volt: "12V DC", accent: 2,
  }),
  tp("tp-link-archer-nx200", "TP-Link Archer NX200 5G Router", "Archer NX200", {
    cat: "5g-routers", price: 240000, icon: "router", tags: ["5g", "4g", "sim", "mtn", "airtel", "wifi6", "indoor", "users-20"],
    benefit: "5G SIM router with WiFi 6 for homes without fibre.", problem: "No fibre at your address but 5G is available.",
    who: "Homes and small offices in 5G coverage.", best: ["Replacing slow 4G", "Remote work"], notFor: ["Areas without 5G"],
    before: ["Check 5G coverage at your address.", SPEED], specs: [["Network", "5G NSA/SA, 4G LTE"], ["WiFi", "AX1800 WiFi 6"], ["LAN", "2 × Gigabit"]],
    users: "Up to ~20 active devices", coverage: "One floor indoors", nets: SIM5, labels: ["MTN-compatible", "Airtel-compatible"], volt: "12V DC", rec: UPS,
  }),
  tp("tp-link-archer-t3u", "TP-Link Archer T3U AC1300 USB WiFi Adapter", "Archer T3U", {
    cat: "wifi-adapters", price: 14000, icon: "extender", tags: ["wifi5", "indoor", "home"],
    benefit: "Adds fast dual-band WiFi to a desktop or old laptop.", problem: "Your PC has no WiFi or only slow 2.4 GHz.",
    who: "Desktop PC and older laptop users.", best: ["Desktops without WiFi"], notFor: ["Improving router coverage — use an extender"],
    before: ["Needs a USB 3.0 port for full speed.", "Driver may be needed on older Windows."], specs: [["WiFi", "AC1300 dual-band"], ["Interface", "USB 3.0"]],
    labels: ["Best for students"],
  }),
  tp("tp-link-tl-pa7017-kit", "TP-Link TL-PA7017 KIT AV1000 Powerline Kit", "TL-PA7017 KIT", {
    cat: "powerline-adapters", price: 48000, icon: "extender", tags: ["indoor", "home"],
    benefit: "Sends wired internet through your home's electrical wiring.", problem: "Thick walls block WiFi and you can't run a cable.",
    who: "Homes with concrete walls between rooms.", best: ["A TV or PC in a far room"], notFor: ["Different electrical circuits or across meters", "Surge protectors — plug straight into the wall"],
    before: ["Speed varies a lot with wiring quality.", "Both adaptors must be on the same electrical circuit."], specs: [["Standard", "HomePlug AV2, AV1000"], ["Port", "1 × Gigabit each"]],
  }),
  tp("tp-link-cpe210", "TP-Link CPE210 2.4GHz Outdoor CPE", "CPE210", {
    cat: "outdoor-access-points", price: 36000, icon: "ap", tags: ["outdoor", "wifi5"],
    benefit: "Weatherproof radio for short building-to-building links.", problem: "You need internet in a gatehouse or annex.",
    who: "Compounds, estates and small WISPs.", best: ["Links up to a few hundred metres with clear line of sight"], notFor: ["Blocked line of sight", "High-speed backbones — use 5 GHz"],
    before: ["Needs a clear line of sight between both ends.", "Usually bought in pairs for a link."], specs: [["Band", "2.4 GHz, 300 Mbps"], ["Antenna", "9 dBi"], ["Power", "Passive PoE (injector included)"]],
    install: "recommended", labels: ["Requires installation"], volt: "24V passive PoE",
  }),
  tp("tp-link-tl-sg108", "TP-Link TL-SG108 8-Port Gigabit Switch", "TL-SG108", {
    cat: "network-switches", price: 18000, icon: "switch", tags: ["ports-8", "gigabit", "unmanaged", "indoor"],
    benefit: "Plug-and-play metal switch that adds more wired ports.", problem: "Your router runs out of LAN ports.",
    who: "Homes and small offices.", best: ["TVs, PCs, printers and consoles"], notFor: ["Powering cameras or APs — no PoE"],
    before: ["Unmanaged: no VLANs or settings."], specs: [["Ports", "8 × Gigabit"], ["Case", "Metal, desktop/wall"]], labels: ["Best value"],
  }),
  tp("tp-link-ta-ant2408cl", "TP-Link TL-ANT2408CL 8dBi Indoor Antenna", "TL-ANT2408CL", {
    cat: "network-antennas", price: 9000, icon: "ap", tags: ["indoor", "wifi5"],
    benefit: "Higher-gain 2.4 GHz antenna for routers with detachable RP-SMA antennas.", problem: "Stock antennas give weak 2.4 GHz signal.",
    who: "Owners of routers and APs with removable antennas.", best: ["Modest range improvement"], notFor: ["Routers with fixed antennas", "4G/5G SIM signal — use an LTE antenna"],
    before: ["Only fits RP-SMA connectors.", "Gains are modest — it won't double coverage."], specs: [["Band", "2.4 GHz"], ["Gain", "8 dBi"], ["Connector", "RP-SMA"]],
  }),
  // ───────── TP-Link Omada ─────────
  om("tp-link-omada-eap225", "TP-Link Omada EAP225 AC1350 Ceiling Access Point", "EAP225", {
    cat: "access-points", price: 58000, icon: "ap", tags: ["ceiling", "controller", "poe", "indoor", "wifi5"],
    benefit: "Ceiling access point for offices, managed with Omada.", problem: "One router can't cover a whole office.",
    who: "Offices, churches, guest houses.", best: ["Multi-AP roaming", "Guest WiFi"], notFor: ["Single-room homes"],
    before: [OMADA_CTRL, POE_AT], specs: [["WiFi", "AC1350 dual-band"], ["Power", "802.3af PoE"]],
    users: "Up to ~50 connected clients", coverage: "Roughly one open-plan office area", install: "recommended", labels: ["Best for offices", "Installer favourite"],
  }),
  // ───────── Tenda ─────────
  tn("tenda-ac10", "Tenda AC10 AC1200 Gigabit Router", "AC10", {
    cat: "wifi-routers", price: 29000, icon: "router", tags: ["fibre", "wifi5", "indoor", "users-10", "home"],
    benefit: "Budget dual-band gigabit router for fibre lines.", problem: "You want better WiFi without a big spend.",
    who: "Students, renters and small flats.", best: ["Small flats", "Basic streaming"], notFor: ["SIM internet", "Large homes"],
    before: ["Needs a wired internet line."], specs: [["WiFi", "AC1200 dual-band"], ["Ports", "3 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~10 devices", coverage: "A small flat", labels: ["Best budget option", "Best for students"], volt: "12V DC", rec: UPS,
  }),
  tn("tenda-rx3", "Tenda RX3 AX1800 WiFi 6 Router", "RX3", {
    cat: "wifi-routers", price: 42000, icon: "router", tags: ["fibre", "wifi6", "indoor", "users-20", "home"],
    benefit: "Affordable WiFi 6 router.", problem: "You want WiFi 6 on a budget.",
    who: "Price-sensitive homes on fibre.", best: ["Newer phones and laptops"], notFor: ["SIM internet", "Multi-floor homes"],
    before: ["Needs a wired internet line."], specs: [["WiFi", "AX1800 WiFi 6"], ["Ports", "3 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~20 devices", coverage: "One floor of a medium flat", labels: ["Best budget option", "Best for home"], volt: "12V DC",
  }),
  tn("tenda-4g185", "Tenda 4G185 4G LTE Pocket MiFi", "4G185", {
    cat: "mifi", price: 26000, icon: "mifi", tags: ["4g", "sim", "portable", "mtn", "airtel", "glo", "9mobile"],
    benefit: "Budget battery MiFi for a few devices on the go.", problem: "You need internet away from home.",
    who: "Students and travellers.", best: ["2–5 phones or laptops"], notFor: ["Whole households", "All-day heavy use"],
    before: [SPEED, "Battery life drops with more connected devices."], specs: [["Network", "4G LTE Cat4"], ["Battery", "2100 mAh"]],
    users: "Up to ~10 devices (fewer for good speed)", nets: SIM, labels: ["Portable", "Best budget option", "Best for students"],
  }),
  tn("tenda-mw6-3pack", "Tenda Nova MW6 Mesh WiFi (3-pack)", "MW6", {
    cat: "mesh-wifi", price: 72000, icon: "mesh", tags: ["mesh", "wifi5", "indoor", "users-20", "home"],
    benefit: "Three-unit budget mesh for larger homes.", problem: "Dead zones on upper floors or far rooms.",
    who: "Duplexes and bungalows on fibre or a 4G router.", best: ["Roaming around the home"], notFor: ["Very thick concrete between every room — place units carefully"],
    before: ["Each unit needs a power point.", "Coverage depends on walls and placement."], specs: [["WiFi", "AC1200 dual-band mesh"], ["Units", "3"]],
    users: "Up to ~40 devices", coverage: "Typical 3–4 bedroom home with good placement", labels: ["Best value"],
  }),
  tn("tenda-a18", "Tenda A18 AC1200 WiFi Range Extender", "A18", {
    cat: "wifi-extenders", price: 22000, icon: "extender", tags: ["wifi5", "indoor", "home"],
    benefit: "Pushes WiFi into one or two weak rooms.", problem: "A bedroom has weak WiFi.",
    who: "Renters and small homes.", best: ["One weak room"], notFor: ["Whole-home coverage — use mesh"],
    before: ["Place halfway between router and weak room, not in the dead zone."], specs: [["WiFi", "AC1200 dual-band"], ["Port", "1 × Gigabit"]],
    labels: ["Best budget option"],
  }),
  tn("tenda-o3", "Tenda O3 5km Outdoor CPE", "O3", {
    cat: "outdoor-access-points", price: 30000, icon: "ap", tags: ["outdoor"],
    benefit: "Low-cost outdoor radio for point-to-point links.", problem: "You need to share internet to a nearby building.",
    who: "Compounds, farms, shops.", best: ["Short links with clear sight"], notFor: ["Obstructed paths"],
    before: ["Usually sold/used in pairs.", "5 km is ideal-condition range; plan for much less in practice."], specs: [["Band", "2.4 GHz, 150 Mbps"], ["Power", "Passive PoE"]],
    install: "recommended", labels: ["Requires installation"],
  }),
  tn("tenda-teg1008m", "Tenda TEG1008M 8-Port Gigabit Switch", "TEG1008M", {
    cat: "network-switches", price: 12500, icon: "switch", tags: ["ports-8", "gigabit", "unmanaged"],
    benefit: "Cheap plug-and-play gigabit switch.", problem: "Not enough wired ports.", who: "Homes and shops.",
    best: ["PCs, TVs, printers"], notFor: ["PoE devices"], before: ["Unmanaged."], specs: [["Ports", "8 × Gigabit"]], labels: ["Best budget option"],
  }),
  tn("tenda-tef1105p", "Tenda TEF1105P 5-Port PoE Switch", "TEF1105P-4-63W", {
    cat: "poe-switches", price: 18000, icon: "switch", tags: ["ports-8", "poe", "unmanaged"],
    benefit: "Powers up to 4 IP cameras over network cable.", problem: "Small camera setup needs power and data.",
    who: "Shops and homes with 2–4 IP cameras.", best: ["Small CCTV setups"], notFor: ["Gigabit links — ports are 100 Mbps"],
    before: ["Fast Ethernet (100 Mbps) ports.", "Check total camera draw vs 58 W budget."], specs: [["Ports", "4 × PoE + 1 uplink (10/100)"], ["PoE budget", "58 W"]],
  }),
  tn("tenda-u9", "Tenda U9 AC650 USB WiFi Adapter", "U9", {
    cat: "wifi-adapters", price: 7500, icon: "extender", tags: ["wifi5", "home"],
    benefit: "Tiny dual-band adapter for PCs without WiFi.", problem: "Desktop has no WiFi.", who: "Students and home users.",
    best: ["Desktops"], notFor: ["Heavy downloading far from the router"], before: ["Driver install may be needed."], specs: [["WiFi", "AC650 dual-band"], ["Interface", "USB 2.0"]],
    labels: ["Best for students", "Best budget option"],
  }),
  // ───────── Mercusys ─────────
  mc("mercusys-mr70x", "Mercusys MR70X AX1800 WiFi 6 Router", "MR70X", {
    cat: "wifi-routers", price: 38000, icon: "router", tags: ["fibre", "wifi6", "indoor", "users-20", "home"],
    benefit: "Budget WiFi 6 router for apartments.", problem: "Old router can't keep up with new devices.",
    who: "Apartments and students on fibre.", best: ["Small homes"], notFor: ["SIM internet", "Businesses"],
    before: ["Needs a wired internet line."], specs: [["WiFi", "AX1800 WiFi 6"], ["Ports", "3 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~20 devices", coverage: "An apartment", labels: ["Best budget option", "Best for home"],
  }),
  mc("mercusys-mr50g", "Mercusys MR50G AC1900 Gigabit Router", "MR50G", {
    cat: "wifi-routers", price: 30000, icon: "router", tags: ["fibre", "wifi5", "indoor", "users-10", "home"],
    benefit: "Easy-setup dual-band gigabit router.", problem: "You want simple, stronger WiFi.", who: "Small homes.",
    best: ["Easy setup"], notFor: ["SIM internet"], before: ["Needs a wired internet line."], specs: [["WiFi", "AC1900 dual-band"], ["Ports", "2 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~15 devices", labels: ["Best budget option"],
  }),
  mc("mercusys-halo-h30g-3pack", "Mercusys Halo H30G Mesh WiFi (3-pack)", "Halo H30G", {
    cat: "mesh-wifi", price: 68000, icon: "mesh", tags: ["mesh", "wifi5", "indoor", "home"],
    benefit: "Affordable three-unit mesh for small homes.", problem: "Weak WiFi in back rooms.", who: "Apartments and bungalows.",
    best: ["Seamless roaming"], notFor: ["Business networks"], before: ["Each unit needs power.", "Coverage depends on walls."],
    specs: [["WiFi", "AC1300 mesh"], ["Units", "3"]], users: "Up to ~35 devices", labels: ["Best value"],
  }),
  mc("mercusys-mw300re", "Mercusys MW300RE 300Mbps Range Extender", "MW300RE", {
    cat: "wifi-extenders", price: 11000, icon: "extender", tags: ["indoor", "home"],
    benefit: "Plug-in extender for one weak room.", problem: "A room has no signal.", who: "Renters and students.",
    best: ["Light browsing in one room"], notFor: ["Streaming 4K — it's 2.4 GHz only"], before: ["2.4 GHz only, halves speed on the extended side."],
    specs: [["WiFi", "N300 2.4 GHz"]], labels: ["Best budget option", "Best for students"],
  }),
  mc("mercusys-ms108g", "Mercusys MS108G 8-Port Gigabit Switch", "MS108G", {
    cat: "network-switches", price: 11000, icon: "switch", tags: ["ports-8", "gigabit", "unmanaged"],
    benefit: "Budget 8-port gigabit switch.", problem: "Not enough LAN ports.", who: "Homes.",
    best: ["Extra wired devices"], notFor: ["PoE devices"], before: ["Unmanaged."], specs: [["Ports", "8 × Gigabit"]], labels: ["Best budget option"],
  }),
  mc("mercusys-ms105", "Mercusys MS105 5-Port Fast Ethernet Switch", "MS105", {
    cat: "network-switches", price: 5500, icon: "switch", tags: ["unmanaged", "ports-8"],
    benefit: "Tiny switch for a couple of extra devices.", problem: "One more port needed.", who: "Homes and students.",
    best: ["Printers, decoders"], notFor: ["Fast fibre plans — 100 Mbps ports"], before: ["100 Mbps only."], specs: [["Ports", "5 × 10/100"]], labels: ["Best budget option"],
  }),
  mc("mercusys-mu6h", "Mercusys MU6H AC650 High-Gain USB Adapter", "MU6H", {
    cat: "wifi-adapters", price: 8500, icon: "extender", tags: ["wifi5", "home"],
    benefit: "USB WiFi adapter with an external antenna.", problem: "PC far from the router.", who: "Students and desktop users.",
    best: ["Desktops in other rooms"], notFor: ["Replacing a mesh system"], before: ["Driver may be needed."], specs: [["WiFi", "AC650 dual-band"], ["Antenna", "5 dBi"]],
    labels: ["Best for students"],
  }),
  mc("mercusys-mw302r", "Mercusys MW302R 300Mbps Wireless Router", "MW302R", {
    cat: "wifi-routers", price: 12000, icon: "router", tags: ["fibre", "indoor", "users-10", "home"],
    benefit: "Very low-cost basic router.", problem: "You just need simple WiFi.", who: "Students and single rooms.",
    best: ["Light browsing"], notFor: ["Heavy streaming", "Many devices"], before: ["2.4 GHz only, 100 Mbps ports."], specs: [["WiFi", "N300"]],
    users: "Up to ~8 devices", labels: ["Best budget option", "Best for students"],
  }),
  // ───────── Huawei ─────────
  hw("huawei-b311-221", "Huawei B311-221 4G LTE Router", "B311-221", {
    cat: "4g-routers", price: 58000, icon: "router", tags: ["4g", "sim", "mtn", "airtel", "glo", "9mobile", "indoor", "users-20"],
    benefit: "Popular 4G SIM router for homes and shops.", problem: "No fibre at your address.", who: "Homes and small shops.",
    best: ["Everyday home internet"], notFor: ["Weak-signal areas without an external antenna"], before: [SPEED, "Supported bands: LTE B1/3/7/8/20/28/38/40/41 (check your network)."],
    specs: [["Network", "4G LTE Cat4"], ["WiFi", "N300"], ["LAN", "1 × Gigabit"], ["Antenna ports", "2 × SMA"]],
    users: "Up to ~32 devices (fewer for good speed)", nets: SIM, labels: ["Best for home", "MTN-compatible", "Airtel-compatible"], volt: "12V DC", rec: UPS,
  }),
  hw("huawei-b535-232", "Huawei B535-232 4G+ Router", "B535-232", {
    cat: "4g-routers", price: 95000, icon: "router", tags: ["4g", "sim", "mtn", "airtel", "indoor", "users-20"],
    benefit: "Faster 4G+ router with dual-band WiFi.", problem: "Basic 4G router is too slow.", who: "Busy homes and small offices.",
    best: ["Carrier aggregation areas"], notFor: ["Areas without 4G+"], before: [SPEED], specs: [["Network", "4G LTE Cat7"], ["WiFi", "AC1200 dual-band"], ["LAN", "4 × Gigabit"]],
    users: "Up to ~64 devices (fewer for good speed)", nets: SIM, labels: ["Best for small business"], volt: "12V DC", rec: UPS,
  }),
  hw("huawei-e6878-870", "Huawei 5G Mobile WiFi E6878-870", "E6878-870", {
    cat: "mifi", price: 260000, icon: "mifi", tags: ["5g", "4g", "sim", "portable", "wifi6"],
    benefit: "5G pocket hotspot with WiFi 6.", problem: "You need fast mobile internet on the move.", who: "Business travellers.",
    best: ["Laptop work on 5G"], notFor: ["Areas without 5G"], before: ["Check 5G coverage.", SPEED], specs: [["Network", "5G / 4G"], ["WiFi", "WiFi 6"], ["Battery", "4000 mAh"]],
    nets: SIM5, labels: ["Portable", "Premium"],
  }),
  hw("huawei-hg8145v5", "Huawei EchoLife HG8145V5 GPON ONT", "HG8145V5", {
    cat: "fibre-gpon", price: 35000, icon: "fibre", tags: ["fibre", "gpon"],
    benefit: "Fibre ONT with built-in WiFi for GPON lines.", problem: "Replacing a faulty ONT.", who: "Fibre subscribers and ISPs.",
    best: ["GPON fibre lines"], notFor: ["EPON networks"], before: ["Your ISP must authorise the ONT (serial/LOID) before it works.", "GPON only."],
    specs: [["Fibre", "GPON, SC/APC"], ["Ports", "4 × Gigabit, 1 × POTS"], ["WiFi", "Dual-band AC"]], install: "recommended",
  }),
  hw("huawei-wifi-ax3", "Huawei WiFi AX3 WS7100 WiFi 6 Router", "WS7100", {
    cat: "wifi-routers", price: 48000, icon: "router", tags: ["fibre", "wifi6", "indoor", "users-20", "home"],
    benefit: "WiFi 6 home router with easy app setup.", problem: "Slow WiFi on fibre.", who: "Homes on fibre.",
    best: ["Streaming households"], notFor: ["SIM internet"], before: ["Needs a wired internet line."], specs: [["WiFi", "AX3000 WiFi 6"], ["Ports", "3 × Gigabit LAN, 1 × WAN"]],
    users: "Up to ~30 devices", labels: ["Best for home"],
  }),
  hw("huawei-airengine-5761-11", "Huawei AirEngine 5761-11 WiFi 6 Enterprise AP", "AirEngine 5761-11", {
    cat: "access-points", price: 0, quote: true, icon: "ap", tags: ["ceiling", "controller", "poe", "wifi6", "indoor"],
    benefit: "Enterprise WiFi 6 access point for campuses.", problem: "High-density WiFi for many users.", who: "Banks, schools, hospitals, hotels.",
    best: ["Campus deployments"], notFor: ["Homes"], before: ["Needs a Huawei AC or iMaster NCE licence.", POE_AT], specs: [["WiFi", "WiFi 6, 2×2"], ["Power", "802.3at PoE"]],
    install: "required", labels: ["Enterprise-grade", "Available by quotation"], accent: 3,
  }),
  // ───────── ZTE ─────────
  zt("zte-mf286r", "ZTE MF286R 4G+ Router", "MF286R", {
    cat: "4g-routers", price: 75000, icon: "router", tags: ["4g", "sim", "mtn", "airtel", "indoor", "users-20"],
    benefit: "Cat6 4G router with dual-band WiFi.", problem: "No fibre, need solid home 4G.", who: "Homes and small offices.",
    best: ["Home internet"], notFor: ["Weak signal without antenna"], before: [SPEED], specs: [["Network", "4G LTE Cat6"], ["WiFi", "AC1200"], ["LAN", "4 × Gigabit"]],
    nets: SIM, users: "Up to ~32 devices", labels: ["Best for home"], volt: "12V DC", rec: UPS,
  }),
  zt("zte-mf79u", "ZTE MF79U 4G USB WiFi Modem", "MF79U", {
    cat: "usb-modems", price: 22000, icon: "mifi", tags: ["4g", "sim", "portable"],
    benefit: "USB dongle that also shares WiFi when plugged into power.", problem: "Internet for a laptop plus a phone.", who: "Students and travellers.",
    best: ["Laptop use"], notFor: ["Households"], before: ["No battery — needs USB power.", SPEED], specs: [["Network", "4G LTE Cat4"], ["WiFi", "Up to 10 devices"]],
    nets: SIM, labels: ["Portable", "Best for students"],
  }),
  zt("zte-mu5001", "ZTE MU5001 5G Mobile Hotspot", "MU5001", {
    cat: "mifi", price: 230000, icon: "mifi", tags: ["5g", "4g", "sim", "portable", "wifi6"],
    benefit: "5G pocket hotspot with a large battery.", problem: "Fast internet on the move.", who: "Remote workers.",
    best: ["Laptops on 5G"], notFor: ["No-5G areas"], before: ["Check 5G coverage.", SPEED], specs: [["Network", "5G / 4G"], ["WiFi", "WiFi 6"], ["Battery", "4500 mAh"]],
    nets: SIM5, labels: ["Portable", "Premium"],
  }),
  zt("zte-mf971r", "ZTE MF971R 4G+ Pocket MiFi", "MF971R", {
    cat: "mifi", price: 38000, icon: "mifi", tags: ["4g", "sim", "portable"],
    benefit: "Cat6 4G+ pocket MiFi.", problem: "Faster portable internet.", who: "Travellers.",
    best: ["Several devices on the go"], notFor: ["Whole homes"], before: [SPEED], specs: [["Network", "4G LTE Cat6"], ["Battery", "2000 mAh"]],
    nets: SIM, labels: ["Portable"],
  }),
  zt("zte-mc7010", "ZTE MC7010 5G Outdoor CPE", "MC7010", {
    cat: "5g-routers", alsoIn: ["outdoor-access-points"], price: 260000, icon: "router", tags: ["5g", "4g", "sim", "outdoor"],
    benefit: "Outdoor 5G unit for better signal on the roof.", problem: "Weak 5G signal indoors.", who: "Homes and offices at the edge of 5G coverage.",
    best: ["Roof mounting"], notFor: ["Indoor use only"], before: ["Needs roof mounting and a cable run.", "Powered by PoE — pair with an indoor router."],
    specs: [["Network", "5G / 4G"], ["Rating", "IP65"], ["Power", "PoE injector"]], nets: SIM5, install: "recommended", labels: ["Requires installation"],
  }),
  zt("zte-mf283u", "ZTE MF283U 4G Router", "MF283U", {
    cat: "4g-routers", price: 45000, icon: "router", tags: ["4g", "sim", "indoor", "users-10"],
    benefit: "Budget 4G router with LAN ports and antenna connectors.", problem: "Affordable SIM internet at home.", who: "Homes and kiosks.",
    best: ["Small homes"], notFor: ["Many users"], before: [SPEED], specs: [["Network", "4G LTE Cat4"], ["LAN", "4 × 10/100"], ["Antenna ports", "2 × SMA"]],
    nets: SIM, labels: ["Best budget option"], volt: "12V DC", rec: UPS,
  }),
  zt("zte-mc801a", "ZTE MC801A 5G Indoor CPE", "MC801A", {
    cat: "5g-routers", price: 185000, icon: "router", tags: ["5g", "4g", "sim", "indoor", "wifi6"],
    benefit: "5G indoor router with WiFi 6.", problem: "No fibre but 5G available.", who: "Homes in 5G coverage.",
    best: ["Replacing 4G"], notFor: ["No-5G areas"], before: ["Check 5G coverage.", SPEED], specs: [["Network", "5G / 4G"], ["WiFi", "AX1800 WiFi 6"]],
    nets: SIM5, labels: ["Best for home"], volt: "12V DC", rec: UPS,
  }),
  zt("zte-mf985", "ZTE MF985 4G LTE-A Pocket MiFi", "MF985", {
    cat: "mifi", price: 42000, icon: "mifi", tags: ["4g", "sim", "portable"],
    benefit: "Premium 4G MiFi with long battery.", problem: "All-day portable internet.", who: "Frequent travellers.",
    best: ["Long days out"], notFor: ["Households"], before: [SPEED], specs: [["Network", "4G LTE Cat9"], ["Battery", "3000 mAh"]],
    nets: SIM, labels: ["Portable"],
  }),
  // ───────── MikroTik ─────────
  mt("mikrotik-hap-ac2", "MikroTik hAP ac² Dual-Band Router", "RBD52G-5HacD2HnD", {
    cat: "wifi-routers", alsoIn: ["business-routers"], price: 65000, icon: "router", tags: ["gigabit", "wifi5", "managed", "indoor"],
    benefit: "RouterOS router with dual-band WiFi for SMEs and hotspots.", problem: "You need hotspot vouchers or VPN on a budget.", who: "Small offices, hotels, cybercafés.",
    best: ["Hotspot billing", "VPN"], notFor: ["Plug-and-play home users"], before: [ROUTEROS], specs: [["Ports", "5 × Gigabit"], ["WiFi", "AC1200 dual-band"], ["RouterOS", "Level 4"]],
    users: "Up to ~40 users", diff: "Intermediate", install: "recommended", labels: ["Installer favourite"],
  }),
  mt("mikrotik-ltap-lte6", "MikroTik LtAP LTE6 Kit", "LtAP LTE6", {
    cat: "4g-routers", price: 150000, icon: "router", tags: ["4g", "sim", "outdoor"],
    benefit: "Rugged dual-SIM LTE router for vehicles and remote sites.", problem: "Internet in a bus, truck or remote cabin.", who: "Transport, field sites.",
    best: ["Vehicles", "Failover"], notFor: ["Home users"], before: [ROUTEROS, "Antennas sold separately for vehicle use."], specs: [["Network", "4G LTE Cat6"], ["SIM", "3 slots"], ["Power", "12–30V DC"]],
    nets: SIM, diff: "Advanced", install: "recommended", volt: "12–30V DC",
  }),
  mt("mikrotik-chateau-5g", "MikroTik Chateau 5G ax", "Chateau 5G ax", {
    cat: "5g-routers", price: 360000, icon: "router", tags: ["5g", "4g", "sim", "wifi6", "managed"],
    benefit: "5G router with full RouterOS control.", problem: "5G internet with business-grade routing.", who: "Offices needing VPN on 5G.",
    best: ["Failover and VPN"], notFor: ["Plug-and-play homes"], before: [ROUTEROS, SPEED], specs: [["Network", "5G / 4G"], ["WiFi", "WiFi 6"], ["Ports", "4 × Gigabit, 1 × 2.5G"]],
    nets: SIM5, diff: "Intermediate", install: "recommended",
  }),
  mt("mikrotik-ccr2004-1g-12s-2xs", "MikroTik CCR2004-1G-12S+2XS Cloud Core Router", "CCR2004-1G-12S+2XS", {
    cat: "business-routers", price: 0, quote: true, icon: "router", tags: ["sfp", "managed"],
    benefit: "High-throughput SFP+ core router for ISPs.", problem: "Routing thousands of subscribers.", who: "ISPs, WISPs and campuses.",
    best: ["BGP, core routing"], notFor: ["Offices without network engineers"], before: [ROUTEROS, "SFP modules sold separately."], specs: [["Ports", "12 × SFP+, 2 × 25G SFP28, 1 × Gigabit"], ["Mount", "1U rack"]],
    diff: "Professional installation recommended", install: "required", labels: ["Enterprise-grade", "Available by quotation"], accent: 3,
  }),
  mt("mikrotik-cap-ac", "MikroTik cAP ac Ceiling Access Point", "RBcAPGi-5acD2nD", {
    cat: "access-points", price: 55000, icon: "ap", tags: ["ceiling", "poe", "controller", "wifi5"],
    benefit: "Ceiling AP managed by a MikroTik router via CAPsMAN.", problem: "Extend a MikroTik network with roaming WiFi.", who: "Hotels, offices.",
    best: ["CAPsMAN networks"], notFor: ["Non-MikroTik networks"], before: [ROUTEROS, POE_AT], specs: [["WiFi", "AC1200"], ["Ports", "2 × Gigabit"]],
    diff: "Intermediate", install: "recommended",
  }),
  mt("mikrotik-sxtsq-5-ac", "MikroTik SXTsq 5 ac Outdoor CPE", "SXTsq 5 ac", {
    cat: "outdoor-access-points", price: 50000, icon: "ap", tags: ["outdoor"],
    benefit: "Compact 5 GHz CPE for WISP subscribers and links.", problem: "Connect a building to a wireless ISP tower.", who: "WISPs, estates.",
    best: ["Links of a few km with clear line of sight"], notFor: ["Blocked paths"], before: [ROUTEROS, "Line of sight required."], specs: [["Band", "5 GHz AC"], ["Gain", "16 dBi"]],
    diff: "Advanced", install: "required", labels: ["Requires installation"],
  }),
  mt("mikrotik-wireless-wire", "MikroTik Wireless Wire 60 GHz Kit", "RBwAPG-60adkit", {
    cat: "outdoor-access-points", price: 230000, icon: "ap", tags: ["outdoor", "gigabit"],
    benefit: "Pre-paired 60 GHz gigabit link between nearby buildings.", problem: "Fast link without digging for fibre.", who: "Campuses and offices.",
    best: ["Up to ~200 m clear line of sight"], notFor: ["Heavy rain paths over long distances"], before: ["Rain reduces 60 GHz range.", "Line of sight required."], specs: [["Band", "60 GHz"], ["Speed", "Up to 1 Gbps"]],
    diff: "Intermediate", install: "required", labels: ["Requires installation"],
  }),
  mt("mikrotik-crs326-24g-2s", "MikroTik CRS326-24G-2S+RM Cloud Router Switch", "CRS326-24G-2S+RM", {
    cat: "managed-switches", price: 210000, icon: "switch", tags: ["ports-16", "gigabit", "managed", "sfp"],
    benefit: "24-port managed switch with SFP+ uplinks.", problem: "VLANs across a growing office.", who: "Offices and ISPs.",
    best: ["VLAN networks"], notFor: ["PoE devices"], before: ["Runs RouterOS or SwOS — configuration needed.", "No PoE."], specs: [["Ports", "24 × Gigabit, 2 × SFP+"], ["Mount", "1U rack"]],
    diff: "Advanced", install: "recommended",
  }),
  mt("mikrotik-s-rj10", "MikroTik S+RJ10 10G RJ45 SFP+ Module", "S+RJ10", {
    cat: "sfp-modules", price: 72000, icon: "fibre", tags: ["sfp"],
    benefit: "10G copper module for SFP+ ports.", problem: "Connect a 10G RJ45 device to an SFP+ port.", who: "Network engineers.",
    best: ["Short copper 10G links"], notFor: ["Fibre runs"], before: ["Runs hot — check port compatibility."], specs: [["Speed", "10G/5G/2.5G/1G"], ["Reach", "Up to 30 m Cat6A"]], diff: "Advanced",
  }),
  mt("mikrotik-configuration-service", "MikroTik Setup & Configuration Service", "SVC-MT-CONFIG", {
    cat: "network-monitoring", price: 0, quote: true, icon: "tool", tags: ["managed"],
    benefit: "Our engineers configure your MikroTik: hotspot, VPN, multi-WAN, load balancing and firewall.", problem: "You bought MikroTik but need it set up properly.",
    who: "Offices, hotels, ISPs.", best: ["Hotspot configuration", "VPN configuration", "Multi-WAN and load balancing", "Firewall rules"], notFor: ["Non-MikroTik hardware"],
    before: ["Priced per scope after a short call.", "Remote or on-site."], specs: [["Scope", "Setup, hotspot, VPN, multi-WAN, load balancing, firewall"]],
    diff: "Professional installation recommended", install: "required", labels: ["Available by quotation"],
  }),
  // ───────── Ubiquiti ─────────
  ub("ubiquiti-udm-pro", "Ubiquiti UniFi Dream Machine Pro", "UDM-Pro", {
    cat: "business-routers", alsoIn: ["firewalls"], price: 520000, icon: "firewall", tags: ["managed", "controller", "sfp"],
    benefit: "Rack gateway with controller, firewall and NVR bay.", problem: "Central control for a whole office network.", who: "Offices, hotels, schools.",
    best: ["Multi-AP networks", "UniFi Protect cameras"], notFor: ["Small homes"], before: ["Hard drive for Protect sold separately."], specs: [["Ports", "8 × Gigabit LAN, SFP+ WAN/LAN"], ["Mount", "1U rack"]],
    diff: "Advanced", install: "recommended", labels: ["Best for business"],
  }),
  ub("ubiquiti-u6-pro", "Ubiquiti UniFi U6 Pro Access Point", "U6-Pro", {
    cat: "access-points", price: 210000, icon: "ap", tags: ["ceiling", "poe", "controller", "wifi6"],
    benefit: "High-capacity WiFi 6 ceiling AP.", problem: "Crowded office or hall WiFi.", who: "Offices, churches, schools.",
    best: ["High-density rooms"], notFor: ["Networks without a controller"], before: [UNIFI_CTRL, POE_AT], specs: [["WiFi", "WiFi 6, 4×4 on 5 GHz"], ["Power", "802.3at PoE+"]],
    users: "Up to ~300 clients", coverage: "About 140 m² per AP", diff: "Intermediate", install: "recommended", labels: ["Best for offices"],
  }),
  ub("ubiquiti-u7-pro", "Ubiquiti UniFi U7 Pro WiFi 7 Access Point", "U7-Pro", {
    cat: "access-points", price: 330000, icon: "ap", tags: ["ceiling", "poe", "controller", "wifi7"],
    benefit: "WiFi 7 tri-band AP with 6 GHz.", problem: "Future-proof high-speed office WiFi.", who: "Modern offices.",
    best: ["WiFi 7 devices"], notFor: ["Older-device-only networks"], before: [UNIFI_CTRL, POE_AT, "Needs a 2.5G switch port for full speed."], specs: [["WiFi", "WiFi 7, 2.4/5/6 GHz"], ["Uplink", "2.5 GbE"]],
    users: "Up to ~300 clients", diff: "Intermediate", install: "recommended", labels: ["Premium"],
  }),
  ub("ubiquiti-u6-mesh", "Ubiquiti UniFi U6 Mesh Outdoor Access Point", "U6-Mesh", {
    cat: "outdoor-access-points", price: 220000, icon: "ap", tags: ["outdoor", "poe", "controller", "wifi6"],
    benefit: "Weatherproof WiFi 6 AP for courtyards and poolsides.", problem: "No WiFi outdoors.", who: "Hotels, estates, churches.",
    best: ["Outdoor areas"], notFor: ["Networks without a controller"], before: [UNIFI_CTRL, POE_AT], specs: [["WiFi", "WiFi 6"], ["Rating", "IP55"]],
    diff: "Intermediate", install: "required", labels: ["Requires installation"],
  }),
  ub("ubiquiti-usw-lite-8-poe", "Ubiquiti UniFi Switch Lite 8 PoE", "USW-Lite-8-PoE", {
    cat: "poe-switches", alsoIn: ["managed-switches"], price: 125000, icon: "switch", tags: ["ports-8", "poe", "gigabit", "managed", "controller"],
    benefit: "Managed PoE switch for UniFi APs and cameras.", problem: "Power a few UniFi APs.", who: "Small UniFi networks.",
    best: ["2–4 APs"], notFor: ["Many cameras — 52 W budget"], before: [UNIFI_CTRL, "Only 4 ports are PoE."], specs: [["Ports", "8 × Gigabit (4 PoE+)"], ["PoE budget", "52 W"]],
    diff: "Beginner", install: "recommended",
  }),
  ub("ubiquiti-usw-24-poe", "Ubiquiti UniFi Switch 24 PoE", "USW-24-PoE", {
    cat: "poe-switches", alsoIn: ["managed-switches"], price: 480000, icon: "switch", tags: ["ports-16", "poe", "gigabit", "managed", "sfp", "controller"],
    benefit: "24-port managed PoE switch for larger UniFi sites.", problem: "Power many APs and cameras centrally.", who: "Offices, schools, hotels.",
    best: ["Up to 16 PoE devices"], notFor: ["Home networks"], before: [UNIFI_CTRL, "95 W PoE budget across 16 ports."], specs: [["Ports", "24 × Gigabit (16 PoE), 2 × SFP"], ["Mount", "1U rack"]],
    diff: "Intermediate", install: "recommended", labels: ["Best for business"],
  }),
  ub("ubiquiti-loco-m5", "Ubiquiti airMAX NanoStation Loco M5", "LocoM5", {
    cat: "outdoor-access-points", price: 58000, icon: "ap", tags: ["outdoor"],
    benefit: "Popular low-cost 5 GHz CPE for links and WISP clients.", problem: "Short building-to-building link.", who: "Estates and WISPs.",
    best: ["Links up to a few km in clear line of sight"], notFor: ["Blocked paths", "High-throughput backbones"], before: ["airMAX — not managed by UniFi.", "Line of sight required."], specs: [["Band", "5 GHz"], ["Gain", "13 dBi"], ["Power", "24V passive PoE"]],
    diff: "Intermediate", install: "required", labels: ["Requires installation", "Installer favourite"],
  }),
  ub("ubiquiti-g5-bullet", "Ubiquiti UniFi Protect G5 Bullet Camera", "UVC-G5-Bullet", {
    cat: "ip-cameras", alsoIn: ["bullet-cameras", "outdoor-cameras"], price: 190000, icon: "camera", tags: ["poe", "outdoor"],
    benefit: "2K (4 MP) wired PoE camera for a UniFi Protect recording system—not a standalone WiFi or SIM camera.", problem: "Adds a fixed view of an entrance or gate to a compatible UniFi Protect recorder, with footage stored on that recorder rather than inside the camera.", who: "Homes and businesses with a UniFi Protect recorder, or buyers budgeting a complete Protect installation.",
    best: ["A fixed view of a gate or entrance", "Adding a camera to a compatible UniFi Protect system"], notFor: ["A standalone camera without a Protect recorder", "A replacement for a WiFi, SIM or battery-powered camera"], before: ["Needs a UniFi Protect recorder with storage (UDM-Pro, CloudKey Gen2+ or UNVR); confirm your exact console and available recording capacity.", "Budget a compatible 802.3af PoE source and Ethernet cable; a PoE injector and recorder are not included.", "IP55 does not mean waterproof in every installation. Check exposure, cable entry and mounting with your installer.", "A gate overview is not a guarantee of face or number-plate identification; assess angle, distance and lighting at the site."], specs: [["Resolution", "2K (4 MP)"], ["Rating", "IP55"], ["Power", "PoE (802.3af)"], ["Network", "10/100 Mbps Ethernet (RJ45)"]],
    diff: "Intermediate", install: "required", labels: ["Supports remote monitoring"],
    volt: "PoE (802.3af) from a PoE switch, UniFi gateway port or injector", backup: "The camera has no battery. To keep recording during power cuts, put the PoE source (switch, UniFi console port or injector) and the Protect recorder on a UPS or inverter; add the router only if you need remote viewing during outages.", nets: ["UniFi Protect"], compat: ["UniFi Dream Machine Pro / SE", "Cloud Key Gen2 Plus", "UniFi NVR (UNVR)", "UniFi PoE switches"],
    box: ["G5 Bullet camera", "Mounting hardware (screws and anchors)", "Quick-start guide", "No PoE injector or recorder — buy separately if you do not already have them"],
    faqs: [
      { q: "What else do I need for a working G5 Bullet installation?", a: "You need a compatible UniFi Protect console with recording storage, an 802.3af PoE source and a network cable to the camera. Confirm the console model, storage capacity and spare PoE port before buying. This listing is for the camera, not a complete recording kit; ask WiFi Store to quote the missing equipment and installation separately." },
      { q: "Can the G5 Bullet connect directly to WiFi or a mobile SIM?", a: "No. Its network connection is wired 10/100 Mbps Ethernet and its power is PoE. It is not a WiFi or 4G camera. Internet at the recorder enables remote access, but does not replace the camera's Ethernet cable or Protect recorder." },
      { q: "Where does the G5 Bullet record footage?", a: "It records to a UniFi Protect console with storage, such as a UniFi Dream Machine Pro/SE, Cloud Key Gen2 Plus or UniFi NVR. It is not designed for third-party NVRs, so plan the recorder and hard drive with the camera." },
      { q: "How is the G5 Bullet powered?", a: "Over a single network cable using PoE (802.3af). Use a PoE switch, a PoE port on your UniFi console, or a PoE injector. Keep the cable run under 100 m, and put the switch and recorder on a UPS if you need recording during power cuts." },
      { q: "Can I watch the G5 Bullet remotely on my phone?", a: "Yes, through the UniFi Protect app once the recorder is online and linked to a UI account. Remote viewing needs working internet at the site; recording continues locally if the internet drops but the recorder still has power." },
      { q: "Does the G5 Bullet need professional installation?", a: "We recommend it. Installation involves outdoor cable runs, weatherproof connections, mounting height and angle, and adding the camera to UniFi Protect. Tell us the number of cameras and cable distances and we will confirm the install cost." },
      { q: "How many days of footage will the G5 Bullet store?", a: "There is no fixed number of days supplied by the camera. Retention depends on the Protect recorder's available storage, total camera count, recording quality and continuous or motion recording settings. Share your recorder model, storage and desired retention period for an assessment; do not choose a drive size from camera resolution alone." },
    ],
  }),
];
