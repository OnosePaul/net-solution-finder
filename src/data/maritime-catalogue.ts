import type { NetworkingRow } from "./networking-catalogue";
import type { RadioRow } from "./radio-catalogue";

// Maritime and connectivity price-list import (October 2026): models already in the store and rows without an exact model were skipped.
export const maritimeNetworkRows: NetworkingRow[] = [
  ["Peplink", "peplink-max-br1-mobile-4g-lte-router", "Peplink MAX BR1 Mobile 4G LTE Router", "MAX BR1", "4g-routers", 825000, 0, "Peplink MAX BR1 Mobile 4G LTE Router. Confirm the exact hardware version, modem or licence bundle, warranty and current availability on WhatsApp before payment."],
  ["Peplink", "peplink-balance-310x-multi-wan-business-router", "Peplink Balance 310X Multi-WAN Business Router", "Balance 310X", "business-routers", 4350000, 0, "Peplink Balance 310X Multi-WAN Business Router. Confirm the exact hardware version, modem or licence bundle, warranty and current availability on WhatsApp before payment."],
  ["Peplink", "peplink-b-one-plus-dual-wan-router", "Peplink B One Plus Dual-WAN Router", "B One Plus", "business-routers", 675000, 0, "Peplink B One Plus Dual-WAN Router. Confirm the exact hardware version, modem or licence bundle, warranty and current availability on WhatsApp before payment."],
  ["MikroTik", "mikrotik-css318-16g-2s-in-16-port-gigabit-smart-switch", "MikroTik CSS318-16G-2S+IN 16-Port Gigabit Smart Switch", "CSS318-16G-2S+IN", "managed-switches", 350000, 0, "MikroTik CSS318-16G-2S+IN 16-Port Gigabit Smart Switch. Confirm the exact hardware version, modem or licence bundle, warranty and current availability on WhatsApp before payment."],
  ["MikroTik", "mikrotik-crs310-8g-2s-in-2-5g-cloud-router-switch", "MikroTik CRS310-8G+2S+IN 2.5G Cloud Router Switch", "CRS310-8G+2S+IN", "managed-switches", 320000, 0, "MikroTik CRS310-8G+2S+IN 2.5G Cloud Router Switch. Confirm the exact hardware version, modem or licence bundle, warranty and current availability on WhatsApp before payment."],
];

export const maritimeRadioRows: RadioRow[] = [
  ["Cobham", "cobham-sailor-6248-vhf-marine-radio", "Cobham SAILOR 6248 VHF Marine Radio", "SAILOR 6248", "marine-radios", 0, 1],
  ["Cobham", "cobham-sailor-7222-vhf-dsc-class-a-marine-radio", "Cobham SAILOR 7222 VHF DSC Class A Marine Radio", "SAILOR 7222", "marine-radios", 0, 1, ["SAILOR 7224 VHF control unit", "SAILOR 6201 handset with cradle", "SAILOR 7226 VHF transceiver unit", "Transceiver power cable (2.5 m)"]],
  ["Furuno", "furuno-fm-8900s-vhf-radiotelephone", "Furuno FM-8900S VHF Radiotelephone", "FM-8900S", "marine-radios", 0, 1],
  ["ICOM", "icom-ic-m510-marine-vhf-dsc-radio", "ICOM IC-M510 Marine VHF DSC Radio with Smartphone Control", "IC-M510", "marine-radios", 1800000, 0],
  ["ICOM", "icom-ic-m87-vhf-pmr-marine-handheld", "ICOM IC-M87 VHF PMR Marine Handheld Radio", "IC-M87", "marine-radios", 0, 1],
  ["ICOM", "icom-ic-m73euro-vhf-marine-handheld", "ICOM IC-M73EURO VHF Marine Handheld Radio", "IC-M73EURO", "marine-radios", 0, 1],
  ["ICOM", "icom-ic-gm1600e-gmdss-survival-craft-radio", "ICOM IC-GM1600E GMDSS Survival Craft Radio", "IC-GM1600E", "marine-radios", 2355000, 0],
  ["ICOM", "icom-ic-m37e-buoyant-vhf-marine-handheld", "ICOM IC-M37E Buoyant VHF Marine Handheld Radio", "IC-M37E", "marine-radios", 0, 1],
  ["Garmin", "garmin-vhf-215i-marine-radio", "Garmin VHF 215i Marine Radio", "VHF 215i", "marine-radios", 0, 1],
  ["Garmin", "garmin-vhf-115i-marine-radio", "Garmin VHF 115i Marine Radio", "VHF 115i", "marine-radios", 0, 1],
  ["Garmin", "garmin-vhf-215i-ais-marine-radio", "Garmin VHF 215i AIS Marine Radio", "VHF 215i AIS", "marine-radios", 0, 1],
  ["ICOM", "icom-ic-m25-floating-vhf-marine-handheld", "ICOM IC-M25 Floating VHF Marine Handheld Radio", "IC-M25", "marine-radios", 150000, 0],
  ["Thuraya", "thuraya-xt-pro-satellite-phone", "Thuraya XT-PRO Satellite Phone", "XT-PRO", "satellite-phones", 2300000, 0],
  ["JRC", "jrc-jhs-800s-class-a-vhf-radio", "JRC JHS-800S Class A VHF Radio", "JHS-800S", "marine-radios", 0, 1],
  ["JRC", "jrc-jln-740-doppler-speed-log", "JRC JLN-740 Doppler Speed Log", "JLN-740", "marine-navigation", 0, 1],
];

import p0 from "@/assets/maritime-products/peplink-max-br1-mobile-4g-lte-router.webp.asset.json";
import p1 from "@/assets/maritime-products/peplink-balance-310x-multi-wan-business-router.webp.asset.json";
import p2 from "@/assets/maritime-products/peplink-b-one-plus-dual-wan-router.webp.asset.json";
import p3 from "@/assets/maritime-products/mikrotik-css318-16g-2s-in-16-port-gigabit-smart-switch.webp.asset.json";
import p4 from "@/assets/maritime-products/mikrotik-crs310-8g-2s-in-2-5g-cloud-router-switch.webp.asset.json";
import p5 from "@/assets/maritime-products/cobham-sailor-6248-vhf-marine-radio.webp.asset.json";
import p6 from "@/assets/maritime-products/cobham-sailor-7222-vhf-dsc-class-a-marine-radio.webp.asset.json";
import p7 from "@/assets/maritime-products/furuno-fm-8900s-vhf-radiotelephone.webp.asset.json";
import p8 from "@/assets/maritime-products/icom-ic-m510-marine-vhf-dsc-radio.webp.asset.json";
import p9 from "@/assets/maritime-products/icom-ic-m73euro-vhf-marine-handheld.webp.asset.json";
import p10 from "@/assets/maritime-products/icom-ic-gm1600e-gmdss-survival-craft-radio.webp.asset.json";
import p11 from "@/assets/maritime-products/icom-ic-m37e-buoyant-vhf-marine-handheld.webp.asset.json";

export const maritimeImages: Record<string, string> = {
  "peplink-max-br1-mobile-4g-lte-router": p0.url,
  "peplink-balance-310x-multi-wan-business-router": p1.url,
  "peplink-b-one-plus-dual-wan-router": p2.url,
  "mikrotik-css318-16g-2s-in-16-port-gigabit-smart-switch": p3.url,
  "mikrotik-crs310-8g-2s-in-2-5g-cloud-router-switch": p4.url,
  "cobham-sailor-6248-vhf-marine-radio": p5.url,
  "cobham-sailor-7222-vhf-dsc-class-a-marine-radio": p6.url,
  "furuno-fm-8900s-vhf-radiotelephone": p7.url,
  "icom-ic-m510-marine-vhf-dsc-radio": p8.url,
  "icom-ic-m73euro-vhf-marine-handheld": p9.url,
  "icom-ic-gm1600e-gmdss-survival-craft-radio": p10.url,
  "icom-ic-m37e-buoyant-vhf-marine-handheld": p11.url,
};
