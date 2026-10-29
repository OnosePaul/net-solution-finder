import photo0 from "@/assets/mikrotik/rbwapr-2nd.webp.asset.json";
import photo1 from "@/assets/mikrotik/s-85dlc03d.webp.asset.json";
import photo2 from "@/assets/mikrotik/xq-da0001.webp.asset.json";
import photo3 from "@/assets/mikrotik/xq-da0003.webp.asset.json";
import photo4 from "@/assets/mikrotik/rbldf-5nd.webp.asset.json";
import photo5 from "@/assets/mikrotik/rblhg5kit.webp.asset.json";
import photo6 from "@/assets/mikrotik/rbpoe.webp.asset.json";
import photo7 from "@/assets/mikrotik/ccr2004-16g-2s-pc.webp.asset.json";
import photo8 from "@/assets/mikrotik/e62iugs-2axd5axt.webp.asset.json";
import photo9 from "@/assets/mikrotik/rb952ui-5ac2nd-tc.webp.asset.json";
import photo10 from "@/assets/mikrotik/rb962uigs-5hact2hnt.webp.asset.json";
import photo11 from "@/assets/mikrotik/crs317-1g-16s-rm.webp.asset.json";
import photo12 from "@/assets/mikrotik/crs326-4c-20g-2q-rm.webp.asset.json";
import type { Product } from "./catalog";
import { buildNetworkingProduct } from "./products-networking";

// Exact model additions only; prices and stock have not been supplied.
const additions = [
  {
    "model": "RBwAPR-2nD",
    "slug": "mikrotik-rbwapr-2nd",
    "name": "MikroTik wAP R Outdoor Access Point (LTE Modem Not Included)",
    "category": "outdoor-access-points",
    "overview": "Outdoor 2.4 GHz WiFi access point with a miniPCI-e slot for a separately purchased LTE modem.",
    "specs": [
      {
        "label": "WiFi 4, 2.4 GHz",
        "value": "WiFi 4, 2.4 GHz"
      },
      {
        "label": "Ethernet",
        "value": "1 × 10/100 Mbps"
      },
      {
        "label": "Expansion",
        "value": "miniPCI-e; LTE modem not included"
      },
      {
        "label": "Power",
        "value": "9–30 V passive PoE / DC / automotive"
      }
    ],
    "warning": "No LTE modem is included; the SIM slot works only after fitting a compatible modem.",
    "inBox": [
      "wAP R unit",
      "24 V power adapter",
      "Passive PoE injector",
      "Mounting accessories and desktop stand"
    ],
    "photoIndex": 0
  },
  {
    "model": "S+85DLC03D",
    "slug": "mikrotik-s-85dlc03d",
    "name": "MikroTik S+85DLC03D 10G Multimode SFP+ Transceiver",
    "category": "sfp-modules",
    "overview": "850 nm multimode SFP+ optic with duplex LC UPC connectors for compatible 1G/10G fibre links up to 300 metres.",
    "specs": [
      {
        "label": "Form factor",
        "value": "SFP+"
      },
      {
        "label": "Data rate",
        "value": "1G / 10G"
      },
      {
        "label": "Fibre",
        "value": "Multimode, 850 nm"
      },
      {
        "label": "Connector",
        "value": "Duplex LC UPC"
      },
      {
        "label": "Rated distance",
        "value": "Up to 300 m"
      }
    ],
    "warning": "Use matching multimode fibre and compatible ports at both ends; the distance rating does not apply to every fibre grade.",
    "inBox": [
      "S+85DLC03D transceiver"
    ],
    "photoIndex": 1
  },
  {
    "model": "XQ+DA0001",
    "slug": "mikrotik-xq-da0001",
    "name": "MikroTik XQ+DA0001 1m 40G/100G QSFP Direct Attach Cable",
    "category": "sfp-modules",
    "overview": "One-metre direct attach copper cable for compatible 40G QSFP+ and 100G QSFP28 ports in a rack.",
    "specs": [
      {
        "label": "Cable length",
        "value": "1 m"
      },
      {
        "label": "Data rate",
        "value": "40G / 100G"
      },
      {
        "label": "Connectors",
        "value": "QSFP+ / QSFP28"
      }
    ],
    "warning": "This is a copper DAC cable, not an optical module; match the supported port type and rate at both ends.",
    "inBox": [
      "1 m direct attach cable"
    ],
    "photoIndex": 2
  },
  {
    "model": "XQ+DA0003",
    "slug": "mikrotik-xq-da0003",
    "name": "MikroTik XQ+DA0003 3m 40G/100G QSFP Direct Attach Cable",
    "category": "sfp-modules",
    "overview": "Three-metre direct attach copper cable for compatible 40G QSFP+ and 100G QSFP28 connections between nearby racks.",
    "specs": [
      {
        "label": "Cable length",
        "value": "3 m"
      },
      {
        "label": "Data rate",
        "value": "40G / 100G"
      },
      {
        "label": "Connectors",
        "value": "QSFP+ / QSFP28"
      }
    ],
    "warning": "This is a copper DAC cable, not an optical module; verify both host ports and allow for rack cable routing.",
    "inBox": [
      "3 m direct attach cable"
    ],
    "photoIndex": 3
  },
  {
    "model": "RBLDF-5nD",
    "slug": "mikrotik-rbldf-5nd",
    "name": "MikroTik LDF 5 Outdoor Dish Feed Radio",
    "category": "outdoor-access-points",
    "overview": "5 GHz WiFi 4 outdoor radio designed to fit a separate satellite offset dish with a 40 mm mount for directional wireless links.",
    "specs": [
      {
        "label": "Radio",
        "value": "5 GHz 802.11a/n"
      },
      {
        "label": "Ethernet",
        "value": "1 × 10/100 Mbps"
      },
      {
        "label": "Mount",
        "value": "40 mm offset dish feed mount"
      },
      {
        "label": "Power",
        "value": "10–30 V passive PoE"
      }
    ],
    "warning": "The reflector dish is separate. A clear line of sight, matching radio and correct alignment are required; its Ethernet port is limited to 100 Mbps.",
    "inBox": [
      "LDF 5 radio",
      "24 V power adapter",
      "Passive PoE injector"
    ],
    "photoIndex": 4
  },
  {
    "model": "RBLHG5kit",
    "slug": "mikrotik-rblhg5kit",
    "name": "MikroTik LHG 5 Tripack — Three Outdoor CPE Units",
    "category": "outdoor-access-points",
    "overview": "Three-unit LHG 5 package for deploying 5 GHz directional wireless CPEs with integrated 24.5 dBi grid antennas.",
    "specs": [
      {
        "label": "Package",
        "value": "3 × LHG 5 units"
      },
      {
        "label": "Radio",
        "value": "5 GHz 802.11a/n"
      },
      {
        "label": "Antenna",
        "value": "24.5 dBi per unit"
      },
      {
        "label": "Ethernet",
        "value": "1 × 10/100 Mbps per unit"
      },
      {
        "label": "Power",
        "value": "11–30 V passive PoE"
      }
    ],
    "warning": "This is the three-unit package, not the existing four-pack or LHG 5 ac. Check regional radio restrictions and clear line of sight; each port is 100 Mbps.",
    "inBox": [
      "3 × LHG 5 CPE units",
      "Confirm per-unit power supplies, injectors and mounting kits before payment"
    ],
    "photoIndex": 5
  },
  {
    "model": "RBPOE",
    "slug": "mikrotik-rbpoe",
    "name": "MikroTik RBPOE Passive PoE Injector — 10/100Mbps",
    "category": "network-accessories",
    "overview": "Passive PoE injector for compatible 10/100 Mbps RouterBOARD devices, passing the supplied DC voltage to the device.",
    "specs": [
      {
        "label": "Ethernet",
        "value": "10/100 Mbps"
      },
      {
        "label": "Input voltage",
        "value": "10–28 V DC"
      },
      {
        "label": "Output voltage",
        "value": "Same as input"
      },
      {
        "label": "PoE type",
        "value": "Passive"
      }
    ],
    "warning": "It does not negotiate IEEE 802.3af/at and is not Gigabit. Match voltage and polarity; a separate compatible DC power supply is required.",
    "inBox": [
      "RBPOE injector",
      "DC power supply purchased separately"
    ],
    "photoIndex": 6
  },
  {
    "model": "CCR2004-16G-2S+PC",
    "slug": "mikrotik-ccr2004-16g-2s-pc",
    "name": "MikroTik CCR2004-16G-2S+PC Fanless Cloud Core Router",
    "category": "business-routers",
    "overview": "Passively cooled RouterOS v7 router with sixteen Gigabit Ethernet ports and two 10G SFP+ ports for business and ISP networks.",
    "specs": [
      {
        "label": "Ethernet",
        "value": "16 × Gigabit"
      },
      {
        "label": "Fibre",
        "value": "2 × 10G SFP+"
      },
      {
        "label": "CPU",
        "value": "4 cores, 1.2 GHz"
      },
      {
        "label": "RAM",
        "value": "4 GB"
      },
      {
        "label": "Cooling",
        "value": "Passive / fanless"
      },
      {
        "label": "Power",
        "value": "36–57 V DC"
      }
    ],
    "warning": "The PC variant is fanless and differs from CCR2004-16G-2S+. Firewall, queues and VPN settings affect throughput; this is not a WiFi router.",
    "inBox": [
      "CCR2004-16G-2S+PC router",
      "48 V power adapter",
      "Rack ears"
    ],
    "photoIndex": 7
  },
  {
    "model": "E62iUGS-2axD5axT",
    "slug": "mikrotik-e62iugs-2axd5axt",
    "name": "MikroTik hAP ax S Dual-Band WiFi 6 Router",
    "category": "wifi-routers",
    "overview": "Dual-band WiFi 6 RouterOS v7 router with five Gigabit Ethernet ports, a 2.5G-capable SFP cage and a triple-chain 5 GHz radio.",
    "specs": [
      {
        "label": "WiFi",
        "value": "Dual-band WiFi 6 (AX3000)"
      },
      {
        "label": "Ethernet",
        "value": "5 × Gigabit"
      },
      {
        "label": "Fibre",
        "value": "1 × SFP, 2.5G supported"
      },
      {
        "label": "RAM",
        "value": "512 MB"
      },
      {
        "label": "Power",
        "value": "12–28 V DC; 18–28 V passive PoE-in"
      },
      {
        "label": "PoE-out",
        "value": "Passive, Ether5"
      }
    ],
    "warning": "This is hAP ax S, not hAP ax3 or an LTE/5G SIM router. Ether5 outputs passive PoE; check the powered device accepts the voltage. Radio ratings are not internet speed guarantees.",
    "inBox": [
      "hAP ax S router",
      "24 V 1.5 A power adapter"
    ],
    "photoIndex": 8
  },
  {
    "model": "RB952Ui-5ac2nD-TC",
    "slug": "mikrotik-rb952ui-5ac2nd-tc",
    "name": "MikroTik hAP ac lite TC Dual-Band WiFi Router",
    "category": "wifi-routers",
    "overview": "Tower-case hAP ac lite router with dual-band WiFi, five Fast Ethernet ports, USB and passive PoE-out on Ether5.",
    "specs": [
      {
        "label": "WiFi",
        "value": "2.4 GHz 802.11n / 5 GHz 802.11ac"
      },
      {
        "label": "Ethernet",
        "value": "5 × 10/100 Mbps"
      },
      {
        "label": "USB",
        "value": "Type A"
      },
      {
        "label": "Power",
        "value": "10–28 V passive PoE / DC"
      },
      {
        "label": "PoE-out",
        "value": "Passive, Ether5"
      }
    ],
    "warning": "The TC enclosure is distinct from the standard hAP ac lite. Ethernet is 100 Mbps, not Gigabit; verify passive PoE compatibility before powering another device.",
    "inBox": [
      "hAP ac lite TC router",
      "24 V power adapter",
      "Wall mount set"
    ],
    "photoIndex": 9
  },
  {
    "model": "RB962UiGS-5HacT2HnT",
    "slug": "mikrotik-rb962uigs-5hact2hnt",
    "name": "MikroTik hAP ac Triple-Chain Dual-Band WiFi Router",
    "category": "wifi-routers",
    "overview": "Triple-chain dual-band hAP ac router with five Gigabit Ethernet ports, an SFP cage, USB and passive PoE-out.",
    "specs": [
      {
        "label": "WiFi",
        "value": "2.4 GHz 802.11n / 5 GHz 802.11ac"
      },
      {
        "label": "Ethernet",
        "value": "5 × Gigabit"
      },
      {
        "label": "Fibre",
        "value": "1 × SFP"
      },
      {
        "label": "RAM",
        "value": "128 MB"
      },
      {
        "label": "Power",
        "value": "11–57 V passive PoE / DC"
      },
      {
        "label": "PoE-out",
        "value": "Passive, Ether5"
      }
    ],
    "warning": "This is the original hAP ac, not hAP ac2 or hAP ac3. SFP optics are separate; check passive PoE voltage and capacity for any powered device.",
    "inBox": [
      "hAP ac router",
      "24 V power adapter"
    ],
    "photoIndex": 10
  },
  {
    "model": "CRS317-1G-16S+RM",
    "slug": "mikrotik-crs317-1g-16s-rm",
    "name": "MikroTik CRS317-1G-16S+RM 16-Port 10G SFP+ Managed Switch",
    "category": "managed-switches",
    "overview": "Rack-mount aggregation switch with sixteen 10G SFP+ ports, one Gigabit Ethernet management port and dual AC supplies.",
    "specs": [
      {
        "label": "Fibre",
        "value": "16 × 10G SFP+"
      },
      {
        "label": "Ethernet",
        "value": "1 × Gigabit"
      },
      {
        "label": "Operating system",
        "value": "RouterOS / SwOS"
      },
      {
        "label": "Power",
        "value": "Dual 100–240 V AC inputs"
      },
      {
        "label": "Cooling",
        "value": "2 fans"
      }
    ],
    "warning": "Optics and DACs are separate. Hardware-offloaded switching and CPU routing have different limits; verify VLAN configuration and airflow.",
    "inBox": [
      "CRS317 switch",
      "Rack ears",
      "2 × IEC power cords",
      "Screw kit"
    ],
    "photoIndex": 11
  },
  {
    "model": "CRS326-4C+20G+2Q+RM",
    "slug": "mikrotik-crs326-4c-20g-2q-rm",
    "name": "MikroTik CRS326-4C+20G+2Q+RM 2.5G Managed Switch with 40G Uplinks",
    "category": "managed-switches",
    "overview": "Multigigabit managed switch with twenty 2.5G Ethernet ports, four 2.5G copper/10G SFP+ combo ports and two 40G QSFP+ uplinks.",
    "specs": [
      {
        "label": "Ethernet",
        "value": "20 × 2.5G"
      },
      {
        "label": "Combo ports",
        "value": "4 × 2.5G RJ45 / 10G SFP+"
      },
      {
        "label": "Uplinks",
        "value": "2 × 40G QSFP+"
      },
      {
        "label": "Management",
        "value": "1 × 10/100 Mbps"
      },
      {
        "label": "Power",
        "value": "Dual 100–240 V AC inputs"
      }
    ],
    "warning": "Each combo port uses either copper or SFP+, not both simultaneously. Optics and DACs are separate; this model does not provide PoE-out.",
    "inBox": [
      "CRS326 switch",
      "2 × IEC power cords",
      "Rack ears",
      "Screw and feet kit"
    ],
    "photoIndex": 12
  }
];
const photos = [photo0.url, photo1.url, photo2.url, photo3.url, photo4.url, photo5.url, photo6.url, photo7.url, photo8.url, photo9.url, photo10.url, photo11.url, photo12.url];
export const mikrotikProducts: Product[] = additions.map(item => {
  const base = buildNetworkingProduct(["MikroTik", item.slug, item.name, item.model, item.category, 0, 1, item.overview]);
  const { stock: _stock, ...rest } = base;
  const image = photos[item.photoIndex];
  const before = [item.warning, "Confirm exact model, availability, warranty and delivery charge before payment."];
  return {
    ...rest, ...(image ? { image } : {}), quoteOnly: true, countries: [],
    sku: `WS-MT-${item.model.toUpperCase()}`,
    warranty: "Warranty terms confirmed for this exact model before payment",
    delivery: "Lagos: 1–2 working days; outside Lagos: 3–5 working days after availability is confirmed. Delivery charge varies by location.",
    specs: [{ label: "Model", value: item.model }, ...item.specs],
    beforeYouBuy: before, inBox: item.inBox,
    ...(item.category === "network-accessories" ? { installation: "optional" as const, tags: ["mikrotik", "passive-poe", "injector"] } : {}),
    faqs: [
      { q: `How much is the ${item.name} in Nigeria?`, a: `A verified selling price has not been supplied for ${item.model}. Request the current price and availability from WiFi Store before payment; this listing is quotation-only.` },
      { q: `What does the ${item.model} do?`, a: item.overview },
      { q: `What should I check before buying the ${item.model}?`, a: item.warning },
      { q: `What comes with the ${item.model}?`, a: `${item.inBox.join("; ")}. Confirm the exact package contents before payment. Installation and any separately required equipment are quoted separately.` },
    ],
  };
});
