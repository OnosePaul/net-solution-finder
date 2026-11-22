import type { Product } from './catalog-metadata';

/** Exact affected rows only: imported model digits were incorrectly interpreted as port counts. */
export const mifiPortCorrections: Record<string, { source: string; benefit: string; overview: string }> = {
  'tp-link-tl-mr3040-portable-battery-powered-3g-3-75g-wireless-n-router': {
    source: 'https://static.tp-link.com/resources/document/TL-MR3040_V2_User_Guide.pdf',
    benefit: 'TP-Link TL-MR3040 is a battery-powered travel router that shares a supported external USB modem connection; it is not a hotspot with a built-in cellular modem.',
    overview: 'For a mobile-data setup, TL-MR3040 needs a compatible external USB modem, its SIM service and supported firmware. The model number does not mean 40 Ethernet ports. Compare this older travel-router workflow with a self-contained MiFi before choosing; confirm the actual hardware revision, battery condition and supported modem list.',
  },
  'tp-link-tl-mr3020-portable-wifi-3g-router-150mbps-n-wireless': {
    source: 'https://www.tp-link.com/us/home-networking/5g-4g-router/tl-mr3020/',
    benefit: 'TP-Link TL-MR3020 shares a compatible external USB modem or suitable wired connection over local Wireless N WiFi; it does not contain a cellular SIM modem.',
    overview: 'TL-MR3020 is a compact travel router, not a 20-port switch or a self-contained pocket hotspot. Mobile access depends on a supported USB modem and compatible firmware. Confirm the revision, upstream connection and power supply; its Wireless N speed is a local theoretical link rate rather than a cellular speed guarantee.',
  },
  'tp-link-m5250-portable-wifi-3g-router-w-embedded-sim-300mbps-n': {
    source: 'https://www.tp-link.com/us/support/download/m5250/',
    benefit: 'TP-Link M5250 is a legacy 3G mobile WiFi hotspot; check whether its supported cellular service is still suitable at your location before choosing it.',
    overview: 'M5250 is intended to share a compatible 3G SIM connection with nearby wireless devices. It is not a 50-port Ethernet router. Confirm the full regional model, available operator service, charging requirements and battery condition; compare current 4G or 5G hotspots if the intended network no longer provides compatible 3G access.',
  },
  'tp-link-m7300-portable-wifi-4g-router-w-embedded-sim-300mbps-n-router': {
    source: 'https://static.tp-link.com/res/down/doc/M7300_V1_UG.pdf',
    benefit: 'TP-Link M7300 is an LTE mobile WiFi hotspot for sharing a compatible SIM data service with nearby phones and laptops.',
    overview: 'Use the exact M7300 regional documentation to check LTE bands, SIM service and charging. The old “00 ports” entry was generated from the model number, not a hardware specification. A USB connection is not proof of Ethernet or tethering support, and actual mobile speed depends on the operator, location and plan.',
  },
  'tp-link-m5360-portable-wifi-3g-router-w-embedded-sim-300mbps-n': {
    source: 'https://static.tp-link.com/res/down/doc/M5360_V2_UG.pdf',
    benefit: 'TP-Link M5360 combines legacy 3G mobile WiFi and a power-bank function; verify the regional service and charging requirements before buying.',
    overview: 'Choose M5360 only after confirming compatible 3G coverage, its SIM settings and the actual unit’s battery condition. It is not a 60-port router. The power-bank function does not establish laptop charging support or guaranteed backup hours; check the manufacturer’s output requirements against the device you intend to charge.',
  },
};

export function applyMifiPortCorrection(p: Product): Product {
  const correction = mifiPortCorrections[p.slug];
  if (!correction) return p;
  return {
    ...p, benefit: correction.benefit, overview: correction.overview,
    specs: p.specs.filter(s => s.label.toLowerCase() !== 'ports'),
    beforeYouBuy: [...p.beforeYouBuy.filter(s => !/\b\d+\s+ports?\b/i.test(s)), 'Confirm the exact revision and manufacturer interface diagram; the removed port count was an import error, not a verified specification.'],
  };
}