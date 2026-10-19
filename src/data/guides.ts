/** Buying guides (/guides/$slug). Honest, general advice — no brand rankings until real products are verified. */
export type Guide = { slug: string; title: string; summary: string; sections: { h: string; p: string[] }[]; links: { label: string; to: string }[]; faqs: { q: string; a: string }[] };

export const guides: Guide[] = [
  { slug: "best-4g-router-in-nigeria", title: "How to choose a 4G router in Nigeria", summary: "What actually matters when buying a 4G router: signal, bands, antennas, users and backup power.",
    sections: [
      { h: "Start with your signal, not the router", p: ["A router cannot create signal. Check which network (MTN, Airtel, Glo or 9mobile) gives the strongest signal at your address using your phone, ideally in the room where the router will sit.", "If you only get one or two bars indoors, a router with external antenna ports or an outdoor 4G unit will help more than a faster indoor router."] },
      { h: "Check supported bands", p: ["Nigerian networks use several LTE bands. Pick a router that lists the bands your provider uses; unlocked routers let you switch SIMs later."] },
      { h: "Theoretical vs real speed", p: ["The 'up to 150 Mbps' on the box is a lab figure. Real speed depends on your provider, tower load and time of day — often a fraction of the headline number."] },
      { h: "Users and coverage", p: ["Most home 4G routers comfortably serve around 10 light users. For more rooms, add mesh; for power cuts, add a router mini UPS."] },
    ],
    links: [{ label: "4G routers", to: "/4g-routers" }, { label: "Internet backup solution", to: "/solutions/internet-backup" }, { label: "Router UPS", to: "/router-ups" }],
    faqs: [{ q: "Is a 4G router better than a MiFi?", a: "For home use, yes — better antennas, more users and LAN ports. MiFi is for portability." }] },
  { slug: "best-router-for-mtn-5g", title: "Choosing a router for MTN 5G", summary: "When 5G is worth it, what to check before buying and how to place the router.",
    sections: [
      { h: "Confirm 5G coverage first", p: ["5G coverage is limited to parts of some cities and can change street by street. Confirm coverage at your exact address before paying for a 5G router."] },
      { h: "Placement matters more with 5G", p: ["5G signals are more easily blocked by walls. Place the router near a window facing the nearest tower."] },
      { h: "Fallback to 4G", p: ["Choose a router that falls back to 4G automatically when 5G is weak."] },
    ],
    links: [{ label: "5G routers", to: "/5g-routers" }, { label: "Find My Solution", to: "/find-my-solution" }],
    faqs: [{ q: "Will a 5G router work on Airtel?", a: "Only if it is unlocked and supports Airtel's bands. Ask us before buying." }] },
  { slug: "how-to-extend-wifi", title: "How to extend WiFi to every room", summary: "Router placement, extenders, mesh and cabled access points — which to use and when.",
    sections: [
      { h: "1. Move the router", p: ["Central, raised and out of cabinets. This free step often fixes one weak room."] },
      { h: "2. Extender for one room", p: ["A WiFi extender repeats the signal. It's cheap, but devices on it usually get about half the speed."] },
      { h: "3. Mesh for several rooms or floors", p: ["Mesh nodes work as one network and hand devices between them. Cabling nodes together gives the best results."] },
      { h: "4. Access points for offices", p: ["Ceiling access points on cable, powered by a PoE switch, are the most reliable for businesses."] },
    ],
    links: [{ label: "Weak WiFi solution", to: "/solutions/weak-wifi" }, { label: "Mesh WiFi", to: "/mesh-wifi" }, { label: "Extenders", to: "/wifi-extenders" }],
    faqs: [{ q: "Does extending WiFi make internet faster?", a: "No. It spreads the speed you already have to more places." }] },
  { slug: "best-wifi-for-large-house", title: "WiFi for a large house or duplex", summary: "How to plan WiFi for large or multi-storey homes without over-buying.",
    sections: [
      { h: "Plan one node per floor or wing", p: ["Concrete slabs and block walls stop WiFi. Plan a mesh node per floor or large wing, placed in open areas."] },
      { h: "Cable where you can", p: ["An ethernet cable between nodes gives full speed. Wireless links between nodes work but are slower."] },
      { h: "Don't forget power", p: ["Put the main router and nodes on backup power so WiFi stays up during outages."] },
    ],
    links: [{ label: "Large house solution", to: "/solutions/wifi-for-large-house" }, { label: "Two-storey solution", to: "/solutions/wifi-for-two-storey-house" }],
    faqs: [{ q: "Will a 3-pack cover my whole house?", a: "It depends on layout and materials. We won't promise full coverage without seeing the house." }] },
  { slug: "best-cctv-camera-for-home", title: "Choosing CCTV cameras for your home", summary: "WiFi vs PoE cameras, resolution, night vision, storage and privacy.",
    sections: [
      { h: "WiFi or PoE?", p: ["WiFi cameras are simple for 1–2 spots. PoE cameras on an NVR are more reliable for whole compounds."] },
      { h: "Resolution vs identification", p: ["Higher resolution helps identify faces at distance, but lens and placement matter as much as megapixels."] },
      { h: "Privacy", p: ["Don't point cameras into neighbours' property, and follow local surveillance laws."] },
    ],
    links: [{ label: "Home security solution", to: "/solutions/home-security" }, { label: "CCTV builder", to: "/cctv-builder" }],
    faqs: [{ q: "Do cameras work during power cuts?", a: "Only with backup power for cameras, recorder and router." }] },
  { slug: "solar-backup-for-cctv", title: "Solar and backup power for CCTV", summary: "How to size backup power so cameras keep recording.",
    sections: [
      { h: "Add up the load", p: ["IP cameras typically draw 4–10 W each; an NVR 15–40 W. Add the router and switch if you want remote viewing."] },
      { h: "Battery and solar", p: ["Multiply load by hours of backup, then allow for battery depth of discharge and inverter losses."] },
    ],
    links: [{ label: "Solar calculator", to: "/solar-calculator" }, { label: "CCTV backup solution", to: "/solutions/cctv-backup-power" }],
    faqs: [{ q: "Can you guarantee runtime?", a: "No — only estimate it. A site survey confirms actual performance." }] },
  { slug: "best-inverter-for-starlink", title: "Choosing an inverter or power station for Starlink", summary: "Starlink's power needs and what to buy for outages or off-grid sites.",
    sections: [
      { h: "Know the draw", p: ["Starlink lists an average 75–100 W for the Standard kit and 25–40 W for the Mini. Add your router or mesh."] },
      { h: "Power station vs inverter", p: ["A portable power station is plug-and-play for short outages. For daily off-grid use, an inverter with lithium battery and solar panels is better value."] },
    ],
    links: [{ label: "Solar for Starlink", to: "/solutions/solar-for-starlink" }, { label: "Solar calculator", to: "/solar-calculator" }],
    faqs: [{ q: "How many hours will it run?", a: "Use the calculator for an estimate; actual runtime depends on battery, sunlight and kit." }] },
];

export const guideBySlug = (s: string) => guides.find((g) => g.slug === s);
