/** Use-case bundles. Bundle prices are SAMPLE figures. */
export type Bundle = { slug: string; name: string; solves: string; items: string[]; optional: string[]; price: number; installFee: number | null; compat: string };

export const bundles: Bundle[] = [
  { slug: "home-backup-internet", name: "Home Backup Internet", solves: "Keeps you online when fibre, Starlink or grid power fails.", items: ["tp-link-archer-mr600", "wgp-mini-ups-103", "cat6-utp-patch-cable-5m"], optional: [], price: 0, installFee: null, compat: "Check the mini UPS output matches the router voltage (12 V)." },
  { slug: "large-house-wifi", name: "Large House WiFi", solves: "Spreads WiFi across a large house or duplex.", items: ["tp-link-deco-x20-3-pack", "cat6-utp-patch-cable-5m"], optional: ["wgp-mini-ups-103"], price: 0, installFee: 25000, compat: "Works with any fibre, 4G/5G or Starlink router." },
  { slug: "small-office", name: "Small Office Network", solves: "Reliable wired and wireless network for up to ~20 staff.", items: ["nodewave-dual-wan-router-b2", "tp-link-tl-sg1008p", "ubiquiti-u6-lite", "outdoor-cat6-utp-cable-305m"], optional: [], price: 0, installFee: 120000, compat: "Access point count confirmed after site survey." },
  { slug: "solar-cctv", name: "Solar CCTV Starter", solves: "Camera coverage where there is no electricity.", items: ["ezviz-eb8-4g", "solar-floodlight-200w-sf-200"], optional: [], price: 0, installFee: 15000, compat: "Needs mobile signal and direct sunlight." },
  { slug: "starlink-power-backup", name: "Starlink Power Backup", solves: "Keeps Starlink running through outages.", items: ["ecoflow-river-2-pro", "ja-solar-jam72s30-550w"], optional: ["starlink-pipe-adapter"], price: 0, installFee: null, compat: "Runtime is an estimate; depends on kit, weather and sunlight." },
];
