import type { IconKey, Product, ProductLabel } from "./catalog";
import { networkingRows, type NetworkingRow } from "./networking-catalogue";
import { businessRows } from "./business-catalogue";
import { sellerRows } from "./seller-catalogue";
import { maritimeNetworkRows } from "./maritime-catalogue";
import { cctvNetworkRows } from "./cctv-catalogue";
import { enterpriseRows, enterpriseTemplates } from "./enterprise-catalogue";
import { businessImages } from "./business-images";

/**
 * Networking range imported from the supplier catalogue (Sept 2026). The sheet carries name,
 * model and price only, so copy stays cautious and exact specs are confirmed before payment.
 * Each product gets answer-style FAQs (price, fit, installation) for search and AI answers.
 */
const LAGOS = "Lagos 1–3 working days · rest of Nigeria 3–7 working days (subject to supplier stock)";
const CONFIRM = "Exact model version, region and warranty are confirmed on WhatsApp before payment.";
const SPEED = "Advertised WiFi speeds are combined radio maximums — real speed depends on your internet plan, walls and devices.";

type T = {
  icon: IconKey; tags: string[]; kind: string; benefit: string; problem: string; who: string;
  best: string[]; notFor: string[]; before: string[]; install: Product["installation"]; labels?: ProductLabel[];
};

const tpl: Record<string, T> = {
  "wifi-routers": { icon: "router", kind: "WiFi router", tags: ["wifi", "fibre", "home", "indoor"], benefit: "WiFi router for fibre, cable or Starlink internet.", problem: "Your provider's router is slow or doesn't reach every room.", who: "Homes and small offices on a wired or Starlink connection.", best: ["Flats and single-floor homes", "Small offices"], notFor: ["SIM internet — no SIM slot", "Large multi-floor homes on one unit"], before: ["Needs an existing internet line (fibre ONT, modem or Starlink).", SPEED], install: "not needed" },
  "mesh-wifi": { icon: "mesh", kind: "mesh WiFi system", tags: ["mesh", "wifi", "home", "indoor"], benefit: "Several units working as one WiFi network across a larger home.", problem: "Dead spots in bedrooms, upstairs or the boys' quarters.", who: "Larger homes and duplexes.", best: ["Duplexes", "Multi-room homes"], notFor: ["One-room apartments"], before: ["Coverage depends on walls, floors and unit placement.", SPEED], install: "optional" },
  "wifi-extenders": { icon: "extender", kind: "WiFi extender", tags: ["wifi", "home"], benefit: "Pushes existing WiFi into one or two weak rooms.", problem: "One room has poor WiFi.", who: "Homes with a single weak spot.", best: ["One weak room"], notFor: ["Whole-house coverage"], before: ["Speed through an extender is lower than at the main router."], install: "not needed" },
  "wifi-adapters": { icon: "router", kind: "WiFi adapter", tags: ["wifi", "usb"], benefit: "Adds or upgrades WiFi on a desktop or laptop.", problem: "Your computer has old or no WiFi.", who: "PC and laptop users.", best: ["Desktop PCs"], notFor: ["Sharing internet with other devices"], before: ["Check drivers for your operating system."], install: "not needed" },
  "4g-routers": { icon: "router", kind: "4G LTE router", tags: ["4g", "sim", "mtn", "airtel", "glo", "9mobile"], benefit: "SIM-powered router that shares 4G internet over WiFi and Ethernet.", problem: "No fibre at your address.", who: "Homes, shops and sites on SIM internet.", best: ["Homes without fibre", "Backup internet"], notFor: ["Areas with weak 4G signal"], before: ["Check 4G signal where the router will sit.", "Confirm it is unlocked for Nigerian networks."], install: "not needed" },
  "5g-routers": { icon: "router", kind: "5G router", tags: ["5g", "4g", "sim"], benefit: "5G SIM router for faster fixed wireless internet.", problem: "4G is too slow and there's no fibre.", who: "Homes and offices inside 5G coverage.", best: ["Remote work", "Streaming"], notFor: ["Areas without 5G — it falls back to 4G"], before: ["Check 5G coverage at your exact address.", "Confirm Nigerian 5G band support."], install: "not needed" },
  mifi: { icon: "mifi", kind: "portable router", tags: ["4g", "portable", "travel"], benefit: "Portable router or hotspot you can carry.", problem: "You need internet on the move.", who: "Travellers and field staff.", best: ["A few devices on the go"], notFor: ["Whole-office internet"], before: ["Battery life depends on use and signal."], install: "not needed", labels: ["Portable"] },
  "business-routers": { icon: "router", kind: "business router", tags: ["business", "vpn", "dual-wan"], benefit: "Router with business features such as VPN, dual-WAN or DSL.", problem: "A consumer router can't handle your office users or branches.", who: "Offices, branches and IT teams.", best: ["Small and medium offices", "Branch links"], notFor: ["Simple home use"], before: ["Configuration needs networking knowledge.", "Check the modem type (DSL/cable) matches your line."], install: "recommended" },
  firewalls: { icon: "firewall", kind: "firewall", tags: ["security", "business", "utm"], benefit: "Network firewall that protects and controls business internet traffic.", problem: "Your office network is exposed to threats and uncontrolled browsing.", who: "Offices, schools, banks and multi-branch companies.", best: ["Offices", "Branch security"], notFor: ["Homes with a single router"], before: ["Most security features need an active subscription licence.", "Should be configured by a certified engineer."], install: "recommended", labels: ["Best for business"] },
  "network-licences": { icon: "firewall", kind: "licence / subscription", tags: ["licence", "subscription", "business"], benefit: "Software licence or subscription that activates features on existing network hardware.", problem: "Your appliance's security or support subscription has expired.", who: "IT teams renewing firewall or network services.", best: ["Renewals", "Adding security services"], notFor: ["Buying hardware — this is software only"], before: ["Send us the serial number of your device so we match the right licence.", "Licences are non-refundable once activated."], install: "not needed" },
  "access-points": { icon: "ap", kind: "wireless access point", tags: ["business", "wifi", "poe", "indoor"], benefit: "Ceiling or wall WiFi access point for offices and larger homes.", problem: "One router can't cover your office or users.", who: "Offices, hotels, schools and large homes.", best: ["Offices", "Hotels"], notFor: ["Use without a router or controller"], before: ["Needs PoE power (injector or PoE switch) unless stated.", "Several units may be needed — ask for a coverage plan."], install: "recommended" },
  "outdoor-access-points": { icon: "ap", kind: "outdoor wireless unit", tags: ["outdoor", "business", "point-to-point"], benefit: "Weatherproof WiFi or point-to-point link between buildings.", problem: "You need WiFi outdoors or a link to another building.", who: "Estates, campuses, farms and ISPs.", best: ["Outdoor areas", "Building-to-building links"], notFor: ["Links without clear line of sight"], before: ["Point-to-point links need clear line of sight.", "Mounting and alignment by a technician is recommended."], install: "required", labels: ["Requires installation"] },
  "network-switches": { icon: "switch", kind: "network switch", tags: ["ethernet", "business"], benefit: "Adds more wired Ethernet ports for computers, TVs and printers.", problem: "Your router doesn't have enough ports.", who: "Homes and offices.", best: ["Plug-and-play expansion"], notFor: ["VLANs — unmanaged switches have none"], before: ["Check port speed (10/100 vs Gigabit) matches your needs."], install: "not needed" },
  "managed-switches": { icon: "switch", kind: "managed switch", tags: ["managed", "vlan", "business"], benefit: "Managed switch with VLANs and control for larger networks.", problem: "Your network needs separation, monitoring or more control.", who: "Offices, schools and data rooms.", best: ["VLANs", "Structured networks"], notFor: ["Home users who want plug-and-play"], before: ["Setup needs networking knowledge.", "Rack-mount ears may be sold separately."], install: "recommended", labels: ["Best for offices"] },
  "poe-switches": { icon: "switch", kind: "PoE switch or injector", tags: ["poe", "cctv", "business"], benefit: "Powers cameras, phones and access points over the network cable.", problem: "You don't want a power socket at every camera or AP.", who: "CCTV and WiFi installations.", best: ["IP cameras", "Access points"], notFor: ["Devices that aren't PoE powered"], before: ["Check the total PoE budget covers all connected devices."], install: "optional" },
  "sfp-modules": { icon: "fibre", kind: "SFP transceiver", tags: ["sfp", "fibre", "business"], benefit: "Fibre or copper module for switch and router uplinks.", problem: "You need a fibre uplink between switches or buildings.", who: "Network engineers and data rooms.", best: ["Switch uplinks"], notFor: ["Switches without SFP ports"], before: ["Check compatibility with your switch brand — many are vendor-locked.", "Match fibre type (single/multi-mode) and distance."], install: "recommended" },
  "nas-storage": { icon: "drive", kind: "NAS / network storage", tags: ["nas", "storage", "backup", "business"], benefit: "Network storage for shared files, backups and CCTV recordings.", problem: "Files and backups are scattered across laptops and flash drives.", who: "Offices, creatives and homes that need central backup.", best: ["File sharing", "Backups"], notFor: ["A single backup copy only — keep an off-site copy too"], before: ["Most units are sold diskless — hard drives are extra unless stated.", "Use a UPS to protect against power cuts."], install: "optional" },
  "portable-drives": { icon: "drive", kind: "portable solid-state drive", tags: ["storage", "backup", "portable", "ssd"], benefit: "Pocket-sized solid-state storage for moving and backing up large files.", problem: "Video, design and backup files are too slow or too big to carry on a flash drive.", who: "Creatives, field teams and offices that move files between machines.", best: ["Transferring large files", "Offline backups"], notFor: ["Serving files over the network — it is not a NAS"], before: ["Speed depends on the USB port you use — an older USB 2 port is far slower than the drive's rating.", "Format the drive for the machines you use (Windows, macOS or Android) before filling it.", "One drive is not a backup — keep a second copy somewhere else."], install: "not needed" },
  "internal-drives": { icon: "drive", kind: "internal hard drive", tags: ["storage", "backup", "nas", "hdd"], benefit: "Internal hard drive for a NAS, desktop or recorder.", problem: "Your NAS, PC or recorder has no drive in it or has run out of space.", who: "Offices, creatives and CCTV recorders that need bulk storage.", best: ["NAS bays", "Desktop and recorder storage"], notFor: ["Plugging in over USB — it needs a drive bay or an enclosure"], before: ["This is a bare internal drive — it needs a NAS, PC or USB enclosure to connect.", "Check the interface (SATA) and the bay size (3.5-inch drives need their own power).", "For redundancy, buy at least two drives so RAID can protect your files."], install: "optional" },
  "ip-phones": { icon: "monitor", kind: "IP phone", tags: ["voip", "sip", "business", "phone"], benefit: "Business desk phone for calls over a compatible IP telephony system.", problem: "Your team needs reliable desk calling through an office VoIP or PBX platform.", who: "Offices, hotels, reception desks and customer-service teams.", best: ["Business calling", "Desk-based teams"], notFor: ["Use without a compatible SIP service or PBX"], before: ["Confirm SIP/PBX compatibility and whether a power supply or PoE connection is included.", "Some older or proprietary phones only work with specific call platforms."], install: "recommended", labels: ["Best for business"] },
  "conference-phones": { icon: "monitor", kind: "conference phone", tags: ["voip", "sip", "conference", "business"], benefit: "Conference phone for group calls in a compatible meeting-room phone system.", problem: "Laptop speakers and ordinary handsets make group calls difficult to hear.", who: "Meeting rooms, boardrooms and hybrid teams.", best: ["Group audio calls", "Meeting rooms"], notFor: ["Rooms beyond the microphone coverage of one unit"], before: ["Confirm the supported calling platform, room size and whether expansion microphones are needed.", "Subscriptions and call accounts are not included unless stated."], install: "recommended", labels: ["Best for business"] },
  "dect-phones": { icon: "monitor", kind: "cordless IP phone", tags: ["voip", "sip", "dect", "cordless", "business"], benefit: "Cordless business handset for calls away from a fixed desk.", problem: "Staff need to answer office calls while moving around the site.", who: "Hotels, warehouses, clinics, shops and mobile office teams.", best: ["Mobile staff", "Cordless office calling"], notFor: ["Use without a compatible base station or WiFi/SIP service"], before: ["Confirm whether a matching base station is required and included.", "Indoor range and battery life depend on the building and usage."], install: "recommended", labels: ["Best for business"] },
  "phone-accessories": { icon: "cable", kind: "IP phone accessory", tags: ["voip", "phone", "accessory", "business"], benefit: "Accessory for a compatible business phone or conference system.", problem: "Your phone system needs extra keys, cordless coverage or meeting-room audio support.", who: "Offices, hotels and IT teams extending an existing phone system.", best: ["Compatible phone systems", "Office upgrades"], notFor: ["Standalone use without the matching phone or platform"], before: ["Send the exact phone or conference-system model so compatibility can be checked.", "Accessories may require separate power, cabling or firmware support."], install: "optional", labels: ["Best for business"] },
  serial: { icon: "cable", kind: "serial-to-Ethernet converter", tags: ["industrial", "rs485", "rs232", "modbus", "business"], benefit: "Connects RS-232, RS-422 or RS-485 equipment to a computer or network.", problem: "Meters, PLCs or controllers only have a serial port and can't be reached over the network.", who: "Engineers, facility managers and integrators with industrial or legacy serial equipment.", best: ["Modbus meters and inverters", "Legacy access control and PLCs"], notFor: ["Ordinary Ethernet devices — they don't need it"], before: ["Match the serial standard (RS-232, RS-422 or RS-485), baud rate and wiring of your device.", "Check driver or configuration software support for your operating system."], install: "optional" },
  lightning: { icon: "power", kind: "lightning protection air terminal", tags: ["lightning", "earthing", "protection", "telecom"], benefit: "Early-streamer lightning air terminal for buildings, masts and rooftop equipment.", problem: "Lightning strikes damage buildings, telecom masts and rooftop network or solar equipment.", who: "Commercial buildings, estates, telecom towers and industrial sites.", best: ["Buildings and towers", "Rooftop telecom and solar equipment"], notFor: ["Replacing indoor surge protectors — use both", "Installation without a down-conductor and earth"], before: ["Protection radius depends on mast height and the protection level in the site design — it is not fixed.", "Must be installed with a proper down-conductor and low-resistance earth by a qualified installer.", "Pair with surge protection on power and data lines for full protection."], install: "required", labels: ["Requires installation"] },
  module: { icon: "switch", kind: "network module / accessory", tags: ["cisco", "module", "enterprise", "business"], benefit: "Expansion module or accessory for compatible enterprise switches, routers or firewalls.", problem: "Your switch, router or firewall needs more ports, voice features, stacking or rack mounting.", who: "IT teams and integrators extending an existing enterprise platform.", best: ["Adding ports or features", "Upgrading existing chassis"], notFor: ["Use without the matching host device"], before: ["Send the exact host model and software version so compatibility can be confirmed.", "Optics, cables and licences are usually separate."], install: "recommended", labels: ["Best for business"] },
  psu: { icon: "power", kind: "network power supply", tags: ["power-supply", "cisco", "redundancy", "business"], benefit: "Replacement or redundant power supply for compatible network switches.", problem: "A failed or single power supply puts your switch and network at risk.", who: "Server rooms and IT teams that need redundancy.", best: ["Redundant power", "Replacing failed units"], notFor: ["Switches outside the supported model list"], before: ["Confirm the exact switch model and airflow direction.", "PoE budget depends on the power supply rating — check before mixing units."], install: "optional" },
  memory: { icon: "drive", kind: "router memory upgrade", tags: ["memory", "dram", "cisco", "router"], benefit: "Approved memory upgrade for compatible routers.", problem: "Your router needs more memory for SD-WAN, security or additional services.", who: "IT teams running feature-rich edge routers.", best: ["SD-WAN and security services"], notFor: ["Routers outside the supported model list"], before: ["Confirm the router model and current memory before ordering.", "Fitting memory needs a planned shutdown."], install: "recommended" },
  wlc: { icon: "ap", kind: "wireless LAN controller", tags: ["wifi", "controller", "enterprise", "cisco"], benefit: "Central controller that manages enterprise access points and WiFi policy.", problem: "Managing dozens of access points one by one is slow and inconsistent.", who: "Campuses, hospitals, hotels and large offices with many access points.", best: ["Central WiFi management", "Large AP deployments"], notFor: ["Small sites with a few access points"], before: ["Access-point licences are bought separately.", "Confirm your access-point models are supported by the controller software."], install: "required", labels: ["Requires installation"] },
  "network-accessories": { icon: "cable", kind: "network / AV accessory", tags: ["accessory", "av", "business"], benefit: "Accessory for network, AV or server-room installations.", problem: "Your installation needs a specific connector, switcher or adapter.", who: "Installers and IT teams.", best: ["Installations"], notFor: ["General home use"], before: ["Check compatibility with your existing equipment."], install: "optional" },
  "starlink-accessories": { icon: "mount", kind: "Starlink product", tags: ["starlink", "satellite"], benefit: "Starlink kit or accessory for satellite internet.", problem: "You need reliable internet where fibre and 4G don't reach.", who: "Homes, estates, farms and remote sites.", best: ["Remote sites", "Backup internet"], notFor: ["Sites with blocked sky view"], before: ["Starlink needs a clear view of the sky.", "A Starlink service plan is billed separately by Starlink."], install: "optional", labels: ["Compatible with Starlink"] },
  "network-antennas": { icon: "ap", kind: "antenna", tags: ["antenna"], benefit: "Antenna for better WiFi or 4G signal.", problem: "Weak signal.", who: "Homes and sites.", best: ["Weak signal areas"], notFor: ["No signal at all"], before: ["Check connector type."], install: "recommended" },
  "ethernet-cables": { icon: "cable", kind: "cabling accessory", tags: ["cable", "cat6"], benefit: "Cabling or connectors for wired networks.", problem: "You need reliable wired links.", who: "Installers and offices.", best: ["Structured cabling"], notFor: ["Outdoor runs unless rated"], before: ["Check category (Cat5e/6/6A) and length."], install: "optional" },
  "network-racks": { icon: "rack", kind: "network rack", tags: ["rack", "cabinet"], benefit: "Rack or cabinet to organise network equipment.", problem: "Equipment is loose and hard to manage.", who: "Offices and server rooms.", best: ["Server rooms"], notFor: ["Home use"], before: ["Check depth fits your equipment."], install: "recommended" },
  "voip-pbx": { icon: "monitor", kind: "IP PBX / VoIP gateway", tags: ["voip", "pbx", "sip", "business", "telephony"], benefit: "Office phone system or gateway that connects IP phones, SIM lines and analogue lines.", problem: "Your team shares mobile numbers and calls get missed or can't be transferred.", who: "Offices, hotels, schools, hospitals and call centres.", best: ["Office phone systems", "Connecting GSM or analogue lines to IP phones"], notFor: ["A single home phone"], before: ["Count your extensions, concurrent calls and external lines (SIP, GSM/LTE or analogue) before choosing a model.", "Expansion modules only fit the PBX models they are made for.", "Setup, dial plans and trunks should be configured by an experienced installer."], install: "recommended", labels: ["Best for business"] },
  "ip-cameras": { icon: "camera", kind: "IP camera", tags: ["cctv", "ip", "poe", "security"], benefit: "Network CCTV camera for homes, shops and business premises.", problem: "You can't see what happens at your gate, shop floor or office.", who: "Homes, shops, offices and estates.", best: ["Entrances and perimeters", "Shops and receptions"], notFor: ["Use without a recorder, app or power source"], before: ["Most models need a PoE switch or power supply and a compatible NVR or app.", "Detail depends on distance, lens and lighting — night colour needs some ambient or built-in light.", "Recording people may be subject to privacy and surveillance laws — use signage."], install: "recommended" },
  nvrs: { icon: "recorder", kind: "network video recorder", tags: ["cctv", "nvr", "recorder", "security"], benefit: "Records and plays back IP cameras on site, with remote viewing.", problem: "Your camera footage isn't stored safely or can't be reviewed.", who: "Homes, shops and businesses running IP cameras.", best: ["Recording IP cameras"], notFor: ["Analogue (coaxial) cameras — use a DVR"], before: ["Hard drives are usually sold separately — size storage to the days of footage you need.", "Check channel count, PoE ports and camera resolution support."], install: "recommended" },
  dvrs: { icon: "recorder", kind: "digital video recorder", tags: ["cctv", "dvr", "analogue", "security"], benefit: "Records analogue/HD-coax CCTV cameras with remote viewing.", problem: "Your coaxial cameras need a reliable recorder.", who: "Sites with analogue or HD-TVI cameras.", best: ["Upgrading analogue CCTV"], notFor: ["IP cameras — use an NVR"], before: ["Hard drives are usually sold separately.", "Check it supports your cameras' format and resolution."], install: "recommended" },
  "video-intercoms": { icon: "doorbell", kind: "door / intercom system", tags: ["intercom", "door", "access", "security"], benefit: "IP video door station or intercom for controlled entry.", problem: "You can't see or speak to visitors before letting them in.", who: "Offices, estates and apartment buildings.", best: ["Gates and reception doors"], notFor: ["Sites without a network connection at the door"], before: ["Needs PoE or power and network cabling to the door.", "Door release needs a compatible electric lock and wiring by an installer."], install: "required", labels: ["Requires installation"] },
  "ups-systems": { icon: "battery", kind: "UPS / UPS battery", tags: ["ups", "backup", "power"], benefit: "Battery backup that keeps network and office equipment running through short outages.", problem: "Power cuts reboot your router, switches and computers.", who: "Offices, server rooms and home offices.", best: ["Routers, switches, PCs and servers"], notFor: ["Long outages on their own — pair with an inverter or generator", "ACs and pumps"], before: ["Runtime depends on the load — ask us to size it.", "Replacement batteries only fit the UPS models listed by the manufacturer."], install: "optional" },
  "surge-protection": { icon: "power", kind: "surge protector / power strip", tags: ["surge", "power", "extension"], benefit: "Protects equipment from spikes and adds outlets where you need them.", problem: "Power surges damage routers, PCs and TVs.", who: "Homes, offices and server rooms.", best: ["Desks and media points"], notFor: ["Replacing a UPS — it gives no backup power"], before: ["Check plug type and total load against the rating.", "A surge protector does not protect against long outages."], install: "not needed" },
  "network-monitoring": { icon: "monitor", kind: "monitoring accessory", tags: ["monitoring", "ups"], benefit: "Remote monitoring for UPS or network equipment.", problem: "You can't see equipment status remotely.", who: "IT teams.", best: ["Server rooms"], notFor: ["Home use"], before: ["Check compatibility with your UPS model."], install: "recommended", labels: ["Supports remote monitoring"] },
  "wifi-cameras": { icon: "camera", kind: "connected security camera", tags: ["wifi", "camera", "security"], benefit: "Connected camera for viewing supported areas through a compatible app.", problem: "You need to check activity at your property.", who: "Homes and small businesses.", best: ["Authorised property monitoring"], notFor: ["Sites without the required network or power"], before: ["Confirm WiFi bands, power requirements, app support and whether cloud recording needs a paid subscription.", "Image detail depends on distance and lighting; comply with privacy and surveillance laws."], install: "recommended" },
  "video-doorbells": { icon: "doorbell", kind: "video doorbell", tags: ["doorbell", "security"], benefit: "View and speak to visitors using a compatible app and network.", problem: "You need to identify visitors before opening the door.", who: "Homes and reception areas.", best: ["Entrance monitoring"], notFor: ["Use without supported WiFi and power"], before: ["Confirm battery or wired power, chime compatibility and subscription costs.", "Follow applicable privacy and surveillance laws."], install: "recommended" },
  "door-sensors": { icon: "sensor", kind: "door/window sensor", tags: ["sensor", "security", "zigbee"], benefit: "Reports opening and closing through a compatible smart-home hub.", problem: "You need notifications when a monitored entry opens.", who: "Homes and offices.", best: ["Compatible smart-home systems"], notFor: ["Standalone alarm use without a compatible hub"], before: ["Confirm the required Zigbee hub, app support and battery type."], install: "optional" },
  "motion-sensors": { icon: "sensor", kind: "motion sensor", tags: ["sensor", "security", "zigbee"], benefit: "Detects movement through a compatible smart-home system.", problem: "You need movement notifications in a monitored area.", who: "Homes and offices.", best: ["Compatible smart-home systems"], notFor: ["Standalone alarm use without a compatible hub"], before: ["Confirm hub compatibility, detection range, placement and battery type."], install: "optional" },
  "security-accessories": { icon: "sensor", kind: "security accessory", tags: ["security", "accessory"], benefit: "Accessory for a matching security device.", problem: "An existing security device needs a compatible accessory.", who: "Owners of compatible security systems.", best: ["Matching manufacturer devices"], notFor: ["Use as a standalone camera or alarm"], before: ["Confirm the exact supported device generation; batteries and chimes are not cameras."], install: "optional" },
  "servers": { icon: "rack", kind: "enterprise server", tags: ["server", "enterprise", "infrastructure"], benefit: "Server hardware for configured business workloads.", problem: "Your business needs a centrally managed computing platform.", who: "IT teams and enterprise projects.", best: ["Approved business workloads"], notFor: ["Unplanned deployment without an IT administrator"], before: ["Confirm processor, memory, drive bays, included disks, operating-system licensing, rails and power redundancy.", "Final configuration and support are confirmed through a structured quotation."], install: "required", labels: ["Enterprise-grade"] },
};

const PRO = new Set(["Cisco", "Fortinet", "Sophos", "WatchGuard", "SonicWall", "Extreme Networks", "Crestron", "Juniper", "HPE Aruba", "Zyxel", "DrayTek", "Teltonika", "Synology", "QNAP", "MikroTik", "Ubiquiti", "RF Elements"]);

// RF Elements horn / sector antennas (5 GHz, WISP-grade) get their own cautious copy — not home WiFi boosters.
const RF_ANTENNA: T = {
  icon: "ap", kind: "5 GHz wireless antenna", tags: ["antenna", "wisp", "outdoor", "5ghz", "business"],
  benefit: "High-performance 5 GHz antenna that focuses the signal into a clean beam and rejects noise for wireless links and coverage.",
  problem: "A wide-angle antenna picks up interference from neighbouring networks and limits how many customers a tower can serve.",
  who: "Wireless internet providers, estates, campuses and building-to-building links.",
  best: ["Point-to-multipoint coverage", "Noise-heavy tower sites", "Long outdoor links"],
  notFor: ["Indoor WiFi coverage", "4G/5G SIM routers", "WiFi without a matching radio"],
  before: [
    "The antenna is passive — it needs a compatible 5 GHz radio; check the connector matches (TwistPort or the RP-SMA adapter).",
    "Stated beam performance only holds when the antenna is pole-mounted and aligned by a technician.",
    "Confirm your radios operate inside the antenna's frequency range before ordering.",
  ],
  install: "required", labels: ["Best for business"],
};
const RF_ADAPTER: T = {
  ...RF_ANTENNA,
  kind: "antenna adapter",
  benefit: "Connects any radio with standard RP-SMA connectors to a StarterDish antenna with near-zero signal loss.",
  problem: "Your radio's coaxial interface can't connect directly to a waveguide antenna.",
  who: "Installers pairing third-party radios with StarterDish antennas.",
  best: ["Connecting a radio to a StarterDish antenna"],
  notFor: ["Use on its own — it is an adapter, not an antenna"],
  before: ["Check your radio uses female RP-SMA connectors.", "Confirm it fits the StarterDish antenna you are buying."],
  install: "optional", labels: [],
};
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export function specsFromName(name: string) {
  const s: { label: string; value: string }[] = [];
  const wifi = name.match(/Wi-?Fi\s?(7|6E|6|5)|802\.11(ax|ac|be|n)|\b(BE|AXE|AX|AC)(\d{3,5})\b/i);
  if (wifi) s.push({ label: "WiFi", value: wifi[0] });
  const ports = name.match(/(\d{1,2})[- ]Port/i);
  if (ports) s.push({ label: "Ports", value: `${ports[1]} ports` });
  const bays = name.match(/(\d{1,2})[- ]Bay/i);
  if (bays) s.push({ label: "Drive bays", value: `${bays[1]} bays` });
  if (/gigabit/i.test(name)) s.push({ label: "Ethernet", value: "Gigabit" });
  if (/10G|10-Gigabit|multi-gig/i.test(name)) s.push({ label: "Uplink", value: "10G / multi-gig" });
  if (/poe/i.test(name)) s.push({ label: "PoE", value: "Yes" });
  // Only extract optical details explicitly present in the supplier's product name.
  if (/(?:\bQSFP28\b|\bQSFP\+|\bSFP\+|\bSFP\b)/i.test(name)) {
    const format = name.match(/(?:\bQSFP28\b|\bQSFP\+|\bSFP\+|\bSFP\b)/i);
    if (format) s.push({ label: "Transceiver format", value: format[0].toUpperCase() });
  }
  const opticalSpeed = name.match(/\b(\d+(?:\.\d+)?)\s*(Gbit\/s|Gbps|Mbit\/s|Mbps)\b/i);
  if (opticalSpeed && /transceiver|SFP|QSFP|media converter/i.test(name)) {
    s.push({ label: "Listed data rate", value: `${opticalSpeed[1]} ${opticalSpeed[2]}` });
  }
  const wavelength = name.match(/\b(\d{3,4})\s*nm\b/i);
  if (wavelength && /transceiver|SFP|QSFP|media converter/i.test(name)) {
    s.push({ label: "Wavelength", value: `${wavelength[1]} nm` });
  }
  if (/rack/i.test(name)) s.push({ label: "Form factor", value: "Rack-mount" });
  return s;
}

const firstSentence = (t: string) => { const m = t.match(/^(.{40,220}?[.!?])\s/); return m ? m[1]! : t.length <= 220 ? t : `${t.slice(0, 217).replace(/\s\S*$/, "")}…`; };

// A few rows sit in the broad storage category but need drive-specific guidance instead of NAS copy.
const TPL_BY_SLUG: Record<string, string> = {
  "samsung-t5-2tb-portable-ssd": "portable-drives",
  "seagate-ironwolf-8tb-nas-hard-drive": "internal-drives",
  ...enterpriseTemplates,
};

export function buildNetworkingProduct([brand, slug, name, model, category, price, quote, overview]: NetworkingRow): Product {
  const t = brand === "RF Elements" ? (/Adapt/i.test(name) ? RF_ADAPTER : RF_ANTENNA) : (tpl[TPL_BY_SLUG[slug] ?? category] ?? tpl["network-accessories"]!);
  const pro = PRO.has(brand) || price > 400000;
  const labels: ProductLabel[] = [...(t.labels ?? [])];
  if (quote) labels.unshift("Available by quotation");
  if (pro && !quote && !labels.includes("Best for business")) labels.push("Best for business");
  if (!pro && price > 0 && price < 60000) labels.push("Best budget option");
  if (/wi-?fi 7|\bBE\d{4,5}\b/i.test(name)) labels.push("Premium");
  const priceText = quote ? "on quotation" : naira(price);
  const diff: Product["difficulty"] | null = brand === "MikroTik" || brand === "Ubiquiti"
    ? (t.install === "required" || price > 300000 ? "Professional installation recommended" : "Intermediate")
    : null;
  const faqs = [
    { q: `How much is the ${name} in Nigeria?`, a: quote ? `The ${brand} ${model} is priced on quotation because licensing, support and exact configuration vary. Send your requirements on WhatsApp for a quote.` : `The ${brand} ${model} costs ${priceText} at WiFi Store, with delivery across Nigeria. The final price is confirmed on WhatsApp before you pay by bank transfer.` },
    { q: `Who is the ${brand} ${model} for?`, a: `${t.who} It's best for ${t.best.join(" and ").toLowerCase()}, and not ideal for ${t.notFor.join(" or ").toLowerCase()}.` },
    { q: `Does the ${brand} ${model} need installation?`, a: t.install === "not needed" ? "Most customers set it up themselves using the quick guide. Our team can help on WhatsApp." : t.install === "required" ? "Yes — professional installation is required. We can arrange it in Lagos and quote for other cities." : "Installation is optional but recommended for the best result; we can configure it for you." },
    { q: `What should I check before buying this ${t.kind}?`, a: [...t.before, CONFIRM].join(" ") },
  ];
  return {
    slug, name, brand, model,
    sku: `WS-PK-${brand.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase()}-${model.replace(/[^A-Za-z0-9]/g, "").slice(0, 14).toUpperCase()}`,
    category, price,
    ...(quote ? { quoteOnly: true } : {}),
    ...(diff ? { difficulty: diff } : {}),
    // Availability is confirmed before payment; imported supplier rows do not carry verified stock.
    ...(quote ? { stock: 0 } : {}),
    warranty: "Manufacturer warranty via supplier (period confirmed per model)", delivery: LAGOS, countries: ["NG"],
    benefit: overview ? firstSentence(overview) : t.benefit,
    ...(overview && overview.length > 0 ? { overview } : {}),
    ...(businessImages[slug] ? { image: businessImages[slug] } : {}), problemSolved: t.problem, whoFor: t.who, bestFor: t.best, notIdealFor: t.notFor,
    beforeYouBuy: [...t.before, CONFIRM],
    users: "Depends on model and use — ask a specialist", coverage: "Depends on layout and installation", powerBackup: "—",
    supportedNetworks: [], compatibleWith: [], voltage: "As supplied by the manufacturer",
    requiredAccessories: [], recommendedAccessories: [], installation: t.install,
    labels, useCase: `${brand} ${t.kind} for ${t.best[0]!.toLowerCase()}.`,
    specs: [{ label: "Brand", value: brand }, { label: "Model", value: model }, { label: "Type", value: t.kind }, ...specsFromName(name)],
    inBox: ["Unit", "Accessories as supplied by the manufacturer"], alternatives: [], faqs, relatedGuides: [],
    tags: [...t.tags, brand.toLowerCase(), pro ? "business" : "home"], icon: t.icon, accent: pro ? 2 : 1,
  };
}

export const networkingProducts: Product[] = [...networkingRows, ...businessRows, ...sellerRows, ...maritimeNetworkRows, ...cctvNetworkRows, ...enterpriseRows].map(buildNetworkingProduct);
