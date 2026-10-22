import type { IconKey, Product, ProductLabel } from "./catalog";
import { sheetRows } from "./sheet-catalogue";

/**
 * Products imported from the 400-row supplier catalogue sheet. Only real, identifiable
 * models are imported; generic kits, bundles and "regional SKU" rows are left out.
 * Descriptions are deliberately cautious — the sheet carries model and price only,
 * so exact specs are confirmed on WhatsApp before payment.
 */
const LAGOS = "Lagos 1–2 working days · rest of Nigeria 2–5 working days";
const CONFIRM = "Exact variant, colour and region version are confirmed on WhatsApp before payment.";
const SPEED = "Real speed depends on your network signal and data plan, not the device maximum.";

type T = {
  icon: IconKey; tags: string[]; benefit: string; problem: string; who: string;
  best: string[]; notFor: string[]; before: string[]; install: Product["installation"]; labels?: ProductLabel[];
};

const tpl: Record<string, T> = {
  "4g-routers": { icon: "router", tags: ["4g", "sim", "mtn", "airtel", "glo", "9mobile", "indoor"], benefit: "SIM-powered router that shares 4G internet over WiFi.", problem: "No fibre at your address.", who: "Homes and small shops on SIM internet.", best: ["Homes without fibre", "Small shops"], notFor: ["Areas with very weak 4G signal"], before: ["Check your network's 4G signal where the router will sit.", SPEED], install: "not needed" },
  "5g-routers": { icon: "router", tags: ["5g", "4g", "sim", "mtn", "airtel", "indoor"], benefit: "5G SIM router for faster fixed wireless internet.", problem: "4G is too slow and there's no fibre.", who: "Homes and offices inside 5G coverage.", best: ["Remote work", "Streaming"], notFor: ["Areas without 5G — it falls back to 4G"], before: ["Check 5G coverage at your exact address.", SPEED], install: "not needed" },
  "wifi-routers": { icon: "router", tags: ["fibre", "indoor", "home"], benefit: "WiFi router for fibre or wired internet.", problem: "Your ISP router's WiFi is weak or slow.", who: "Homes and small offices on a wired line.", best: ["Flats and small homes"], notFor: ["SIM internet — no SIM slot"], before: ["Needs an existing wired internet line (fibre ONT or modem).", "Large or multi-floor homes may need mesh."], install: "not needed" },
  mifi: { icon: "mifi", tags: ["4g", "sim", "portable", "mtn", "airtel", "glo", "9mobile"], benefit: "Battery-powered hotspot you carry anywhere.", problem: "You need internet on the move.", who: "Students, travellers and field staff.", best: ["A few devices on the go"], notFor: ["Whole-office internet"], before: ["Battery life depends on use and signal.", SPEED], install: "not needed", labels: ["Portable"] },
  "usb-modems": { icon: "mifi", tags: ["4g", "sim", "portable"], benefit: "Plug-in SIM modem for one laptop or a router.", problem: "One laptop needs internet without WiFi sharing.", who: "Laptop users on the go.", best: ["Single laptop"], notFor: ["Sharing with many devices"], before: ["Check it supports your laptop's operating system.", SPEED], install: "not needed" },
  "mesh-wifi": { icon: "mesh", tags: ["indoor", "home", "users-20"], benefit: "Several units that work as one WiFi network.", problem: "WiFi drops in some rooms or floors.", who: "Larger homes and small offices.", best: ["Multi-room homes"], notFor: ["Buildings with very thick walls without extra units"], before: ["Needs an existing internet connection.", "Coverage depends on walls and where units are placed."], install: "optional" },
  "wifi-extenders": { icon: "extender", tags: ["indoor", "home"], benefit: "Pushes WiFi into one or two weak rooms.", problem: "A room has weak or no WiFi.", who: "Homes with one or two dead spots.", best: ["One weak room"], notFor: ["Whole-house coverage — use mesh"], before: ["An extender can only repeat the signal it receives.", "Speed usually drops through an extender."], install: "not needed" },
  "wifi-adapters": { icon: "extender", tags: ["indoor"], benefit: "Adds or upgrades WiFi on a computer.", problem: "Your PC has no WiFi or old WiFi.", who: "Desktop and laptop users.", best: ["Desktops without WiFi"], notFor: ["Improving the router's coverage"], before: ["Check it fits your computer (USB or PCIe) and operating system."], install: "not needed" },
  "powerline-adapters": { icon: "extender", tags: ["indoor", "home"], benefit: "Carries a wired network connection over suitable mains wiring.", problem: "A distant wired device needs a connection without a new Ethernet run.", who: "Homes with suitable electrical wiring.", best: ["Wired devices away from the router"], notFor: ["Repeating WiFi without a separate wireless access point"], before: ["Confirm whether this listing includes one adapter or a complete matched kit.", "Performance depends on wiring, electrical noise and circuit layout; advertised rates are not internet speeds.", "Connect directly to a wall socket and confirm electrical and regional compatibility."], install: "optional" },
  "access-points": { icon: "ap", tags: ["indoor", "ceiling", "controller"], benefit: "Ceiling or wall WiFi for offices and larger spaces.", problem: "One router can't cover the building.", who: "Offices, hotels, schools and churches.", best: ["Business WiFi"], notFor: ["A single small flat"], before: ["Usually powered by PoE — needs a PoE switch or injector.", "Best planned with a site survey."], install: "recommended", labels: ["Best for business"] },
  "outdoor-access-points": { icon: "ap", tags: ["outdoor", "wall"], benefit: "Weatherproof wireless for outdoor coverage or building-to-building links.", problem: "You need WiFi outdoors or a link between buildings.", who: "Estates, campuses, farms and ISPs.", best: ["Outdoor coverage", "Point-to-point links"], notFor: ["Links without clear line of sight"], before: ["Links need clear line of sight.", "Needs mounting, surge protection and proper setup."], install: "required", labels: ["Requires installation"] },
  "network-switches": { icon: "switch", tags: ["gigabit", "unmanaged"], benefit: "More wired ports for PCs, TVs, printers and APs.", problem: "Your router has too few ports.", who: "Homes and offices with wired devices.", best: ["Adding wired ports"], notFor: ["Powering cameras — use a PoE switch"], before: ["Check the number of ports you need."], install: "not needed" },
  "poe-switches": { icon: "switch", tags: ["poe", "gigabit"], benefit: "Powers cameras and access points over the network cable.", problem: "No power sockets where cameras or APs go.", who: "CCTV and business WiFi installs.", best: ["IP cameras", "Access points"], notFor: ["Devices that don't accept PoE"], before: ["Add up the power of every device against the switch's PoE budget."], install: "optional" },
  "managed-switches": { icon: "switch", tags: ["managed", "gigabit", "sfp"], benefit: "Managed switching with VLANs and control for larger networks.", problem: "Your network needs segmenting and control.", who: "Offices, campuses and ISPs.", best: ["Business networks"], notFor: ["Simple home networks"], before: ["Needs configuration by someone with networking knowledge."], install: "recommended", labels: ["Best for business"] },
  "business-routers": { icon: "firewall", tags: ["gigabit", "managed"], benefit: "Business router or gateway for more users and control.", problem: "A home router can't handle your office.", who: "Offices, hotels and multi-user sites.", best: ["Office internet", "Failover and VPN"], notFor: ["Simple home use"], before: ["Needs configuration — we offer setup.", "Most don't include WiFi; add access points."], install: "recommended", labels: ["Best for business"] },
  "network-monitoring": { icon: "rack", tags: ["controller", "managed"], benefit: "Controller for managing and monitoring your network.", problem: "You can't see or manage devices across the network.", who: "Businesses using the matching ecosystem.", best: ["Managing several APs and switches"], notFor: ["Mixed-brand networks"], before: ["Only manages devices from the same ecosystem."], install: "recommended" },
  "fibre-gpon": { icon: "fibre", tags: ["fibre", "sfp"], benefit: "Fibre equipment for GPON and fibre links.", problem: "You need to terminate or extend a fibre connection.", who: "ISPs, estates and fibre customers.", best: ["Fibre installs"], notFor: ["SIM internet"], before: ["ONTs must be compatible with your ISP — confirm before buying.", "Fibre work needs a qualified installer."], install: "recommended" },
  "bullet-cameras": { icon: "camera", tags: ["poe", "outdoor"], benefit: "Outdoor IP camera for gates, yards and perimeters.", problem: "You can't see what happens outside.", who: "Homes and businesses.", best: ["Gates and driveways"], notFor: ["Standalone use without a recorder or controller"], before: ["Needs a compatible recorder or controller and a PoE switch.", "Detail depends on distance and lighting."], install: "recommended" },
  "dome-cameras": { icon: "camera", tags: ["poe", "indoor"], benefit: "Discreet ceiling dome IP camera.", problem: "You need to watch rooms and receptions.", who: "Offices, shops and homes.", best: ["Receptions and tills"], notFor: ["Long-distance views"], before: ["Needs a compatible recorder or controller and a PoE switch."], install: "recommended" },
  "indoor-cameras": { icon: "camera", tags: ["wifi", "indoor"], benefit: "Compact indoor camera.", problem: "You want eyes on a room.", who: "Homes and small shops.", best: ["Rooms and entrances"], notFor: ["Outdoor use"], before: ["Needs the matching app or controller.", "Remote viewing depends on your internet."], install: "not needed" },
  "video-doorbells": { icon: "doorbell", tags: ["wifi"], benefit: "See and speak to visitors from your phone.", problem: "You don't know who's at the door.", who: "Homes and offices.", best: ["Front doors and gates"], notFor: ["Places without WiFi at the door"], before: ["Needs strong WiFi at the door and the matching app or controller."], install: "recommended" },
  "portable-power-stations": { icon: "power", tags: ["portable", "lithium", "router-load", "home-load"], benefit: "Plug-and-play backup power, no installation.", problem: "Outages cut your internet and essentials.", who: "Homes, students and small offices.", best: ["Router, laptop, fans and lights"], notFor: ["ACs, pumps and heavy appliances"], before: ["Runtime depends on what you plug in — ask us to size it.", "Check the output wattage against your devices."], install: "not needed", labels: ["Portable"] },
  "power-banks": { icon: "battery", tags: ["portable"], benefit: "Pocket battery for phones and small devices.", problem: "Your phone or MiFi dies during the day.", who: "Everyone on the move.", best: ["Phones and MiFi"], notFor: ["Laptops unless it supports high-watt USB-C"], before: ["Real capacity delivered is lower than the printed mAh."], install: "not needed", labels: ["Portable"] },
  "smart-accessories": { icon: "mifi", tags: ["portable"], benefit: "Everyday smart accessory from itel.", problem: "You want an affordable wearable or audio accessory.", who: "Phone users.", best: ["Everyday use"], notFor: ["Medical-grade health tracking"], before: ["Check it works with your phone's app."], install: "not needed" },
};

const quotes = new Set<string>();

export const sheetProducts: Product[] = sheetRows.map(([brand, slug, model, category, price, segment, quote]) => {
  const t = tpl[category]!;
  const pro = segment !== "Retail";
  const labels: ProductLabel[] = [...(t.labels ?? [])];
  if (quote) { labels.unshift("Available by quotation"); quotes.add(slug); }
  if (!pro && price < 40000 && !labels.includes("Best budget option")) labels.push("Best budget option");
  const name = `${brand === "TP-Link Omada" ? "TP-Link Omada" : brand} ${model}`;
  const diff: Product["difficulty"] | null = brand === "MikroTik" || brand === "Ubiquiti"
    ? (t.install === "required" || price > 300000 ? "Professional installation recommended" : "Intermediate")
    : null;
  return {
    slug, name, brand, model,
    sku: `WS-${brand.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase()}-${model.replace(/[^A-Za-z0-9]/g, "").toUpperCase()}`,
    category, price,
    ...(quote ? { quoteOnly: true } : {}),
    ...(diff ? { difficulty: diff } : {}),
    stock: quote ? 0 : 8,
    warranty: "12 months (manufacturer, via supplier)", delivery: LAGOS, countries: ["NG"],
    benefit: t.benefit, problemSolved: t.problem, whoFor: t.who, bestFor: t.best, notIdealFor: t.notFor,
    beforeYouBuy: [...t.before, CONFIRM],
    users: "—", coverage: "—", powerBackup: "—",
    supportedNetworks: [], compatibleWith: [], voltage: "—",
    requiredAccessories: [], recommendedAccessories: [], installation: t.install,
    labels, useCase: t.benefit,
    specs: [{ label: "Brand", value: brand }, { label: "Model", value: model }, { label: "Segment", value: segment }],
    inBox: ["Unit", "Accessories as supplied by the manufacturer"], alternatives: [], faqs: [], relatedGuides: [],
    tags: [...t.tags, pro ? "business" : "home"], icon: t.icon, accent: pro ? 2 : 1,
  };
});
