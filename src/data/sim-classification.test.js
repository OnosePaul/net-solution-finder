import { test, expect } from "bun:test";
import { products } from "./catalog";
const wired = ["synology-wrx560-ax3000-wireless-dual-band-2-5g-gigabit-router","synology-rt6600-ax6600-wireless-tri-band-2-5g-gigabit-router","tp-link-tl-mr3040-portable-battery-powered-3g-3-75g-wireless-n-router","d-link-dir-x6060-11ax-ultra-wi-fi-router-with-6000mbps-speed-8-simultane","mikrotik-rb5009upr-s-in-1-4ghz-1gb-7xgb-1x2-5gb-1xsfp"];
test("non-SIM routers are not listed as 4G/5G SIM routers", () => {
  for (const s of wired) { const p = products.find(x => x.slug === s); expect(p).toBeTruthy(); expect(["4g-routers","5g-routers"]).not.toContain(p.category); }
});
test("no 2.5G Ethernet product sits in 5G routers", () => {
  expect(products.filter(p => p.category === "5g-routers" && /2\.5G/i.test(p.name)).map(p => p.slug)).toEqual([]);
});
