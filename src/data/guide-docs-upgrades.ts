/** Reviewed upgrades of the original short guides — same URLs, full editorial standard. */
import type { GuideDoc } from "./guide-docs";

const REVIEW = { by: "Onose Paul", role: "Project Manager", on: "2026-10-19" };
const AUTHOR = "WiFi Store editorial team";
const NCC = { label: "Nigerian Communications Commission: consumer information", url: "https://ncc.gov.ng/" };
const SPEED = { label: "WiFi Store speed test (fast.wifistore.ng)", url: "https://fast.wifistore.ng/" };
const STARLINK_SPECS = { label: "Starlink specifications (by kit)", url: "https://www.starlink.com/specifications" };
const STARLINK_STD_SHEET = { label: "Starlink Standard kit specification sheet (average 75–100 W)", url: "https://starlink.com/public-files/specification_sheet_standard.pdf" };
const STARLINK_MINI_SHEET = { label: "Starlink Mini specification sheet (average 25–40 W; 12–48 V, 60 W input)", url: "https://starlink.com/public-files/specification_sheet_mini.pdf" };
const UI_G5_BULLET = { label: "Ubiquiti G5 Bullet tech specs (4 W maximum, PoE)", url: "https://techspecs.ui.com/unifi/physical-security/uvc-g5-bullet" };
const DECO = { label: "TP-Link Deco mesh WiFi: system overview", url: "https://www.tp-link.com/en/deco-mesh-wifi/" };
const UI_HELP = { label: "Ubiquiti Help Center: UniFi WiFi and Protect", url: "https://help.ui.com/" };
const NDPC = { label: "Nigeria Data Protection Commission", url: "https://ndpc.gov.ng/" };
const HIK = { label: "Hikvision product specifications", url: "https://www.hikvision.com/en/products/" };
const VICTRON = { label: "Victron Energy: inverter and battery sizing resources", url: "https://www.victronenergy.com/" };

export const upgradedGuides: GuideDoc[] = [
  {
    slug: "best-4g-router-in-nigeria", rank: 6, upgrades: true,
    keywords: "best 4g router nigeria; 4g router for home",
    seoTitle: "How to Choose a 4G Router in Nigeria: Signal, Bands, Antennas | WiFi Store",
    description: "Check signal at your address first, then match bands, antennas, users and backup power. A practical checklist for buying a 4G router in Nigeria.",
    h1: "How to choose a 4G router in Nigeria",
    answer: "Test which network gives the strongest signal where the router will sit, then buy an unlocked 4G router that supports that network's LTE bands. If indoor signal is weak (one or two bars), choose a router with external antenna ports or an outdoor 4G unit rather than a faster indoor model. Add a mini UPS so internet survives short power cuts.",
    table: { caption: "Which 4G device fits your situation", head: ["", "MiFi (pocket)", "Indoor 4G router", "Outdoor 4G unit"], rows: [
      ["Best for", "Travel, 1–3 devices", "Homes and small offices", "Weak indoor signal"],
      ["Antennas", "Internal only", "Internal, some with external ports", "High-gain, mounted outside"],
      ["LAN ports", "Usually none", "Usually 1–4", "Feeds an indoor router by cable"],
      ["Installation", "None", "Plug in", "Mounting and cabling needed"],
    ] },
    sections: [
      { id: "signal", h: "Which network has the best signal at my address?", p: ["A router cannot create signal. Use your phone in the room where the router will sit and compare MTN, Airtel, Glo and 9mobile on the WiFi Store speed test, at different times of day."], list: ["Note download, upload and response time", "Repeat in the evening, when networks are busiest", "Try near a window facing outside"] },
      { id: "bands", h: "What bands should the router support?", p: ["Nigerian networks use several LTE bands. Pick a router that lists the bands your provider uses. An unlocked router lets you switch SIM if coverage changes; ask for lock status in writing for network-branded routers."] },
      { id: "speed", h: "Why is real speed lower than the box says?", p: ["'Up to 150 Mbps' or 'Cat6' is the maximum the router can handle in ideal conditions. Real speed depends on your plan, tower load, distance and walls, and is usually a fraction of that figure."] },
      { id: "users", h: "How many users can a home 4G router handle?", p: ["Box figures such as '32 users' are a connection limit, not a comfortable number. For several people streaming or on video calls, the network speed runs out before the router does. For more rooms, add mesh; for power cuts, add a router mini UPS."] },
    ],
    products: [
      { slug: "hexanet-4g-router-a12", why: "4G+ Cat6 router for homes with moderate signal" },
      { slug: "tenda-4g09", why: "Budget 4G router with dual-band WiFi" },
      { slug: "huawei-b311-221", why: "Compact 4G router for light home use" },
      { slug: "voltkeep-router-mini-ups", why: "Keeps a router running through short power cuts" },
    ],
    faqs: [
      { q: "Is a 4G router better than a MiFi?", a: "For home use, usually yes: better antennas, more comfortable for several users and LAN ports. A MiFi is better when you need to carry the connection." },
      { q: "Will an external antenna fix weak signal?", a: "It often helps when signal is weak but stable, especially mounted outside and pointed at the tower. It cannot help where there is no coverage at all." },
      { q: "Can I use any SIM in a 4G router?", a: "Only if the router is unlocked and supports that network's bands. Ask us to confirm before you buy." },
    ],
    sources: [NCC, SPEED],
    related: [{ label: "4G routers", to: "/4g-routers" }, { label: "MTN vs Airtel 5G router", to: "/guides/best-router-for-mtn-5g" }, { label: "Internet backup solution", to: "/solutions/internet-backup" }],
    author: AUTHOR, review: REVIEW, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Not sure which router suits your signal?", message: "Hello WiFi Store, I read \"How to choose a 4G router in Nigeria\" and need help choosing.", enquiry: "4g-router-advice" },
  },
  {
    slug: "how-to-extend-wifi", rank: 7, upgrades: true,
    keywords: "how to extend wifi; wifi extender vs mesh",
    seoTitle: "How to Extend WiFi to Every Room: Extender vs Mesh vs Access Point | WiFi Store",
    description: "Start with router placement, then choose an extender, mesh or cabled access points. What each option does well and where it falls short.",
    h1: "How to extend WiFi to every room",
    answer: "First move the router to a central, raised, open spot — this alone often fixes one weak room. For one extra room, a WiFi extender is cheapest but devices on it usually get noticeably less speed. For several rooms or floors, use mesh, ideally with nodes connected by cable. For offices, ceiling access points on cable powered by a PoE switch are the most reliable.",
    table: { caption: "Extender vs mesh vs access points", head: ["", "Extender", "Mesh system", "Cabled access points"], rows: [
      ["Best for", "One weak room", "Several rooms or floors", "Offices, large compounds"],
      ["Speed on extended area", "Often around half", "Good; best when cabled", "Most consistent"],
      ["One network name", "Sometimes", "Yes", "Yes, with a controller"],
      ["Installation", "Plug in", "Plug in; cabling optional", "Cabling and PoE switch"],
    ] },
    sections: [
      { id: "placement", h: "Will moving the router help?", p: ["Often. Take it out of cabinets and corners, raise it off the floor, and keep it away from thick walls, mirrors and large metal objects. Test again with the speed test before buying anything."] },
      { id: "extender", h: "When is an extender enough?", p: ["When only one room is weak and you can place the extender halfway, where it still gets a good signal from the router. Because it repeats the signal over the air, devices connected to it usually get less speed."] },
      { id: "mesh", h: "When should I choose mesh?", p: ["For several rooms, floors or a large flat. Mesh nodes form one network and hand devices between them. Connecting nodes with ethernet cable usually gives the most consistent speed; wireless links work but slow down through concrete slabs."] },
      { id: "ap", h: "What about offices?", p: ["Ceiling access points on cable, powered by a PoE switch, handle more users and are easier to manage centrally. This needs planning and installation."] },
    ],
    products: [
      { slug: "roam-extender-ac1200", why: "Extender for a single weak room" },
      { slug: "nodewave-mesh-3pack", why: "Mesh system for multi-room homes" },
      { slug: "tenda-mw6-3pack", why: "Budget mesh for smaller homes" },
      { slug: "tp-link-omada-eap225", why: "Ceiling access point for offices" },
      { slug: "nodewave-poe-switch-8", why: "Powers access points over the network cable" },
    ],
    faqs: [
      { q: "Does extending WiFi make my internet faster?", a: "No. It spreads the speed you already have to more places. If the speed test is slow next to the router, the issue is the internet connection." },
      { q: "Can I mix brands of mesh nodes?", a: "Generally no. Mesh nodes need to be the same system; an extender from another brand creates a separate, less seamless network." },
      { q: "How many mesh nodes do I need?", a: "Roughly one per floor or large wing, but walls and layout decide. We can advise from a floor plan or site visit." },
    ],
    sources: [DECO, UI_HELP, SPEED],
    related: [{ label: "Weak WiFi solution", to: "/solutions/weak-wifi" }, { label: "Mesh WiFi", to: "/mesh-wifi" }, { label: "WiFi extenders", to: "/wifi-extenders" }],
    author: AUTHOR, review: REVIEW, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Want us to plan coverage for your space?", message: "Hello WiFi Store, I read \"How to extend WiFi to every room\" and want help planning coverage.", enquiry: "wifi-coverage" },
  },
  {
    slug: "best-wifi-for-large-house", rank: 8, upgrades: true,
    keywords: "wifi for large house; wifi for duplex nigeria",
    seoTitle: "WiFi for a Large House or Duplex: Plan Nodes, Cabling and Power | WiFi Store",
    description: "How to plan WiFi for a duplex or large home: one mesh node per floor or wing, cabling where possible and backup power for outages.",
    h1: "WiFi for a large house or duplex",
    answer: "Plan roughly one mesh node per floor or large wing, placed in open areas such as landings rather than inside rooms. Connect nodes with ethernet cable where you can; wireless links work but lose speed through concrete slabs. Put the main router and nodes on backup power. Coverage depends on layout and materials, so a site check is the only way to confirm the number of nodes.",
    table: { caption: "Planning WiFi by home size", head: ["Home", "Typical starting point", "Main limitation"], rows: [
      ["3-bed bungalow", "Router plus 1 mesh node", "Thick internal walls"],
      ["Duplex", "1 node per floor, cabled if possible", "Concrete slab between floors"],
      ["Large duplex or mansion", "3+ nodes or cabled access points", "Distance and number of walls"],
      ["Compound with boys' quarters", "Mesh plus outdoor link or cable", "Outdoor gap between buildings"],
    ] },
    sections: [
      { id: "nodes", h: "How many nodes will I need?", p: ["Start with one per floor or wing and adjust after testing. Concrete slabs and block walls absorb WiFi, so two homes of the same size can need different setups."] },
      { id: "cable", h: "Should I cable between nodes?", p: ["Yes where possible. A cabled link usually gives more consistent speed than a wireless one, though the final speed still depends on your internet plan and equipment."] },
      { id: "power", h: "How do I keep WiFi on during power cuts?", p: ["Put the router and every node on a UPS or inverter circuit. A mini UPS suits a single router; several nodes are better served from an inverter."] },
    ],
    products: [
      { slug: "nodewave-mesh-3pack", why: "3-node mesh for multi-floor homes" },
      { slug: "mercusys-halo-h30g-3pack", why: "Budget 3-pack mesh" },
      { slug: "nodewave-ceiling-ap-6", why: "Cabled access point for very large homes" },
      { slug: "voltkeep-router-mini-ups", why: "Backup power for the main router" },
    ],
    faqs: [
      { q: "Will a 3-pack cover my whole house?", a: "It depends on layout and materials. We will not promise full coverage without seeing the house or a floor plan." },
      { q: "Can I reach the boys' quarters?", a: "Often, with a node near the nearest wall or an outdoor point-to-point link. A cable run is most reliable where possible." },
      { q: "Do I need a new router for mesh?", a: "Not always. Many mesh systems can work alongside your existing router or replace its WiFi; we can check your current equipment." },
    ],
    sources: [DECO, UI_HELP],
    related: [{ label: "Large house solution", to: "/solutions/wifi-for-large-house" }, { label: "Two-storey solution", to: "/solutions/wifi-for-two-storey-house" }, { label: "How to extend WiFi", to: "/guides/how-to-extend-wifi" }],
    author: AUTHOR, review: REVIEW, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Book a home WiFi survey", message: "Hello WiFi Store, I read \"WiFi for a large house or duplex\" and want a WiFi survey.", enquiry: "home-wifi-survey" },
  },
  {
    slug: "best-cctv-camera-for-home", rank: 9, upgrades: true,
    keywords: "best cctv camera for home nigeria; wifi vs poe camera",
    seoTitle: "Choosing CCTV Cameras for Your Home: WiFi vs PoE, Night Vision, Storage | WiFi Store",
    description: "WiFi or PoE cameras, resolution vs identification, storage, power and privacy rules — what to decide before buying home CCTV in Nigeria.",
    h1: "Choosing CCTV cameras for your home",
    answer: "For one or two spots, a WiFi camera with cloud or memory-card recording is simplest. For a whole compound, PoE cameras recording to an NVR are more reliable because each camera gets power and data over one cable. Choose by what you need to see (a face at the gate needs more detail than a view of the yard), plan storage and backup power, and do not point cameras into neighbours' property.",
    table: { caption: "WiFi cameras vs PoE camera system", head: ["", "WiFi camera", "PoE cameras + NVR"], rows: [
      ["Best for", "1–2 spots, renters", "Whole compound, 4+ cameras"],
      ["Power", "Socket near each camera", "Over the network cable from a PoE NVR or switch"],
      ["Recording", "Memory card or cloud", "Hard drive in the NVR"],
      ["Reliability", "Depends on WiFi signal", "Not affected by WiFi"],
      ["Installation", "Simple", "Cabling and setup"],
    ] },
    sections: [
      { id: "detail", h: "What resolution do I need?", p: ["Higher resolution helps identify faces and plates at distance, but lens choice, mounting height and lighting matter as much as megapixels. 4 MP suits most home entrances; wide views need more."] },
      { id: "night", h: "What about night vision?", p: ["Infrared gives black-and-white images in darkness. Colour night-vision models need some ambient light. Check the stated range against your distances."] },
      { id: "storage", h: "How long will footage be kept?", p: ["Retention depends on camera count, resolution, motion settings and hard-drive size. Ask us to estimate days of recording for your setup."] },
      { id: "privacy", h: "What are the privacy rules?", p: ["Point cameras at your own property, display a CCTV notice where appropriate, and restrict who can view recordings. Footage of people is personal data under Nigerian data-protection rules."] },
    ],
    products: [
      { slug: "clearsight-ip-dome-4mp", why: "4MP dome for porches and indoor areas" },
      { slug: "hikvision-colorvu-bullet-4mp", why: "Colour night-vision bullet for gates" },
      { slug: "dahua-wizsense-bullet-4mp", why: "Bullet camera with smart motion detection" },
      { slug: "clearsight-nvr-8-poe", why: "8-channel PoE recorder for up to 8 cameras" },
    ],
    faqs: [
      { q: "Do cameras work during power cuts?", a: "Only if the cameras, recorder and router have backup power. Plan a UPS or inverter as part of the system." },
      { q: "Can I watch on my phone?", a: "Yes, through the manufacturer's app, as long as the recorder or camera has internet at the site." },
      { q: "Do I need professional installation?", a: "For PoE systems, we recommend it: cable runs, weatherproofing and camera angles decide how useful the footage is." },
    ],
    sources: [HIK, NDPC],
    related: [{ label: "Home security solution", to: "/solutions/home-security" }, { label: "CCTV builder", to: "/cctv-builder" }, { label: "Solar backup for CCTV", to: "/guides/solar-backup-for-cctv" }],
    author: AUTHOR, review: REVIEW, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Get a CCTV quotation", message: "Hello WiFi Store, I read \"Choosing CCTV cameras for your home\" and want a CCTV quotation.", enquiry: "cctv-quote" },
  },
  {
    slug: "solar-backup-for-cctv", rank: 10, upgrades: true,
    keywords: "solar backup for cctv; ups for cctv nigeria",
    seoTitle: "Solar and Backup Power for CCTV: How to Size It | WiFi Store",
    description: "Add up camera, recorder and router power, multiply by backup hours, allow for battery and inverter losses. A worked method for CCTV backup sizing.",
    h1: "Solar and backup power for CCTV",
    answer: "Add up the power of every camera, the recorder and (for remote viewing) the router and switch. Multiply by the hours of backup you need, then allow extra for battery depth of discharge and inverter losses. This gives an estimate only: actual runtime depends on equipment, battery condition and sunlight, so a site survey confirms the final design.",
    table: { caption: "Typical CCTV power draw (estimates — check each datasheet)", head: ["Device", "Typical draw", "Notes"], rows: [
      ["Ubiquiti G5 Bullet (manufacturer figure)", "4 W maximum", "Powered by PoE; verified on Ubiquiti's spec page, 19 Oct 2026"],
      ["Other IP cameras (estimate)", "4–10 W each", "Use the maximum figure on that model's datasheet; more with infrared on at night"],
      ["NVR with 1 hard drive (estimate)", "15–40 W", "Plus the PoE load of attached cameras; check the recorder datasheet"],
      ["Router (estimate)", "8–15 W", "Check the adapter rating; needed only for remote viewing"],
      ["PoE switch (estimate)", "5–15 W plus camera load", "If cameras are not powered by the NVR"],
    ] },
    sections: [
      { id: "method", h: "How do I calculate backup size?", p: ["Use each device's own datasheet figure where we have one — for example four Ubiquiti G5 Bullets draw at most 4 × 4 W = 16 W. Rows marked estimate are typical ranges, not device-specific figures.", "Worked example with estimates: 4 cameras × 6 W + 25 W NVR + 10 W router ≈ 59 W. For 8 hours, that is about 470 Wh before losses. Allow for usable battery capacity (often around 80–90% for lithium) and inverter losses, so plan for meaningfully more than the raw figure."] },
      { id: "options", h: "UPS, inverter or solar?", p: ["A UPS covers short outages. For long outages, an inverter with a lithium battery is more practical. Adding solar panels recharges the battery during the day, but output varies with weather and shading."] },
      { id: "survey", h: "Why is a site survey needed?", p: ["Panel placement, cable runs, existing loads and real equipment draw all change the design. We never guarantee runtime without one."] },
    ],
    products: [
      { slug: "sunvolt-inverter-2-5kva", why: "Hybrid inverter for CCTV and household loads" },
      { slug: "sunvolt-lithium-24v-100ah", why: "24V lithium battery bank" },
      { slug: "powerpod-station-500", why: "Plug-in power station for small systems" },
    ],
    faqs: [
      { q: "Can you guarantee runtime?", a: "No — only estimate it. A site survey confirms actual performance." },
      { q: "Is solar alone enough?", a: "Not at night. Solar needs a battery to keep cameras recording after dark." },
      { q: "Should the router be on backup too?", a: "Only if you want remote viewing during outages. Recording continues locally without it as long as the cameras and recorder have power." },
    ],
    sources: [UI_G5_BULLET, VICTRON, HIK],
    related: [{ label: "Solar calculator", to: "/solar-calculator" }, { label: "CCTV backup solution", to: "/solutions/cctv-backup-power" }, { label: "Choosing CCTV cameras", to: "/guides/best-cctv-camera-for-home" }],
    author: AUTHOR, review: REVIEW, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Request a power survey", message: "Hello WiFi Store, I read \"Solar and backup power for CCTV\" and want a power survey.", enquiry: "cctv-power-survey" },
  },
  {
    slug: "best-inverter-for-starlink", rank: 11, upgrades: true,
    keywords: "inverter for starlink; power station for starlink nigeria",
    seoTitle: "Choosing an Inverter or Power Station for Starlink | WiFi Store",
    description: "Starlink power draw by kit, power station vs inverter, and how to estimate backup hours — check the official specifications for your kit.",
    h1: "Choosing an inverter or power station for Starlink",
    answer: "Starlink's own specification sheets give an average draw of 75–100 W for the Standard kit and 25–40 W for the Mini. Add any extra router or mesh nodes, then multiply by the hours you need. For short outages, a portable power station is plug-and-play. For daily or off-grid use, an inverter with a lithium battery and solar panels is usually better value. Runtime is always an estimate until confirmed on site.",
    table: { caption: "Power station vs inverter system for Starlink", head: ["", "Portable power station", "Inverter + battery (+ solar)"], rows: [
      ["Best for", "Short outages, portable use", "Daily outages, off-grid sites"],
      ["Setup", "Plug in", "Installation needed"],
      ["Expandability", "Limited", "Add batteries and panels"],
      ["Also powers", "Small loads only", "Router, lights, fans, more"],
    ] },
    sections: [
      { id: "draw", h: "How much power does Starlink use?", p: ["Starlink Standard (V4 with Router 3): average 75–100 W, per Starlink's specification sheet; the power supply is rated 100–240 V, 2.5 A. Starlink Mini: average 25–40 W; it accepts 12–48 V DC at 60 W input, or USB-C PD of at least 100 W (20 V/5 A) with Starlink's USB-C cable accessory. Figures verified 19 October 2026.", "Real draw varies with weather, obstructions and use, so plan on the top of the range."] },
      { id: "example", h: "How long will a 268 Wh power station run Starlink?", p: ["Assume about 85% of the rated capacity is usable after conversion losses: 268 Wh × 0.85 ≈ 228 Wh. Standard kit at 75–100 W: roughly 2.3–3 hours. Mini at 25–40 W: roughly 5.7–9 hours. These are estimates, not guarantees."] },
      { id: "hours", h: "How do I estimate backup hours?", p: ["Divide usable battery watt-hours by your total watts, then reduce for inverter losses. Use the WiFi Store solar calculator for a quick estimate."] },
      { id: "dc", h: "Can I avoid inverter losses?", p: ["Some kits can run from DC with a suitable converter, which can be more efficient. Use only adapters rated for your kit and installed correctly."] },
    ],
    products: [
      { slug: "powerpod-station-500", why: "Portable power station for outages" },
      { slug: "bluetti-eb3a", why: "Smaller power station for Starlink Mini" },
      { slug: "sunvolt-inverter-2-5kva", why: "Hybrid inverter for solar-backed setups" },
      { slug: "starlink-mini-standard-wifi-kit-mini", why: "Lower-power Starlink kit" },
    ],
    faqs: [
      { q: "How many hours will it run?", a: "Use the calculator for an estimate; actual runtime depends on battery, sunlight, kit and usage." },
      { q: "Is a modified sine wave inverter OK?", a: "Pure sine wave inverters are the safer choice for networking equipment." },
      { q: "Will a power station run Starlink Mini longer?", a: "Yes. Starlink lists the Mini at an average 25–40 W versus 75–100 W for the Standard kit, so the same battery typically lasts about two to three times longer. Divide usable capacity by total load for your estimate." },
    ],
    sources: [STARLINK_STD_SHEET, STARLINK_MINI_SHEET, STARLINK_SPECS, VICTRON],
    related: [{ label: "Solar for Starlink", to: "/solutions/solar-for-starlink" }, { label: "Solar calculator", to: "/solar-calculator" }, { label: "Starlink vs MTN FibreX vs 5G", to: "/guides/starlink-vs-mtn-fibrex-vs-5g-nigeria" }],
    author: AUTHOR, review: REVIEW, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Size backup for your Starlink", message: "Hello WiFi Store, I read \"Choosing an inverter or power station for Starlink\" and need help sizing backup.", enquiry: "starlink-power" },
  },
];
