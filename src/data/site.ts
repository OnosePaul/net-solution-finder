/** Planned content (solution pages, industries, guides, services). Pages are built in later phases. */

export const problemPrompts: { text: string; to: string }[] = [
  { text: "My WiFi is weak in some rooms", to: "/solutions/weak-wifi" },
  { text: "I need internet during power outages", to: "/solutions/internet-backup" },
  { text: "I need to monitor my shop remotely", to: "/solutions/shop-security" },
  { text: "I need CCTV at a location without electricity", to: "/solutions/solar-cctv" },
  { text: "I need internet for a construction site", to: "/industries/construction" },
  { text: "I need WiFi for a hotel", to: "/industries/hospitality" },
  { text: "I need to connect two buildings", to: "/solutions/connect-multiple-buildings" },
  { text: "I need backup power for Starlink", to: "/solutions/solar-for-starlink" },
  { text: "I need a network for my office", to: "/solutions/office-network" },
];

export const solutionTopics = [
  { group: "Home", items: ["Weak WiFi", "WiFi for a large house", "WiFi for a two-storey house", "Internet backup", "Starlink WiFi extension", "Portable internet"] },
  { group: "Business", items: ["Office network", "Connect multiple buildings", "Remote-site connectivity"] },
  { group: "Security", items: ["Home security", "Office CCTV", "Shop security", "Warehouse surveillance", "Solar CCTV"] },
  { group: "Solar & backup", items: ["Router backup power", "CCTV backup power", "Solar for Starlink"] },
];

export const industries = [
  { name: "Telecoms & ISPs", scope: "Fibre, GPON, outdoor links, cabinets, solar-powered sites" },
  { name: "Banking & fintech", scope: "Branch networks, CCTV, access control, firewalls, backup power" },
  { name: "Oil, gas, mining & energy", scope: "Satellite links, rugged cameras, industrial backup power" },
  { name: "Logistics & warehouses", scope: "Warehouse WiFi, yard surveillance, access control" },
  { name: "Retail", scope: "POS networks, loss prevention, customer WiFi, backup power" },
  { name: "Hospitality", scope: "Guest WiFi, CCTV, smart locks, inverter backup" },
  { name: "Healthcare", scope: "Segmented networks, CCTV, access control, clinic backup" },
  { name: "Education", scope: "Campus WiFi, labs, CCTV, attendance, solar internet" },
  { name: "Construction", scope: "Temporary site internet, solar CCTV, site offices" },
  { name: "Agriculture & estates", scope: "Farm-wide wireless, solar cameras, perimeter monitoring" },
  { name: "Government & NGOs", scope: "Rural connectivity, field offices, community WiFi" },
  { name: "Churches & events", scope: "Event networking, live-streaming, CCTV, portable power" },
];

export const guideTopics = [
  "Best 4G router in Nigeria",
  "Best router for MTN 5G",
  "How to extend WiFi",
  "Best WiFi for a large house",
  "Best CCTV camera for home",
  "Solar backup for CCTV",
  "Best inverter for Starlink",
];

export const services = [
  { name: "WiFi installation", from: 25000 },
  { name: "Network design", from: null },
  { name: "Office network setup", from: 120000 },
  { name: "Starlink installation", from: 45000 },
  { name: "Starlink relocation", from: 35000 },
  { name: "CCTV installation", from: 15000, unit: "per camera" },
  { name: "Access-control installation", from: 40000 },
  { name: "Solar installation", from: null },
  { name: "Site survey", from: 20000 },
  { name: "Network troubleshooting", from: 15000 },
  { name: "Fibre installation", from: null },
  { name: "Remote configuration", from: 10000 },
  { name: "Annual maintenance", from: null },
  { name: "Multi-site support", from: null },
] as { name: string; from: number | null; unit?: string }[];

export const reviews = [
  { name: "Tolu A.", place: "Lekki, Lagos", text: "They told me an extender wouldn't fix my duplex and sold me mesh instead. Upstairs finally works." },
  { name: "Chinedu O.", place: "Ikeja, Lagos", text: "Mini UPS keeps our shop's router on through most outages. Honest about runtime too." },
  { name: "Grace E.", place: "Yaba, Lagos", text: "Quick WhatsApp answers and the installer set up six cameras in a day." },
];
