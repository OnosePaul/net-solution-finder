import photo0 from "@/assets/ruijie/ruijie-rg-rap62-od.webp.asset.json";
import photo7 from "@/assets/ruijie/ruijie-rg-rap2266.webp.asset.json";
import photo12 from "@/assets/ruijie/ruijie-rg-ant20s-90.webp.asset.json";
import photo16 from "@/assets/ruijie/ruijie-rg-nis-pa120-54.webp.asset.json";
import photo47 from "@/assets/ruijie/ruijie-rg-nbs3100-8gt2sfp-p.webp.asset.json";
import photo1 from "@/assets/ruijie/ruijie-rg-ap680-l.webp.asset.json";
import photo2 from "@/assets/ruijie/ruijie-rg-rap2260-e.webp.asset.json";
import photo3 from "@/assets/ruijie/ruijie-rg-rap6260-g.webp.asset.json";
import photo4 from "@/assets/ruijie/ruijie-rg-est310-v2.webp.asset.json";
import photo5 from "@/assets/ruijie/ruijie-rg-ap840-l.webp.asset.json";
import photo6 from "@/assets/ruijie/ruijie-rg-rap62-wall.webp.asset.json";
import photo8 from "@/assets/ruijie/ruijie-mini-gbic-gt.webp.asset.json";
import photo9 from "@/assets/ruijie/ruijie-xg-sfp-sr-mm850.webp.asset.json";
import photo10 from "@/assets/ruijie/ruijie-mini-gbic-sx-mm850.webp.asset.json";
import photo11 from "@/assets/ruijie/ruijie-rg-ant16s-120.webp.asset.json";
import photo13 from "@/assets/ruijie/ruijie-rg-poe-at30.webp.asset.json";
import photo14 from "@/assets/ruijie/ruijie-rg-poe-af15.webp.asset.json";
import photo15 from "@/assets/ruijie/ruijie-rg-poe-50-60w-mg.webp.asset.json";
import photo18 from "@/assets/ruijie/ruijie-rg-ew3000gx.webp.asset.json";
import photo19 from "@/assets/ruijie/ruijie-rg-ew1200.webp.asset.json";
import photo20 from "@/assets/ruijie/ruijie-rg-m18.webp.asset.json";
import photo21 from "@/assets/ruijie/ruijie-rg-m32.webp.asset.json";
import photo22 from "@/assets/ruijie/ruijie-rg-eg105g-p-v3.webp.asset.json";
import photo23 from "@/assets/ruijie/ruijie-rg-eg406xs.webp.asset.json";
import photo24 from "@/assets/ruijie/ruijie-rg-eg710xs.webp.asset.json";
import photo25 from "@/assets/ruijie/ruijie-rg-ew300t.webp.asset.json";
import photo26 from "@/assets/ruijie/ruijie-rg-eg105gw-t.webp.asset.json";
import photo27 from "@/assets/ruijie/ruijie-rg-eg310gh-p-e.webp.asset.json";
import photo28 from "@/assets/ruijie/ruijie-rg-nis2100-8gt2sfp-hp.webp.asset.json";
import photo29 from "@/assets/ruijie/ruijie-rg-es05g-l.webp.asset.json";
import photo30 from "@/assets/ruijie/ruijie-rg-es08g-l.webp.asset.json";
import photo31 from "@/assets/ruijie/ruijie-rg-es116g-l.webp.asset.json";
import photo32 from "@/assets/ruijie/ruijie-rg-es124g-l.webp.asset.json";
import photo33 from "@/assets/ruijie/ruijie-rg-es205gc-v2.webp.asset.json";
import photo34 from "@/assets/ruijie/ruijie-rg-es207gs-p.webp.asset.json";
import photo35 from "@/assets/ruijie/ruijie-rg-es207gs-pi-od.webp.asset.json";
import photo36 from "@/assets/ruijie/ruijie-rg-es208gc-v2.webp.asset.json";
import photo37 from "@/assets/ruijie/ruijie-rg-es211gs-lp.webp.asset.json";
import photo38 from "@/assets/ruijie/ruijie-rg-es211gs-p.webp.asset.json";
import photo39 from "@/assets/ruijie/ruijie-rg-es216gc2ms.webp.asset.json";
import photo40 from "@/assets/ruijie/ruijie-rg-es220gs-p-v2.webp.asset.json";
import photo41 from "@/assets/ruijie/ruijie-rg-es228gs-lp.webp.asset.json";
import photo42 from "@/assets/ruijie/ruijie-rg-es228gs-p-v2.webp.asset.json";
import photo43 from "@/assets/ruijie/ruijie-rg-nbs3200-24gt4xs-p-v2.webp.asset.json";
import photo44 from "@/assets/ruijie/ruijie-rg-nbs3200-48gt4xs-p-v2.webp.asset.json";
import photo45 from "@/assets/ruijie/ruijie-rg-s2915-24gt4ms-p-l.webp.asset.json";
import photo46 from "@/assets/ruijie/ruijie-rg-es220gs-p.webp.asset.json";
import photo48 from "@/assets/ruijie/ruijie-rg-nbs3200-24sfp-8gt4xs.webp.asset.json";
import photo49 from "@/assets/ruijie/ruijie-rg-nbs3300-8mg2xs-p.webp.asset.json";

export type RuijieRow = {
  model: string;
  slug: string;
  name: string;
  category: string;
  overview: string;
  specs: { label: string; value: string }[];
  inBox: string[];
  warning?: string;
  image?: string;
};

export const ruijieRows: RuijieRow[] = [
  {
    "model": "RG-RAP62-OD",
    "slug": "ruijie-rg-rap62-od",
    "name": "Ruijie RG-RAP62-OD AX3000 Wi-Fi 6 Indoor/Outdoor Versatile Access Point",
    "category": "outdoor-access-points",
    "overview": "Versatile Wi-Fi 6 access point for indoor and outdoor coverage.",
    "specs": [
      {
        "label": "WiFi standard",
        "value": "Wi-Fi 6"
      },
      {
        "label": "Wireless class",
        "value": "AX3000"
      },
      {
        "label": "Deployment",
        "value": "Indoor/outdoor"
      }
    ],
    "inBox": [],
    "image": photo0.url
  },
  {
    "model": "RG-AP680-L",
    "slug": "ruijie-rg-ap680-l",
    "name": "Ruijie RG-AP680-L Wi-Fi 6 Dual-Radio 2.976 Gbps Outdoor AP",
    "category": "outdoor-access-points",
    "overview": "Cloud-managed outdoor AP with omnidirectional coverage and industrial-grade IP68 enclosure.",
    "specs": [
      {
        "label": "Combined radio maximum",
        "value": "2.976 Gbps"
      },
      {
        "label": "Spatial streams",
        "value": "4"
      },
      {
        "label": "Optical port",
        "value": "1GE SFP"
      },
      {
        "label": "Ingress protection",
        "value": "IP68"
      },
      {
        "label": "Operating temperature",
        "value": "-40°C to +65°C"
      },
      {
        "label": "Power",
        "value": "DC/PoE"
      }
    ],
    "inBox": [],
    "image": photo1.url
  },
  {
    "model": "RG-RAP2260(E)",
    "slug": "ruijie-rg-rap2260-e",
    "name": "Ruijie RG-RAP2260(E) Reyee Wi-Fi 6 Ceiling Access Point",
    "category": "access-points",
    "overview": "Dual-band Wi-Fi 6 ceiling access point for business wireless coverage.",
    "specs": [
      {
        "label": "WiFi standard",
        "value": "Wi-Fi 6"
      },
      {
        "label": "Combined radio maximum",
        "value": "3202 Mbps"
      },
      {
        "label": "Ports",
        "value": "2.5GE port"
      },
      {
        "label": "Bands",
        "value": "Dual-band"
      }
    ],
    "inBox": [],
    "image": photo2.url
  },
  {
    "model": "RG-RAP6260(G)",
    "slug": "ruijie-rg-rap6260-g",
    "name": "Ruijie RG-RAP6260(G) Wi-Fi 6 AX1800 Outdoor Omnidirectional Access Point",
    "category": "outdoor-access-points",
    "overview": "Outdoor omnidirectional Wi-Fi 6 AP with copper and optical connectivity.",
    "specs": [
      {
        "label": "Combined radio maximum",
        "value": "1774 Mbps"
      },
      {
        "label": "Ports",
        "value": "1 x GE, 1 x SFP"
      },
      {
        "label": "Ingress protection",
        "value": "IP68"
      }
    ],
    "inBox": [],
    "image": photo3.url
  },
  {
    "model": "RG-EST310 V2",
    "slug": "ruijie-rg-est310-v2",
    "name": "Ruijie RG-EST310 V2 5GHz Dual-stream 802.11ac 1KM Wireless Bridge",
    "category": "outdoor-access-points",
    "overview": "Factory-paired wireless bridge for CCTV and building links; automatically rebridges after power restoration.",
    "specs": [
      {
        "label": "Frequency",
        "value": "5 GHz"
      },
      {
        "label": "WiFi standard",
        "value": "802.11ac"
      },
      {
        "label": "MIMO",
        "value": "2 x 2"
      },
      {
        "label": "Radio maximum",
        "value": "867 Mbps"
      },
      {
        "label": "Manufacturer link-distance rating",
        "value": "1 km"
      },
      {
        "label": "Ports",
        "value": "1 x FE"
      },
      {
        "label": "Ingress protection",
        "value": "IP54"
      },
      {
        "label": "Operating temperature",
        "value": "-30°C to +55°C"
      }
    ],
    "inBox": [],
    "warning": "The Ethernet interface is Fast Ethernet (100 Mbps); its 867 Mbps radio rating is not wired throughput. Confirm whether the factory-paired two-unit kit is supplied; no kit quantity is assumed.",
    "image": photo4.url
  },
  {
    "model": "RG-AP840-L",
    "slug": "ruijie-rg-ap840-l",
    "name": "Ruijie RG-AP840-L Wi-Fi 6 Dual-Radio 5.378 Gbps Indoor AP",
    "category": "access-points",
    "overview": "Cloud-managed Wi-Fi 6 indoor AP with 160 MHz channels and 6 spatial streams.",
    "specs": [
      {
        "label": "Combined radio maximum",
        "value": "5.378 Gbps"
      },
      {
        "label": "Uplink",
        "value": "5 Gbps SFP/RJ45 combo port"
      },
      {
        "label": "Spatial streams",
        "value": "6"
      },
      {
        "label": "Channel width",
        "value": "160 MHz"
      },
      {
        "label": "Power",
        "value": "PoE/DC"
      },
      {
        "label": "Mounting",
        "value": "Ceiling/wall"
      }
    ],
    "inBox": [],
    "warning": "The SFP/RJ45 uplink is a combo interface, not two independent simultaneous uplinks.",
    "image": photo5.url
  },
  {
    "model": "RG-RAP62-Wall",
    "slug": "ruijie-rg-rap62-wall",
    "name": "Ruijie RG-RAP62-Wall Wi-Fi 6 AX3000 Dual-Band Multi-Port Wall-Plate AP",
    "category": "access-points",
    "overview": "Multi-port wall-plate AP for hotels and offices, with PoE output.",
    "specs": [
      {
        "label": "WiFi standard",
        "value": "Wi-Fi 6"
      },
      {
        "label": "Combined radio maximum",
        "value": "2974 Mbps"
      },
      {
        "label": "Bands",
        "value": "Dual-band"
      },
      {
        "label": "PoE output",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo6.url
  },
  {
    "model": "RG-RAP2266",
    "slug": "ruijie-rg-rap2266",
    "name": "Ruijie RG-RAP2266 Reyee Wi-Fi 6 AX3000 Indoor Ceiling-Mount Access Point",
    "category": "access-points",
    "overview": "Round-design Wi-Fi 6 ceiling AP; for indoor WiFi deployments.",
    "specs": [
      {
        "label": "WiFi standard",
        "value": "Wi-Fi 6"
      },
      {
        "label": "Combined radio maximum",
        "value": "2976 Mbps"
      },
      {
        "label": "Ports",
        "value": "1 x GE"
      }
    ],
    "inBox": [],
    "warning": "RG-RAP2266 is a ceiling-mount indoor AP, not a wall-plate model; choose RG-RAP62-Wall if wall-plate mounting is required.",
    "image": photo7.url
  },
  {
    "model": "Mini-GBIC-GT",
    "slug": "ruijie-mini-gbic-gt",
    "name": "Ruijie Mini-GBIC-GT 1000BASE-T SFP Copper RJ45 100-m Transceiver Module",
    "category": "sfp-modules",
    "overview": "SFP copper transceiver for Gigabit Ethernet over Cat 5e/6/6a cable.",
    "specs": [
      {
        "label": "Interface",
        "value": "1000BASE-T"
      },
      {
        "label": "Form factor",
        "value": "SFP"
      },
      {
        "label": "Connector",
        "value": "RJ45"
      },
      {
        "label": "Maximum cable reach",
        "value": "100 m"
      }
    ],
    "inBox": [],
    "image": photo8.url
  },
  {
    "model": "XG-SFP-SR-MM850",
    "slug": "ruijie-xg-sfp-sr-mm850",
    "name": "Ruijie XG-SFP-SR-MM850 10GBASE-SR SFP+ 850-nm Duplex LC MMF Optical Transceiver",
    "category": "sfp-modules",
    "overview": "Hot-pluggable short-range 10 Gigabit multimode optical transceiver with digital optical monitoring.",
    "specs": [
      {
        "label": "Interface",
        "value": "10GBASE-SR"
      },
      {
        "label": "Form factor",
        "value": "SFP+"
      },
      {
        "label": "Wavelength",
        "value": "850 nm"
      },
      {
        "label": "Connector",
        "value": "Duplex LC"
      },
      {
        "label": "Fibre type",
        "value": "Multimode"
      },
      {
        "label": "OM3 reach",
        "value": "300 m"
      },
      {
        "label": "OM4 reach",
        "value": "400 m"
      },
      {
        "label": "Maximum power",
        "value": "1.5 W"
      }
    ],
    "inBox": [],
    "image": photo9.url
  },
  {
    "model": "MINI-GBIC-SX-MM850",
    "slug": "ruijie-mini-gbic-sx-mm850",
    "name": "Ruijie MINI-GBIC-SX-MM850 1000BASE-SX SFP 850-nm 550-m Duplex LC MMF Optical Transceiver",
    "category": "sfp-modules",
    "overview": "Hot-pluggable Gigabit multimode optical transceiver with digital diagnostics.",
    "specs": [
      {
        "label": "Interface",
        "value": "1000BASE-SX"
      },
      {
        "label": "Form factor",
        "value": "SFP"
      },
      {
        "label": "Wavelength",
        "value": "850 nm"
      },
      {
        "label": "Connector",
        "value": "Duplex LC"
      },
      {
        "label": "Fibre type",
        "value": "Multimode"
      },
      {
        "label": "Maximum cable reach",
        "value": "550 m"
      }
    ],
    "inBox": [],
    "image": photo10.url
  },
  {
    "model": "RG-ANT16S-120",
    "slug": "ruijie-rg-ant16s-120",
    "name": "Ruijie RG-ANT16S-120 120° Sector Antenna for RG-AirMetro Wireless Bridges",
    "category": "network-antennas",
    "overview": "120° sector antenna for compatible RG-AirMetro outdoor wireless radios.",
    "specs": [
      {
        "label": "Sector angle",
        "value": "120°"
      },
      {
        "label": "Manufacturer link-distance rating",
        "value": "5 km"
      },
      {
        "label": "Compatible family",
        "value": "RG-AirMetro"
      }
    ],
    "inBox": [],
    "image": photo11.url
  },
  {
    "model": "RG-ANT20S-90",
    "slug": "ruijie-rg-ant20s-90",
    "name": "Ruijie RG-ANT20S-90 90° Sector Antenna for RG-AirMetro Wireless Bridges",
    "category": "network-antennas",
    "overview": "90° sector antenna for compatible RG-AirMetro outdoor wireless radios.",
    "specs": [
      {
        "label": "Sector angle",
        "value": "90°"
      },
      {
        "label": "Manufacturer link-distance rating",
        "value": "10 km"
      },
      {
        "label": "Compatible family",
        "value": "RG-AirMetro"
      }
    ],
    "inBox": [],
    "image": photo12.url
  },
  {
    "model": "RG-POE-AT30",
    "slug": "ruijie-rg-poe-at30",
    "name": "Ruijie RG-POE-AT30 1-Port Passive PoE Injector (1000BASE-T, 52 V, 31.2 W)",
    "category": "network-accessories",
    "overview": "Passive PoE injector for supplying power and Ethernet data to access points.",
    "specs": [
      {
        "label": "PoE type",
        "value": "Passive PoE"
      },
      {
        "label": "Ethernet",
        "value": "1000BASE-T"
      },
      {
        "label": "Output voltage",
        "value": "52 V"
      },
      {
        "label": "Output power",
        "value": "31.2 W"
      }
    ],
    "inBox": [],
    "warning": "Manufacturer specifies passive PoE. Verify the exact voltage and device compatibility before connecting it.",
    "image": photo13.url
  },
  {
    "model": "RG-POE-AF15",
    "slug": "ruijie-rg-poe-af15",
    "name": "Ruijie RG-POE-AF15 1-Port Passive PoE Injector (1000BASE-T, 52 V, 15.6 W)",
    "category": "network-accessories",
    "overview": "Passive PoE injector for supplying power and Ethernet data to access points.",
    "specs": [
      {
        "label": "PoE type",
        "value": "Passive PoE"
      },
      {
        "label": "Ethernet",
        "value": "1000BASE-T"
      },
      {
        "label": "Output voltage",
        "value": "52 V"
      },
      {
        "label": "Output power",
        "value": "15.6 W"
      }
    ],
    "inBox": [],
    "warning": "Manufacturer specifies passive PoE. Verify the exact voltage and device compatibility before connecting it.",
    "image": photo14.url
  },
  {
    "model": "RG-POE-50-60W-MG",
    "slug": "ruijie-rg-poe-50-60w-mg",
    "name": "Ruijie RG-POE-50-60W-MG 1-Port Passive PoE Injector (2500BASE-T, 56 V, 60 W)",
    "category": "network-accessories",
    "overview": "Passive PoE injector for supplying power and Ethernet data to access points.",
    "specs": [
      {
        "label": "PoE type",
        "value": "Passive PoE"
      },
      {
        "label": "Ethernet",
        "value": "2500BASE-T"
      },
      {
        "label": "Output voltage",
        "value": "56 V"
      },
      {
        "label": "Output power",
        "value": "60 W"
      }
    ],
    "inBox": [],
    "warning": "Manufacturer specifies passive PoE. Verify the exact voltage and device compatibility before connecting it.",
    "image": photo15.url
  },
  {
    "model": "RG-NIS-PA120-54",
    "slug": "ruijie-rg-nis-pa120-54",
    "name": "Ruijie RG-NIS-PA120-54 120W AC/DC DIN-Rail Power Supply for Industrial Switch",
    "category": "power-supplies",
    "overview": "Replacement for RG-NIS-PA120-48; DIN-rail AC/DC power supply for industrial switches.",
    "specs": [
      {
        "label": "Power",
        "value": "120 W"
      },
      {
        "label": "Mounting",
        "value": "DIN rail"
      },
      {
        "label": "Application",
        "value": "Industrial switch"
      },
      {
        "label": "Conversion",
        "value": "AC/DC"
      }
    ],
    "inBox": [],
    "image": photo16.url
  },
  {
    "model": "RG-PA600I-P-F",
    "slug": "ruijie-rg-pa600i-p-f",
    "name": "Ruijie RG-PA600I-P-F Power Module",
    "category": "power-supplies",
    "overview": "Hot-swappable AC/HVDC-input power module providing 56 V DC and up to 600 W output. Supports redundant parallel current sharing when PoE consumption is below 370 W.",
    "specs": [
      {
        "label": "AC input",
        "value": "100–240 V AC, 50–60 Hz"
      },
      {
        "label": "HVDC input",
        "value": "240 V DC"
      },
      {
        "label": "Output voltage",
        "value": "56 V DC"
      },
      {
        "label": "Maximum output power",
        "value": "600 W"
      },
      {
        "label": "Maximum output current",
        "value": "10.72 A"
      },
      {
        "label": "PoE output power",
        "value": "<600 W"
      },
      {
        "label": "Hot-swappable",
        "value": "Yes"
      },
      {
        "label": "Protections",
        "value": "Undervoltage; Output overcurrent; Output overvoltage; Output short circuit"
      }
    ],
    "inBox": []
  },
  {
    "model": "RG-EW3000GX",
    "slug": "ruijie-rg-ew3000gx",
    "name": "Ruijie RG-EW3000GX 3000M Wi-Fi 6 Dual-WAN Gigabit Router",
    "category": "wifi-routers",
    "overview": "RG-EW3000GX 3000M Wi-Fi 6 Dual-WAN Gigabit Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Antenna",
        "value": "5 x external omnidirectional antennas"
      },
      {
        "label": "Antenna gain (2.4 GHz)",
        "value": "4.5 dBi"
      },
      {
        "label": "Antenna gain (5 GHz)",
        "value": "5.5 dBi"
      },
      {
        "label": "FEM",
        "value": "iPA"
      },
      {
        "label": "Max. Wi-Fi Speed",
        "value": "2.4 GHz, 573 Mbps; 5 GHz, 2402 Mbps"
      },
      {
        "label": "Wi-Fi standard",
        "value": "Wi-Fi 6 (IEEE 802.11ax)"
      },
      {
        "label": "Ruijie Cloud management",
        "value": "Yes"
      },
      {
        "label": "Reyee Mesh 3.0",
        "value": "Yes"
      },
      {
        "label": "IPv6",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo18.url
  },
  {
    "model": "RG-EW1200",
    "slug": "ruijie-rg-ew1200",
    "name": "Ruijie RG-EW1200 1200M Dual-band Wireless Router",
    "category": "wifi-routers",
    "overview": "RG-EW1200 1200M Dual-band Wireless Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Antenna",
        "value": "4 x external omnidirectional antennas"
      },
      {
        "label": "Antenna gain (2.4 GHz)",
        "value": "4.5 dBi"
      },
      {
        "label": "Antenna gain (5 GHz)",
        "value": "5.5 dBi"
      },
      {
        "label": "FEM",
        "value": "iPA"
      },
      {
        "label": "Max. Wi-Fi Speed",
        "value": "2.4 GHz, 300 Mbps; 5 GHz, 867 Mbps"
      },
      {
        "label": "Wi-Fi standard",
        "value": "Wi-Fi 5 (IEEE 802.11ac)"
      },
      {
        "label": "Ruijie Cloud management",
        "value": "Yes"
      },
      {
        "label": "Reyee Mesh 3.0",
        "value": "Yes"
      },
      {
        "label": "IPv6",
        "value": "Yes"
      }
    ],
    "inBox": [
      "Wireless Router × 1",
      "Power Adapter × 1",
      "Quick Start Guide × 1",
      "Cat5e UTP Cable × 1"
    ],
    "image": photo19.url
  },
  {
    "model": "RG-M18",
    "slug": "ruijie-rg-m18",
    "name": "Ruijie RG-M18 1800M Wi-Fi 6 Dual-band Gigabit Mesh Router",
    "category": "wifi-routers",
    "overview": "RG-M18 1800M Wi-Fi 6 Dual-band Gigabit Mesh Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Antenna",
        "value": "4 x internal omnidirectional antennas"
      },
      {
        "label": "Antenna gain (2.4 GHz)",
        "value": "3 dBi"
      },
      {
        "label": "Antenna gain (5 GHz)",
        "value": "4 dBi"
      },
      {
        "label": "FEM",
        "value": "EPA"
      },
      {
        "label": "Max. Wi-Fi Speed",
        "value": "2.4 GHz, 573 Mbps; 5 GHz, 1200 Mbps"
      },
      {
        "label": "Wi-Fi standard",
        "value": "Wi-Fi 6 (IEEE 802.11ax)"
      },
      {
        "label": "Ruijie Cloud management",
        "value": "Yes"
      },
      {
        "label": "Reyee Mesh 3.0",
        "value": "Yes"
      },
      {
        "label": "IPv6",
        "value": "Yes"
      }
    ],
    "inBox": [
      "Wireless Router × 1",
      "Power Adapter × 1",
      "Quick Start Guide × 1",
      "Cat5E UTP Cable × 1"
    ],
    "warning": "This listing is for one router, not an assumed multi-unit mesh kit. Additional compatible nodes are separate.",
    "image": photo20.url
  },
  {
    "model": "RG-M32",
    "slug": "ruijie-rg-m32",
    "name": "Ruijie RG-M32 3200M Wi-Fi 6 Dual-band Gigabit Mesh Router",
    "category": "wifi-routers",
    "overview": "RG-M32 3200M Wi-Fi 6 Dual-band Gigabit Mesh Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Antenna",
        "value": "4 x internal omnidirectional antennas"
      },
      {
        "label": "Antenna gain (2.4 GHz)",
        "value": "2.5 dBi"
      },
      {
        "label": "Antenna gain (5 GHz)",
        "value": "3 dBi"
      },
      {
        "label": "FEM",
        "value": "EPA"
      },
      {
        "label": "Max. Wi-Fi Speed",
        "value": "2.4 GHz, 800 Mbps; 5 GHz, 2402 Mbps"
      },
      {
        "label": "Wi-Fi standard",
        "value": "Wi-Fi 6 (IEEE 802.11ax)"
      },
      {
        "label": "Ruijie Cloud management",
        "value": "Yes"
      },
      {
        "label": "Reyee Mesh 3.0",
        "value": "Yes"
      },
      {
        "label": "IPv6",
        "value": "Yes"
      }
    ],
    "inBox": [
      "Wireless Router × 1",
      "Power Adapter × 1",
      "Quick Start Guide × 1",
      "Cat5E UTP Cable × 1"
    ],
    "warning": "This listing is for one router, not an assumed multi-unit mesh kit. Additional compatible nodes are separate.",
    "image": photo21.url
  },
  {
    "model": "RG-EG105G-P-V3",
    "slug": "ruijie-rg-eg105g-p-v3",
    "name": "Ruijie RG-EG105G-P-V3 Reyee Cloud Managed PoE Router",
    "category": "business-routers",
    "overview": "RG-EG105G-P-V3 Reyee Cloud Managed PoE Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "5"
      },
      {
        "label": "Number of fixed LAN ports",
        "value": "3"
      },
      {
        "label": "Number of fixed WAN ports",
        "value": "1"
      },
      {
        "label": "CPU",
        "value": "Dual-core processor, 880 MHz clock frequency per core"
      },
      {
        "label": "Flash memory",
        "value": "32 MB"
      },
      {
        "label": "RAM",
        "value": "128 MB"
      },
      {
        "label": "PoE budget",
        "value": "54 W"
      },
      {
        "label": "Product dimensions (W x D x H)",
        "value": "206.5 mm x 108.5 mm x 28 mm (8.13 in. x 4.27 in. x 1.1 in.)"
      },
      {
        "label": "Weight",
        "value": "0.406 kg (0.9 lbs)"
      },
      {
        "label": "Mounting options",
        "value": "Desk"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Throughput",
        "value": "1000 Mbps (Turbo Mode); 600 Mbps (Normal Mode)"
      }
    ],
    "inBox": [],
    "image": photo22.url
  },
  {
    "model": "RG-EG406XS",
    "slug": "ruijie-rg-eg406xs",
    "name": "Ruijie RG-EG406XS, 5-Port 2.5G Cloud Managed Router, 1 x 10G Port",
    "category": "business-routers",
    "overview": "RG-EG406XS, 5-Port 2.5G Cloud Managed Router, 1 x 10G Port. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Number of 10/100/1000/2500BASE-T ports",
        "value": "5"
      },
      {
        "label": "Number of 10GE SFP+ ports",
        "value": "1"
      },
      {
        "label": "Number of fixed LAN ports",
        "value": "1"
      },
      {
        "label": "Number of fixed WAN ports",
        "value": "1"
      },
      {
        "label": "CPU",
        "value": "Quad-core processor, 2.0 GHz clock frequency per core"
      },
      {
        "label": "Flash memory",
        "value": "256 MB"
      },
      {
        "label": "RAM",
        "value": "1 GB"
      },
      {
        "label": "Product dimensions (W x D x H)",
        "value": "202 mm x 108 mm x 28 mm (7.95 in. x 4.25 in. x 1.1 in.)"
      },
      {
        "label": "Weight",
        "value": "0.61 kg (1.34 lbs)"
      },
      {
        "label": "Mounting options",
        "value": "Desk/Rack; Note: The device occupies 1 U of the rack space."
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Throughput",
        "value": "3500 Mbps (Turbo Mode); 2500 Mbps (Normal Mode)"
      }
    ],
    "inBox": [],
    "image": photo23.url
  },
  {
    "model": "RG-EG710XS",
    "slug": "ruijie-rg-eg710xs",
    "name": "Ruijie RG-EG710XS 10-Port Cloud-Managed Business Router",
    "category": "business-routers",
    "overview": "RG-EG710XS 10-Port Cloud-Managed Business Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "4"
      },
      {
        "label": "Number of 10/100/1000/2500BASE-T ports",
        "value": "4"
      },
      {
        "label": "Number of 10GE SFP+ ports",
        "value": "2"
      },
      {
        "label": "Number of fixed LAN ports",
        "value": "1"
      },
      {
        "label": "Number of fixed WAN ports",
        "value": "1"
      },
      {
        "label": "CPU",
        "value": "Quad-core processor, 1.8 GHz clock frequency per core"
      },
      {
        "label": "Flash memory",
        "value": "256 MB"
      },
      {
        "label": "RAM",
        "value": "2 GB"
      },
      {
        "label": "Product dimensions (W x D x H)",
        "value": "440 mm x 210 mm x 43.6 mm (17.32 in. × 8.27 in. × 1.72 in.)"
      },
      {
        "label": "Weight",
        "value": "2.65 kg (5.84 lbs)"
      },
      {
        "label": "Mounting options",
        "value": "Rack; Note: The device occupies 1 U of the rack space."
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Throughput",
        "value": "4000 Mbps (Turbo Mode); 3000 Mbps (Normal Mode)"
      }
    ],
    "inBox": [],
    "image": photo24.url
  },
  {
    "model": "RG-EW300T",
    "slug": "ruijie-rg-ew300t",
    "name": "Ruijie RG-EW300T N300 Wireless 4G LTE Router",
    "category": "4g-routers",
    "overview": "RG-EW300T N300 Wireless 4G LTE Router. Shares a compatible LTE SIM connection over 2.4 GHz WiFi; a SIM and data plan are separate.",
    "specs": [
      {
        "label": "WiFi",
        "value": "WiFi 4, 2.4 GHz, up to 300 Mbps radio rate"
      },
      {
        "label": "Cellular",
        "value": "4G LTE; not 5G"
      },
      {
        "label": "LTE FDD bands",
        "value": "B1/B3/B5/B7/B8/B20/B28"
      },
      {
        "label": "LTE TDD bands",
        "value": "B38/B40/B41"
      },
      {
        "label": "WCDMA bands",
        "value": "B1/B5/B8"
      }
    ],
    "inBox": [],
    "image": photo25.url
  },
  {
    "model": "RG-EG105GW(T)",
    "slug": "ruijie-rg-eg105gw-t",
    "name": "Ruijie RG-EG105GW(T) Wi-Fi 5 1267Mbps Wireless All-in-One Business Router",
    "category": "business-routers",
    "overview": "RG-EG105GW(T) Wi-Fi 5 1267Mbps Wireless All-in-One Business Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "5"
      },
      {
        "label": "Number of fixed LAN ports",
        "value": "1"
      },
      {
        "label": "Number of fixed WAN ports",
        "value": "1"
      },
      {
        "label": "CPU",
        "value": "Dual-core processor, 880 MHz clock frequency"
      },
      {
        "label": "Flash memory",
        "value": "32 MB SPI NOR Flash"
      },
      {
        "label": "RAM",
        "value": "256 MB DDR3"
      },
      {
        "label": "Wi-Fi standard",
        "value": "Wi-Fi 5 (IEEE 802.11ac) standard, compatible with IEEE 802.11a/b/g/n standards"
      },
      {
        "label": "Maximum wireless data rate",
        "value": "1266 Mbps"
      },
      {
        "label": "Product dimensions (W x D x H)",
        "value": "120 mm x 28 mm x 120 mm (4.72 in. x 1.1 in. x 4.72 in.) (excluding the mounting bracket)"
      },
      {
        "label": "Weight",
        "value": "0.251 kg (0.55 lbs.) (without packaging materials)"
      },
      {
        "label": "Mounting options",
        "value": "Desk, wall"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Throughput",
        "value": "700 Mbps"
      }
    ],
    "inBox": [],
    "image": photo26.url
  },
  {
    "model": "RG-EG310GH-P-E",
    "slug": "ruijie-rg-eg310gh-p-e",
    "name": "Ruijie RG-EG310GH-P-E, Reyee10-Port High-Performance Cloud Managed PoE Office Router",
    "category": "business-routers",
    "overview": "RG-EG310GH-P-E, Reyee10-Port High-Performance Cloud Managed PoE Office Router. For sharing and managing an existing internet connection.",
    "specs": [
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "10"
      },
      {
        "label": "Number of fixed LAN ports",
        "value": "6"
      },
      {
        "label": "Number of fixed WAN ports",
        "value": "1"
      },
      {
        "label": "CPU",
        "value": "Dual-core processor, 1.35 GHz clock frequency per core"
      },
      {
        "label": "Flash memory",
        "value": "256 MB"
      },
      {
        "label": "RAM",
        "value": "512 MB"
      },
      {
        "label": "PoE budget",
        "value": "110 W"
      },
      {
        "label": "Product dimensions (W x D x H)",
        "value": "202 mm x 108 mm x 28 mm (7.95 in. x 4.25 in. x 1.1 in.)"
      },
      {
        "label": "Weight",
        "value": "1.50 kg (3.31 lbs)"
      },
      {
        "label": "Mounting options",
        "value": "Desk"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Throughput",
        "value": "1500 Mbps (Turbo Mode); 1500 Mbps (Normal Mode)"
      }
    ],
    "inBox": [],
    "image": photo27.url
  },
  {
    "model": "RG-NIS2100-8GT2SFP-HP",
    "slug": "ruijie-rg-nis2100-8gt2sfp-hp",
    "name": "Ruijie RG-NIS2100-8GT2SFP-HP, 10-Port Cloud Managed Industrial Switch, with 1 x PoE++ Port, 7 x PoE+ Ports, and 2 x SFP Uplink Ports",
    "category": "poe-switches",
    "overview": "RG-NIS2100-8GT2SFP-HP, 10-Port Cloud Managed Industrial Switch, with 1 x PoE++ Port, 7 x PoE+ Ports, and 2 x SFP Uplink Ports. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "8"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "8"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "8"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "8"
      },
      {
        "label": "Number of PoE/PoE+/PoE++ Out ports",
        "value": "1"
      },
      {
        "label": "PoE budget",
        "value": "Default: 228 W; MAX: 300 W; (web reserved adjustable interface)"
      },
      {
        "label": "Forwarding rate",
        "value": "14.8 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "20 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "-40℃ to +75℃ (–40°F to +167°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo28.url
  },
  {
    "model": "RG-ES05G-L",
    "slug": "ruijie-rg-es05g-l",
    "name": "Ruijie RG-ES05G-L, 5-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch",
    "category": "network-switches",
    "overview": "RG-ES05G-L, 5-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch. Expand wired connections without supplying PoE power.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "5"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "5"
      },
      {
        "label": "Forwarding rate",
        "value": "7.44 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "10 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 45°C (32°F to 113°F)"
      }
    ],
    "inBox": [],
    "image": photo29.url
  },
  {
    "model": "RG-ES08G-L",
    "slug": "ruijie-rg-es08g-l",
    "name": "Ruijie RG-ES08G-L, 8-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch",
    "category": "network-switches",
    "overview": "RG-ES08G-L, 8-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch. Expand wired connections without supplying PoE power.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "8"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "8"
      },
      {
        "label": "Forwarding rate",
        "value": "11.90 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "16 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 45°C (32°F to 113°F)"
      }
    ],
    "inBox": [],
    "image": photo30.url
  },
  {
    "model": "RG-ES116G-L",
    "slug": "ruijie-rg-es116g-l",
    "name": "Ruijie RG-ES116G-L, 16-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch",
    "category": "network-switches",
    "overview": "RG-ES116G-L, 16-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch. Expand wired connections without supplying PoE power.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "16"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "16"
      },
      {
        "label": "Forwarding rate",
        "value": "23.8 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "32 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 45°C (32°F to 113°F)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo31.url
  },
  {
    "model": "RG-ES124G-L",
    "slug": "ruijie-rg-es124g-l",
    "name": "Ruijie RG-ES124G-L, 24-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch",
    "category": "network-switches",
    "overview": "RG-ES124G-L, 24-Port 10/100/1000 Mbps Unmanaged Non-PoE Switch. Expand wired connections without supplying PoE power.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "24"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "24"
      },
      {
        "label": "Forwarding rate",
        "value": "35.7 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "48 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 45°C (32°F to 113°F)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo32.url
  },
  {
    "model": "RG-ES205GC-V2",
    "slug": "ruijie-rg-es205gc-v2",
    "name": "Ruijie RG-ES205GC-V2, 5-Port Gigabit Smart Cloud-Managed Non-PoE Switch",
    "category": "managed-switches",
    "overview": "RG-ES205GC-V2, 5-Port Gigabit Smart Cloud-Managed Non-PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "5"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "5"
      },
      {
        "label": "Forwarding rate",
        "value": "7.44 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "10 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to +40°C (32°F to 104°F)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo33.url
  },
  {
    "model": "RG-ES207GS-P",
    "slug": "ruijie-rg-es207gs-p",
    "name": "Ruijie RG-ES207GS-P, 6-Port Gigabit Smart Cloud-Managed PoE Switch with 1-Port SFP",
    "category": "poe-switches",
    "overview": "RG-ES207GS-P, 6-Port Gigabit Smart Cloud-Managed PoE Switch with 1-Port SFP. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "6"
      },
      {
        "label": "Total number of optical ports",
        "value": "1"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "1"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "6"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "4"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "4"
      },
      {
        "label": "PoE budget",
        "value": "54 W"
      },
      {
        "label": "Forwarding rate",
        "value": "10.42 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "14 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to +40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo34.url
  },
  {
    "model": "RG-ES207GS-PI-OD",
    "slug": "ruijie-rg-es207gs-pi-od",
    "name": "Ruijie RG-ES207GS-PI-OD, 7-Port Gigabit Outdoor Switch with PoE/DC Input",
    "category": "poe-switches",
    "overview": "RG-ES207GS-PI-OD, 7-Port Gigabit Outdoor Switch with PoE/DC Input. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "5"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "5"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "4"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "4"
      },
      {
        "label": "PoE budget",
        "value": "PoE input (PoE++) at 90 W: 60 W; PoE input (PoE++) at 60 W: 40 W; PoE input (PoE+) at 30 W: 19 W; PoE input (PoE) at 15.4 W: 6 W; DC input: 0 W"
      },
      {
        "label": "Number of PoE In ports",
        "value": "1"
      },
      {
        "label": "PoE In standard",
        "value": "● IEEE 802.3af (PoE); ● IEEE 802.3at (PoE+); ● IEEE 802.3bt (PoE++)"
      },
      {
        "label": "Forwarding rate",
        "value": "10.42 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "14 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "–30°C to +65°C (-22°F to 149°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "warning": "PoE output depends on the PoE input budget; the manufacturer specifies no PoE output on DC input.",
    "image": photo35.url
  },
  {
    "model": "RG-ES208GC-V2",
    "slug": "ruijie-rg-es208gc-v2",
    "name": "Ruijie RG-ES208GC-V2, 8-Port Gigabit Smart Cloud-Managed Non-PoE Switch",
    "category": "managed-switches",
    "overview": "RG-ES208GC-V2, 8-Port Gigabit Smart Cloud-Managed Non-PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "8"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "8"
      },
      {
        "label": "Forwarding rate",
        "value": "11.90 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "16 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo36.url
  },
  {
    "model": "RG-ES211GS-LP",
    "slug": "ruijie-rg-es211gs-lp",
    "name": "Ruijie RG-ES211GS-LP, 11-Port Gigabit Smart Cloud-Managed PoE Switch",
    "category": "poe-switches",
    "overview": "RG-ES211GS-LP, 11-Port Gigabit Smart Cloud-Managed PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "10"
      },
      {
        "label": "Total number of optical ports",
        "value": "1"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "1"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "10"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "8"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "8"
      },
      {
        "label": "PoE budget",
        "value": "70 W"
      },
      {
        "label": "Forwarding rate",
        "value": "16.37 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "22 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo37.url
  },
  {
    "model": "RG-ES211GS-P",
    "slug": "ruijie-rg-es211gs-p",
    "name": "Ruijie RG-ES211GS-P, 10-Port Gigabit Smart Cloud-Managed PoE Switch with 1-Port SFP",
    "category": "poe-switches",
    "overview": "RG-ES211GS-P, 10-Port Gigabit Smart Cloud-Managed PoE Switch with 1-Port SFP. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "10"
      },
      {
        "label": "Total number of optical ports",
        "value": "1"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "1"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "10"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "8"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "8"
      },
      {
        "label": "PoE budget",
        "value": "120 W"
      },
      {
        "label": "Forwarding rate",
        "value": "16.37 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "22 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo38.url
  },
  {
    "model": "RG-ES216GC2MS",
    "slug": "ruijie-rg-es216gc2ms",
    "name": "Ruijie RG-ES216GC2MS, 16-Port Gigabit Smart Cloud-Managed Non-PoE Switch",
    "category": "managed-switches",
    "overview": "RG-ES216GC2MS, 16-Port Gigabit Smart Cloud-Managed Non-PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "16"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 2.5GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "16"
      },
      {
        "label": "Forwarding rate",
        "value": "31.25 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "42 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo39.url
  },
  {
    "model": "RG-ES220GS-P-V2",
    "slug": "ruijie-rg-es220gs-p-v2",
    "name": "Ruijie RG-ES220GS-P-V2, 20-Port Gigabit Smart Cloud-Managed PoE Switch",
    "category": "poe-switches",
    "overview": "RG-ES220GS-P-V2, 20-Port Gigabit Smart Cloud-Managed PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "18"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "18"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "16"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "16"
      },
      {
        "label": "PoE budget",
        "value": "250 W"
      },
      {
        "label": "Forwarding rate",
        "value": "29.76 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "40 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo40.url
  },
  {
    "model": "RG-ES228GS-LP",
    "slug": "ruijie-rg-es228gs-lp",
    "name": "Ruijie RG-ES228GS-LP, 28-Port Gigabit Smart Cloud Managed PoE Switch",
    "category": "poe-switches",
    "overview": "RG-ES228GS-LP, 28-Port Gigabit Smart Cloud Managed PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "26"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "26"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "24"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "24"
      },
      {
        "label": "PoE budget",
        "value": "250W"
      },
      {
        "label": "Forwarding rate",
        "value": "41.664 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "56 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo41.url
  },
  {
    "model": "RG-ES228GS-P-V2",
    "slug": "ruijie-rg-es228gs-p-v2",
    "name": "Ruijie RG-ES228GS-P-V2, 26-Port Gigabit Smart Cloud-Managed PoE Switch with 2-Port SFP",
    "category": "poe-switches",
    "overview": "RG-ES228GS-P-V2, 26-Port Gigabit Smart Cloud-Managed PoE Switch with 2-Port SFP. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "26"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "26"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "24"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "24"
      },
      {
        "label": "PoE budget",
        "value": "370 W"
      },
      {
        "label": "Forwarding rate",
        "value": "41.66 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "56 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo42.url
  },
  {
    "model": "RG-NBS3200-24GT4XS-P-V2",
    "slug": "ruijie-rg-nbs3200-24gt4xs-p-v2",
    "name": "Ruijie RG-NBS3200-24GT4XS-P-V2, 24-Port Gigabit Layer 2+ Cloud Managed PoE Switch, 4 x 10G Uplinks",
    "category": "poe-switches",
    "overview": "RG-NBS3200-24GT4XS-P-V2, 24-Port Gigabit Layer 2+ Cloud Managed PoE Switch, 4 x 10G Uplinks. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2+"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "24"
      },
      {
        "label": "Total number of optical ports",
        "value": "4"
      },
      {
        "label": "Number of 10GE SFP+ ports",
        "value": "4"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "24"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "24"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "24"
      },
      {
        "label": "PoE budget",
        "value": "370 W"
      },
      {
        "label": "Forwarding rate",
        "value": "96 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "128 Gbps(bit/s)"
      },
      {
        "label": "MTBF",
        "value": "400,000 hours"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to +50°C (32°F to 122°F)"
      },
      {
        "label": "Altitude",
        "value": "Operating altitude: 0 m to +5,000 m (0 ft. to +16,404.20 ft.); Storage altitude: 0 m to +5,000 m (0 ft. to +16,404.20 ft.)"
      },
      {
        "label": "Surge protection",
        "value": "Service port: ±6 kV for common mode; Power connector: ±6 kV for both common mode and differential mode"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Jumbo frame length (MTU)",
        "value": "9216 bytes (interface configuration mode)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      },
      {
        "label": "Broadcast storm control",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo43.url
  },
  {
    "model": "RG-NBS3200-48GT4XS-P-V2",
    "slug": "ruijie-rg-nbs3200-48gt4xs-p-v2",
    "name": "Ruijie RG-NBS3200-48GT4XS-P-V2, 48-Port Gigabit Layer 2+ Cloud Managed PoE Switch, 4 x 10G Uplinks",
    "category": "poe-switches",
    "overview": "RG-NBS3200-48GT4XS-P-V2, 48-Port Gigabit Layer 2+ Cloud Managed PoE Switch, 4 x 10G Uplinks. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2+"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "48"
      },
      {
        "label": "Total number of optical ports",
        "value": "4"
      },
      {
        "label": "Number of 10GE SFP+ ports",
        "value": "4"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "48"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "48"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "48"
      },
      {
        "label": "PoE budget",
        "value": "370 W"
      },
      {
        "label": "Forwarding rate",
        "value": "132 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "176 Gbps(bit/s)"
      },
      {
        "label": "MTBF",
        "value": "400,000 hours"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to +50°C (32°F to 122°F)"
      },
      {
        "label": "Altitude",
        "value": "Operating altitude: 0 m to +5,000 m (0 ft. to +16,404.20 ft.); Storage altitude: 0 m to +5,000 m (0 ft. to +16,404.20 ft.)"
      },
      {
        "label": "Surge protection",
        "value": "Service port: ±6 kV for common mode; Power connector: ±6 kV for both common mode and differential mode"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Jumbo frame length (MTU)",
        "value": "9216 bytes (interface configuration mode)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      },
      {
        "label": "Broadcast storm control",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo44.url
  },
  {
    "model": "RG-S2915-24GT4MS-P-L",
    "slug": "ruijie-rg-s2915-24gt4ms-p-l",
    "name": "Ruijie RG-S2915-24GT4MS-P-L 24-Port 1GE RJ45 Layer 2+ Managed PoE+ Switch, 4-Port 2.5GE Uplink",
    "category": "poe-switches",
    "overview": "RG-S2915-24GT4MS-P-L 24-Port 1GE RJ45 Layer 2+ Managed PoE+ Switch, 4-Port 2.5GE Uplink. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Access ports",
        "value": "24 x 1GE RJ45 PoE+"
      },
      {
        "label": "Uplink ports",
        "value": "4 x 2.5GE SFP"
      },
      {
        "label": "PoE budget",
        "value": "370 W"
      }
    ],
    "inBox": [],
    "image": photo45.url
  },
  {
    "model": "RG-ES220GS-P",
    "slug": "ruijie-rg-es220gs-p",
    "name": "Ruijie RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch",
    "category": "poe-switches",
    "overview": "RG-ES220GS-P 20-Port Gigabit Smart Cloud Managed PoE Switch. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "18"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "18"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "16"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "16"
      },
      {
        "label": "PoE budget",
        "value": "250 W"
      },
      {
        "label": "Forwarding rate",
        "value": "29.7 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "40 Gbps(bit/s)"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to 40°C (32°F to 104°F)"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo46.url
  },
  {
    "model": "RG-NBS3100-8GT2SFP-P",
    "slug": "ruijie-rg-nbs3100-8gt2sfp-p",
    "name": "Ruijie RG-NBS3100-8GT2SFP-P 10-Port Gigabit Layer 2 Cloud Managed PoE Switch",
    "category": "poe-switches",
    "overview": "Layer 2 cloud-managed PoE switch with eight Gigabit PoE+ ports and two SFP uplinks.",
    "specs": [
      {
        "label": "Gigabit PoE+ ports",
        "value": "8"
      },
      {
        "label": "SFP ports",
        "value": "2"
      },
      {
        "label": "PoE budget",
        "value": "125 W"
      }
    ],
    "inBox": [],
    "image": photo47.url
  },
  {
    "model": "RG-NBS3200-24SFP/8GT4XS",
    "slug": "ruijie-rg-nbs3200-24sfp-8gt4xs",
    "name": "Ruijie RG-NBS3200-24SFP/8GT4XS, 24-Port Gigabit SFP with 8 combo RJ45 ports Layer 2+ Managed Switch, 4 * 10G",
    "category": "managed-switches",
    "overview": "RG-NBS3200-24SFP/8GT4XS, 24-Port Gigabit SFP with 8 combo RJ45 ports Layer 2+ Managed Switch, 4 * 10G. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2+"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "8 (including eight combo ports)"
      },
      {
        "label": "Total number of optical ports",
        "value": "28 (including eight combo ports)"
      },
      {
        "label": "Number of 1GE combo ports",
        "value": "8"
      },
      {
        "label": "Number of 1GE SFP ports",
        "value": "24 (including eight combo ports)"
      },
      {
        "label": "Number of 10GE SFP+ ports",
        "value": "4"
      },
      {
        "label": "Number of 10/100/1000BASE-T ports",
        "value": "8 (including eight combo ports)"
      },
      {
        "label": "Forwarding rate",
        "value": "95.23 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "128 Gbps(bit/s)"
      },
      {
        "label": "MTBF",
        "value": "400,000 hours"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to +50°C (32°F to 122°F)"
      },
      {
        "label": "Altitude",
        "value": "Operating altitude: –500 m to +5,000 m (–1,640.42 ft. to +16,404.20 ft.); Storage altitude: –500 m to +5,000 m (–1,640.42 ft. to +16,404.20 ft.)"
      },
      {
        "label": "Surge protection",
        "value": "Service port: ±6 kV for common mode; Power connector: ±6 kV for both common mode and differential mode"
      },
      {
        "label": "Jumbo frame length (MTU)",
        "value": "9216 bytes (interface configuration mode)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      },
      {
        "label": "Broadcast storm control",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "warning": "Eight RJ45 ports share combo interfaces with eight of the SFP ports; they are not eight extra independent connections.",
    "image": photo48.url
  },
  {
    "model": "RG-NBS3300-8MG2XS-P",
    "slug": "ruijie-rg-nbs3300-8mg2xs-p",
    "name": "Ruijie RG-NBS3300-8MG2XS-P, 8-Port Multi-Gigabit Layer 2 Managed Switch with 8 x PoE+ Ports, and 2 x SFP+ Uplink Ports",
    "category": "poe-switches",
    "overview": "RG-NBS3300-8MG2XS-P, 8-Port Multi-Gigabit Layer 2 Managed Switch with 8 x PoE+ Ports, and 2 x SFP+ Uplink Ports. For managed wired networking; match ports, uplinks and power requirements to the installation.",
    "specs": [
      {
        "label": "Product Category",
        "value": "Layer 2+"
      },
      {
        "label": "Total number of RJ45 ports",
        "value": "8"
      },
      {
        "label": "Total number of optical ports",
        "value": "2"
      },
      {
        "label": "Number of 10GE SFP+ ports",
        "value": "2"
      },
      {
        "label": "Number of 10/100/1000/2500BASE-T ports",
        "value": "8"
      },
      {
        "label": "Number of PoE Out ports",
        "value": "8"
      },
      {
        "label": "Number of PoE/PoE+ Out ports",
        "value": "8"
      },
      {
        "label": "PoE budget",
        "value": "240 W"
      },
      {
        "label": "Forwarding rate",
        "value": "59.52 Mpps"
      },
      {
        "label": "Switching capacity",
        "value": "80 Gbps(bit/s)"
      },
      {
        "label": "MTBF",
        "value": "400,000 hours"
      },
      {
        "label": "Operating temperature",
        "value": "0°C to +50°C (32°F to 122°F)"
      },
      {
        "label": "Altitude",
        "value": "Operating altitude: –500 m to +5,000 m (–1,640.42 ft. to +16,404.20 ft.); Storage altitude: –500 m to +5,000 m (–1,640.42 ft. to +16,404.20 ft.)"
      },
      {
        "label": "Surge protection",
        "value": "Service port: ±6 kV for common mode; Power connector: ±6 kV for both common mode and differential mode"
      },
      {
        "label": "PoE watchdog",
        "value": "Yes"
      },
      {
        "label": "Jumbo frame length (MTU)",
        "value": "9216 bytes (interface configuration mode)"
      },
      {
        "label": "Port isolation",
        "value": "Yes"
      },
      {
        "label": "Broadcast storm control",
        "value": "Yes"
      }
    ],
    "inBox": [],
    "image": photo49.url
  }
];
