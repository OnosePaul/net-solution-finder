/** Use-case bundles. Bundle prices are SAMPLE figures. */
export type Bundle = { slug: string; name: string; solves: string; items: string[]; optional: string[]; price: number; installFee: number | null; compat: string };

export const bundles: Bundle[] = [
  { slug: "home-backup-internet", name: "Home Backup Internet", solves: "Keeps you online when fibre, Starlink or grid power fails.", items: ["hexanet-4g-router-a12", "voltkeep-router-mini-ups", "linkline-cat6-5m"], optional: [], price: 0, installFee: null, compat: "Check the mini UPS output matches the router voltage (12 V)." },
  { slug: "large-house-wifi", name: "Large House WiFi", solves: "Spreads WiFi across a large house or duplex.", items: ["nodewave-mesh-3pack", "linkline-cat6-5m"], optional: ["voltkeep-router-mini-ups"], price: 0, installFee: 25000, compat: "Works with any fibre, 4G/5G or Starlink router." },
  { slug: "small-office", name: "Small Office Network", solves: "Reliable wired and wireless network for up to ~20 staff.", items: ["nodewave-dual-wan-router-b2", "nodewave-poe-switch-8", "nodewave-ceiling-ap-6", "linkline-cat6-outdoor-305"], optional: [], price: 0, installFee: 120000, compat: "Access point count confirmed after site survey." },
  { slug: "solar-cctv", name: "Solar CCTV Starter", solves: "Camera coverage where there is no electricity.", items: ["clearsight-4g-solar-cam", "brightyard-solar-flood-200w"], optional: [], price: 0, installFee: 15000, compat: "Needs mobile signal and direct sunlight." },
  { slug: "starlink-power-backup", name: "Starlink Power Backup", solves: "Keeps Starlink running through outages.", items: ["powerpod-station-500", "sunvolt-mono-450w"], optional: ["fixpoint-starlink-pipe-mount"], price: 0, installFee: null, compat: "Runtime is an estimate; depends on kit, weather and sunlight." },
];
