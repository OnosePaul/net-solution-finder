import type { Product } from "./catalog";
import { buildNetworkingProduct } from "./products-networking";
import { networkingImportRows } from "./networking-import-catalogue";
import { networkingImportImages } from "./networking-import-images";

const guidance: Record<string, { kind: string; purpose: string; checks: string[]; install: Product["installation"] }> = {
  "media-converters": { kind: "media converter", purpose: "Connect compatible copper and fibre network segments.", checks: ["Match fibre mode, wavelength, connector and supported Ethernet speed at both ends.", "Confirm whether optics and the power adapter are included; this is not an internet modem."], install: "recommended" },
  "kvm-switches": { kind: "KVM device", purpose: "Share compatible keyboard, display and mouse connections between computers.", checks: ["Check whether this exact model is a switch, extender or console and match its display and USB connectors.", "Confirm resolution, refresh rate, computer count and included cables; it does not add Ethernet ports."], install: "optional" },
  "powerline-adapters": { kind: "powerline adapter", purpose: "Extend a compatible network through suitable mains wiring.", checks: ["Needs a compatible adapter at each end; confirm whether this listing is one unit or a kit.", "Performance depends on wiring, circuits and interference. Use wall sockets, not surge strips; link rates are not guaranteed internet speeds."], install: "optional" },
  "ethernet-cables": { kind: "network cable", purpose: "Connect matching wired network ports using the listed cable variant.", checks: ["Confirm the exact length, connector, cable category, shielding and conductor material.", "Outdoor or buried use requires the appropriate jacket rating. Cable category alone does not guarantee network speed."], install: "optional" },
  "sfp-modules": { kind: "network transceiver", purpose: "Provide a compatible optical or copper uplink for network equipment.", checks: ["Match the host port format, vendor support, link speed, connector, fibre mode, wavelength and distance.", "A matching module may be needed at the other end; SFP, SFP+ and QSFP are not automatically interchangeable."], install: "recommended" },
  "network-accessories": { kind: "network accessory", purpose: "Connect, mount or support the matching network or AV equipment.", checks: ["This is the named accessory, not the complete appliance; send the host device model before ordering.", "Confirm connector, generation, power requirements and exact included parts."], install: "optional" },
  "network-tools": { kind: "network installation tool", purpose: "Support installation or testing of compatible network cabling.", checks: ["Confirm the cable type, connectors and functions supported by this exact tool.", "Basic continuity testing is not the same as certification; confirm calibration and accessory requirements."], install: "not needed" },
  "network-antennas": { kind: "network antenna", purpose: "Provide the listed antenna connection for a compatible radio.", checks: ["An antenna needs a matching radio: confirm frequency range, connector, polarity and mounting.", "It does not create internet service; gain is not a guaranteed coverage distance. Outdoor links need a site assessment."], install: "recommended" },
  "power-supplies": { kind: "equipment power supply", purpose: "Power the compatible device using its required electrical input.", checks: ["Match the exact device, output voltage, current, polarity and connector before connecting.", "This is a power supply, not a UPS; it provides no battery backup."], install: "recommended" },
  "fibre-gpon": { kind: "fibre network device", purpose: "Support a compatible fibre network deployment.", checks: ["Confirm network architecture, optical standards, licence and compatible endpoint requirements.", "This does not include internet service; deployment needs a qualified network engineer."], install: "required" },
};


// Manufacturer-verified facts; source retained internally, not shown as an outbound product link.
// TP-Link SM6110-SR V1/V1.20: https://www.tp-link.com/us/business-networking/omada-accessory-module-cable/sm6110-sr/v1.20/
// Reviewed 2026-11-22. Variant-specific dimensions are intentionally omitted.
const manufacturerVerified: Record<string, { name: string; overview: string; specs: Product["specs"]; beforeYouBuy: string[]; problemSolved?: string; whoFor?: string; useCase?: string; benefit?: string; bestFor?: string[]; notIdealFor?: string[] }> = {
  // Reference: https://www.tp-link.com/uk/home-networking/wifi-router/archer-c24/
  "tp-link-c24": {
    name: "TP-Link Archer C24 AC750 Dual-Band Wi-Fi Router",
    benefit: "Share a wired internet connection over basic dual-band Wi-Fi in a small home.",
    overview: "The TP-Link Archer C24 is an AC750 dual-band Wi-Fi 5 router with theoretical wireless link rates up to 433 Mbps on 5 GHz and 300 Mbps on 2.4 GHz. Its WAN and LAN interfaces are Fast Ethernet, so it is not suitable for internet plans requiring Gigabit wired throughput.",
    problemSolved: "Provide basic 2.4 GHz and 5 GHz wireless access from an existing Ethernet internet connection.",
    whoFor: "Small households with modest broadband speeds and a limited number of devices.",
    useCase: "Connect an existing modem or ONT to the WAN port and configure the Wi-Fi network.",
    bestFor: ["Basic dual-band home Wi-Fi", "Modest broadband plans"],
    notIdealFor: ["Internet connections above 100 Mbps", "Wi-Fi 6 or Gigabit Ethernet requirements"],
    specs: [{ label: "Model", value: "Archer C24" }, { label: "Wireless class", value: "AC750 (Wi-Fi 5)" }, { label: "Wireless link rates", value: "5 GHz up to 433 Mbps; 2.4 GHz up to 300 Mbps" }, { label: "WAN", value: "1 × 10/100 Mbps" }, { label: "LAN", value: "4 × 10/100 Mbps" }],
    beforeYouBuy: ["The wired ports are limited to 100 Mbps; wireless link rates do not indicate internet throughput.", "Requires an existing internet connection; this is not a cellular SIM router."],
  },
  // Reference: https://www.tp-link.com/uk/home-networking/dsl-modem-router/td-w9960/
  "tp-link-td-w9960": {
    name: "TP-Link TD-W9960 300 Mbps Wireless N VDSL/ADSL Modem Router",
    benefit: "Connect a compatible DSL telephone line and share the connection over 2.4 GHz Wi-Fi.",
    overview: "The TP-Link TD-W9960 combines a VDSL2/ADSL2+ modem with a 2.4 GHz 802.11n wireless router. Its theoretical wireless link rate is up to 300 Mbps. It is intended for compatible DSL broadband services, not fibre ONTs or mobile SIM internet.",
    problemSolved: "Replace separate DSL modem and Wi-Fi router equipment on supported telephone-line broadband.",
    whoFor: "Homes and small offices with compatible ADSL or VDSL service.",
    useCase: "Connect the provider's DSL line to the DSL port and configure the required service credentials.",
    bestFor: ["Compatible ADSL/VDSL connections", "Basic 2.4 GHz wireless coverage"],
    notIdealFor: ["5 GHz or Wi-Fi 6 requirements", "SIM-based 4G/5G connectivity"],
    specs: [{ label: "Model", value: "TD-W9960" }, { label: "Broadband interface", value: "VDSL2 / ADSL2+ DSL" }, { label: "Wi-Fi", value: "2.4 GHz 802.11b/g/n" }, { label: "Maximum Wi-Fi link rate", value: "300 Mbps" }],
    beforeYouBuy: ["Confirm your provider uses supported DSL technology and supplies the necessary configuration details.", "This is not a fibre-optic modem or a cellular router."],
  },
  // Reference: https://www.tp-link.com/uk/business-networking/desktop-access-point/tl-wa1201/
  "tp-link-tl-wa1201": {
    name: "TP-Link TL-WA1201 AC1200 Gigabit Wireless Access Point",
    benefit: "Add dual-band wireless coverage to an existing wired network.",
    overview: "The TP-Link TL-WA1201 is an AC1200 dual-band wireless access point with theoretical link rates up to 867 Mbps on 5 GHz and 300 Mbps on 2.4 GHz, plus a Gigabit Ethernet port. It supports multiple operating modes including access point and range extender. It does not include an internet subscription or cellular modem.",
    problemSolved: "Provide wireless access where a wired network is available but Wi-Fi coverage is insufficient.",
    whoFor: "Homes and small offices expanding an existing Ethernet network.",
    useCase: "Connect the Gigabit Ethernet port to a router or switch and configure access point mode.",
    bestFor: ["Adding dual-band Wi-Fi to Ethernet", "Flexible access point placement"],
    notIdealFor: ["Replacing a broadband modem", "Wi-Fi 6-only network requirements"],
    specs: [{ label: "Model", value: "TL-WA1201" }, { label: "Wi-Fi", value: "802.11ac/n/a/b/g (AC1200)" }, { label: "Wireless link rates", value: "5 GHz up to 867 Mbps; 2.4 GHz up to 300 Mbps" }, { label: "Ethernet", value: "1 × Gigabit RJ45" }],
    beforeYouBuy: ["An access point requires an existing network connection; confirm operating mode and power accessories for the supplied hardware version.", "The quoted wireless speeds are link rates, not guaranteed internet speeds."],
  },

  // Source: https://www.tp-link.com/uk/business-networking/ceiling-mount-ap/eap115/v4/
  "tp-link-eap115": {
    name: "TP-Link Omada EAP115 N300 2.4 GHz Ceiling Mount Access Point",
    benefit: "Add managed 2.4 GHz Wi-Fi coverage to a wired network with flexible wall or ceiling installation.",
    overview: "The TP-Link EAP115 is a 2.4 GHz Wireless N access point with a theoretical wireless link rate up to 300 Mbps and one 10/100 Mbps Ethernet port. It supports IEEE 802.3af PoE or an external 9 V DC supply, plus Omada management for compatible deployments. It does not support 5 GHz or Gigabit Ethernet.",
    problemSolved: "Provide managed wireless access in rooms served by an existing Ethernet network.",
    whoFor: "Small offices, hospitality venues and installers expanding basic 2.4 GHz coverage.",
    useCase: "Mount on a ceiling or wall, connect its Fast Ethernet port to the existing network and supply compatible 802.3af PoE.",
    bestFor: ["Managed 2.4 GHz Wi-Fi coverage", "Basic ceiling-mounted wireless access"],
    notIdealFor: ["5 GHz or Wi-Fi 6 deployments", "Gigabit Ethernet uplinks or high-throughput applications"],
    specs: [{ label: "Model", value: "EAP115" }, { label: "Wi-Fi standard", value: "802.11b/g/n (2.4 GHz only)" }, { label: "Maximum Wi-Fi link rate", value: "300 Mbps" }, { label: "Ethernet", value: "1 × 10/100 Mbps RJ45" }, { label: "Power", value: "IEEE 802.3af PoE or 9 V / 0.6 A DC" }, { label: "Mounting", value: "Ceiling / wall" }],
    beforeYouBuy: ["This is a single-band 2.4 GHz access point, not a dual-band or Wi-Fi 6 model.", "Confirm hardware revision, PoE supply and controller compatibility before installation."],
  },
  // Source: https://static.tp-link.com/upload/product-overview/2026/202605/20260526/TL-SG1210MP%28UN%29%202.0_Datasheet.pdf
  "tp-link-tl-sg1210mp": {
    name: "TP-Link TL-SG1210MP 10-Port Gigabit Unmanaged Switch with 8 PoE+ Ports",
    benefit: "Connect and power up to eight compatible PoE devices using one unmanaged Gigabit switch.",
    overview: "The TP-Link TL-SG1210MP is an unmanaged Gigabit switch with eight IEEE 802.3af/at PoE+ ports and two additional Gigabit uplink ports. Its shared PoE budget is 123 W on the documented hardware version. It is plug-and-play rather than a managed VLAN switch.",
    problemSolved: "Supply network connectivity and electrical power to compatible cameras, access points and IP phones over Ethernet.",
    whoFor: "Installers and small businesses deploying several PoE devices without managed-switch configuration.",
    useCase: "Connect up to eight compliant PoE devices, keep their combined draw within the switch's shared power budget and use uplink ports for the existing LAN.",
    bestFor: ["Small PoE camera and access-point installations", "Plug-and-play Gigabit switching"],
    notIdealFor: ["Managed VLAN configuration", "PoE loads exceeding the shared 123 W budget"],
    specs: [{ label: "Model", value: "TL-SG1210MP" }, { label: "Type", value: "Unmanaged Gigabit PoE+ switch" }, { label: "Ethernet", value: "10 × Gigabit RJ45" }, { label: "PoE ports", value: "8 × IEEE 802.3af/at" }, { label: "Total PoE budget", value: "123 W (documented V2 hardware)" }],
    beforeYouBuy: ["Confirm the supplied hardware revision and its PoE budget.", "Calculate total power demand across all PoE devices; this switch is unmanaged."],
  },
  // Source: https://mikrotik.com/product/crs309_1g_8s_in
  "mikrotik-crs309-1g-8s": {
    name: "MikroTik CRS309-1G-8S+IN 8-Port 10G SFP+ Managed Switch",
    benefit: "Aggregate up to eight compatible 10G SFP+ fibre or copper links in a compact managed switch.",
    overview: "The MikroTik CRS309-1G-8S+IN has eight 10G SFP+ cages and one Gigabit Ethernet management port that also accepts PoE input. It supports dual boot between RouterOS and SwOS, with passive cooling and a maximum device power consumption of 23 W. PoE is an input power option, not eight PoE output ports.",
    problemSolved: "Provide multiple high-speed SFP+ network uplinks for compatible switches, servers and other equipment.",
    whoFor: "Network engineers building managed 10G aggregation or distribution links.",
    useCase: "Install compatible SFP+ transceivers or DAC cables, configure switching under RouterOS or SwOS and power using a supported DC or PoE input.",
    bestFor: ["Eight-port 10G SFP+ aggregation", "Managed fibre or DAC switching"],
    notIdealFor: ["Powering PoE cameras or access points", "Connecting eight RJ45 Ethernet devices without suitable SFP+ modules"],
    specs: [{ label: "Model", value: "CRS309-1G-8S+IN" }, { label: "SFP+ ports", value: "8 × 10G" }, { label: "Ethernet", value: "1 × Gigabit RJ45 (PoE input)" }, { label: "Operating systems", value: "RouterOS / SwOS dual boot" }, { label: "PoE", value: "802.3af/at input, not PoE output" }, { label: "Maximum power consumption", value: "23 W" }, { label: "Dimensions", value: "272 × 191 × 44 mm" }],
    beforeYouBuy: ["Confirm compatible SFP+ modules or DACs for the intended 10G links.", "This device has PoE input only; do not purchase it to supply power to PoE devices."],
  },

  // Sources: https://www.tp-link.com/uk/home-networking/range-extender/re500x/v1/
  "tp-link-re500x": {
    name: "TP-Link RE500X AX1500 Wi-Fi 6 Range Extender",
    benefit: "Extend an existing Wi-Fi network into rooms with weak coverage, or create a wireless access point from a wired connection.",
    overview: "The TP-Link RE500X is an AX1500 dual-band Wi-Fi 6 range extender with a Gigabit Ethernet port. It supports range-extender and access-point modes, and can form a OneMesh network with a compatible TP-Link router. Wireless link rates are up to 1200 Mbps on 5 GHz and 300 Mbps on 2.4 GHz; these are not internet speed guarantees.",
    problemSolved: "Improve usable Wi-Fi coverage where an existing router's signal is weak.",
    whoFor: "Homes and small offices extending a compatible existing Wi-Fi network.",
    useCase: "Place within reliable range of the main router, or connect Ethernet and select access-point mode for wired backhaul.",
    bestFor: ["Extending Wi-Fi 6 coverage", "Adding Wi-Fi through a wired Gigabit connection"],
    notIdealFor: ["Locations with no usable source Wi-Fi signal in extender mode", "Replacing a modem or internet subscription"],
    specs: [{ label: "Model", value: "RE500X" }, { label: "Wi-Fi", value: "Wi-Fi 6 (802.11ax), AX1500" }, { label: "Bands and link rates", value: "2.4 GHz up to 300 Mbps; 5 GHz up to 1200 Mbps" }, { label: "Ethernet", value: "1 × Gigabit port" }, { label: "Modes", value: "Range extender / access point" }, { label: "Antennas", value: "2 internal" }, { label: "Maximum power consumption", value: "10 W" }],
    beforeYouBuy: ["A range extender needs a usable signal from the existing router at its installation point.", "OneMesh requires a compatible TP-Link OneMesh router; confirm the regional hardware version before ordering."],
  },
  // Source: https://www.tp-link.com/sg/business-networking/outdoor-radio/cpe605/
  "tp-link-cpe605": {
    name: "TP-Link Pharos CPE605 5 GHz 150 Mbps 23 dBi Outdoor CPE",
    benefit: "Build a directional outdoor wireless link between compatible network sites with a 23 dBi antenna.",
    overview: "The TP-Link CPE605 is a 5 GHz outdoor CPE with a built-in 23 dBi directional antenna, up to 150 Mbps wireless link rate and one 10/100 Mbps Ethernet port. Its IP65-rated enclosure and passive PoE input suit planned outdoor installations. Actual throughput and reach depend on alignment, interference, line of sight and local regulations.",
    problemSolved: "Carry a network connection wirelessly between suitable outdoor locations without laying a cable across the entire route.",
    whoFor: "Network installers designing line-of-sight point-to-point or compatible point-to-multipoint outdoor links.",
    useCase: "Mount and align the CPE toward a compatible remote radio, supply the specified passive PoE and configure the 5 GHz link.",
    bestFor: ["Directional 5 GHz outdoor links", "Line-of-sight building-to-building connectivity"],
    notIdealFor: ["Indoor omnidirectional Wi-Fi coverage", "Gigabit wired uplinks or obstructed radio paths"],
    specs: [{ label: "Model", value: "CPE605" }, { label: "Wireless standard", value: "IEEE 802.11a/n" }, { label: "Band", value: "5.15–5.85 GHz (regional restrictions apply)" }, { label: "Wireless link rate", value: "Up to 150 Mbps" }, { label: "Antenna", value: "23 dBi directional" }, { label: "Ethernet", value: "1 × 10/100 Mbps shielded RJ45" }, { label: "Power", value: "16–27 V DC passive PoE" }, { label: "Enclosure", value: "IP65" }],
    beforeYouBuy: ["Requires a compatible remote radio and clear, aligned outdoor path; one unit does not create a complete link.", "Check permitted frequencies, passive PoE compatibility, mounting hardware and lightning protection before installation."],
  },
  // Source: https://mikrotik.com/product/S-85DLC05D-180
  "mikrotik-s-85dlc05d": {
    name: "MikroTik S-85DLC05D 1.25G 850 nm Multimode SFP Transceiver",
    benefit: "Connect compatible 1G SFP network ports over multimode fibre at distances up to 550 metres.",
    overview: "The MikroTik S-85DLC05D is a 1.25 Gbps SFP optical transceiver for 850 nm multimode fibre with a duplex LC/UPC connector and digital diagnostic monitoring. It supports links up to 550 m with suitable fibre and compatible host equipment.",
    problemSolved: "Provide a fibre uplink between compatible network devices with 1G SFP cages.",
    whoFor: "Network engineers connecting compatible switches and routers over multimode fibre.",
    useCase: "Install in a compatible 1G SFP port and connect duplex LC multimode fibre to a matching optical transceiver.",
    bestFor: ["1G multimode fibre uplinks", "Short-to-medium building or campus fibre runs"],
    notIdealFor: ["Single-mode fibre or 10G-only optics", "Hosts without a compatible SFP cage"],
    specs: [{ label: "Model", value: "S-85DLC05D" }, { label: "Form factor", value: "SFP" }, { label: "Data rate", value: "1.25 Gbps" }, { label: "Fibre", value: "Multimode" }, { label: "Wavelength", value: "850 nm" }, { label: "Connector", value: "Duplex LC/UPC" }, { label: "Maximum distance", value: "550 m" }, { label: "Diagnostics", value: "DDM" }],
    beforeYouBuy: ["Match both ends of the fibre link for wavelength, multimode fibre, connector and optical budget.", "Confirm the host accepts this 1G SFP module; it is not the newer 2.5G HS-85DLC05D."],
  },

  // Manufacturer sources: https://www.planet.com.tw/en/support/catalogue-download/2024-guide-fiber-optic-network-solutions
  "planet-ft-802s15": {
    bestFor: ["100 Mbps copper-to-fibre links", "Single-mode fibre runs up to 15 km"],
    notIdealFor: ["Gigabit Ethernet or multimode fibre links"],
    benefit: "Extend a 100 Mbps copper Ethernet connection over single-mode fibre for links up to 15 km with compatible equipment.",
    problemSolved: "Bridge a 10/100 Mbps RJ45 Ethernet connection to a 100BASE-FX single-mode fibre link.",
    whoFor: "Network installers connecting compatible Fast Ethernet equipment across buildings or longer fibre runs.",
    useCase: "Convert 10/100BASE-TX copper Ethernet to a 1310 nm, SC-connected 100BASE-FX single-mode fibre link.",
    name: "PLANET FT-802S15 10/100BASE-TX to 100BASE-FX Single-Mode Media Converter",
    overview: "The PLANET FT-802S15 converts a 10/100 Mbps copper Ethernet connection to a 100BASE-FX single-mode fibre connection. Its 1310 nm SC optical interface supports links up to 15 km with suitable fibre and equipment.",
    specs: [
      { label: "Brand", value: "PLANET" }, { label: "Model", value: "FT-802S15" },
      { label: "Type", value: "Ethernet-to-fibre media converter" },
      { label: "Copper port", value: "1 × 10/100BASE-TX RJ45" },
      { label: "Optical interface", value: "100BASE-FX single-mode SC" },
      { label: "Wavelength", value: "1310 nm" },
      { label: "Maximum fibre distance", value: "15 km" },
      { label: "Dimensions", value: "94 × 70 × 26 mm" },
    ],
    beforeYouBuy: ["Confirm that the far-end fibre device supports 100BASE-FX single-mode optics at 1310 nm.", "Match fibre connectors and link budget before installation."],
  },
  // Manufacturer sources: https://www.zyxel.com/global/en/products/switch/gs1900-series
  "zyxel-gs1900-10hp": {
    bestFor: ["PoE+ access points, cameras and phones", "Managed Gigabit networks within a 77 W PoE budget"],
    notIdealFor: ["PoE installations exceeding the 77 W shared budget"],
    benefit: "Connect and power compatible PoE+ devices through eight Gigabit ports, with two SFP uplinks and a shared 77 W PoE budget.",
    problemSolved: "Power compatible network devices and manage their Gigabit connections from one smart switch.",
    whoFor: "Small-business network administrators deploying PoE access points, cameras or IP phones.",
    useCase: "Connect up to eight compatible PoE+ devices, keeping combined draw within 77 W, and use supported Gigabit SFP modules for uplinks.",
    name: "Zyxel GS1900-10HP 8-Port Gigabit Smart Managed PoE+ Switch with 2 SFP Uplinks",
    overview: "The Zyxel GS1900-10HP provides eight Gigabit Ethernet PoE+ ports and two Gigabit SFP uplinks. Its 77 W total PoE budget is designed for compatible access points, IP cameras and VoIP phones. Smart management supports network segmentation and traffic prioritisation.",
    specs: [
      { label: "Brand", value: "Zyxel" }, { label: "Model", value: "GS1900-10HP" },
      { label: "Type", value: "Smart managed PoE+ switch" },
      { label: "Copper ports", value: "8 × Gigabit Ethernet" },
      { label: "Fibre uplinks", value: "2 × 100/1000 Mbps SFP" },
      { label: "PoE standard", value: "IEEE 802.3at PoE+" },
      { label: "PoE budget", value: "77 W total" },
      { label: "Switching capacity", value: "20 Gbps" },
      { label: "Forwarding rate", value: "14.88 Mpps" },
    ],
    beforeYouBuy: ["Add the power requirements of all connected PoE devices; the combined demand must fit the 77 W budget.", "Confirm SFP module compatibility and required uplink speeds before ordering."],
  },
  // Manufacturer source: https://www.tp-link.com/uk/home-networking/3g-4g-router/archer-mr500/
  "tp-link-archer-mr500": {
    bestFor: ["Homes and offices with compatible 4G LTE coverage", "Sharing a mobile-data SIM over Wi-Fi and Ethernet"],
    notIdealFor: ["Locations without supported LTE bands or adequate mobile coverage"],
    benefit: "Share a compatible 4G+ Cat6 SIM data connection over dual-band Wi-Fi and Gigabit Ethernet.",
    problemSolved: "Provide internet access over a compatible 4G mobile network where fixed broadband is unavailable or unsuitable.",
    whoFor: "Homes and small offices using a compatible mobile-data SIM for internet access.",
    useCase: "Insert a supported nano SIM and distribute 4G+ connectivity to local Wi-Fi and wired devices; actual speeds depend on network conditions.",
    name: "TP-Link Archer MR500 4G+ Cat6 AC1200 Dual-Band Gigabit Router",
    overview: "The TP-Link Archer MR500 shares a compatible 4G+ Cat6 mobile-data connection over dual-band Wi-Fi and Gigabit Ethernet. It supports up to 300 Mbps LTE download and 50 Mbps upload under suitable network conditions, with one Gigabit LAN/WAN port and three Gigabit LAN ports.",
    specs: [
      { label: "Brand", value: "TP-Link" }, { label: "Model", value: "Archer MR500" },
      { label: "Type", value: "4G+ Cat6 Wi-Fi router" },
      { label: "LTE category", value: "Cat6, up to 300 Mbps down / 50 Mbps up" },
      { label: "Wi-Fi bands", value: "2.4 GHz and 5 GHz" },
      { label: "Wi-Fi link rates", value: "300 Mbps at 2.4 GHz; 867 Mbps at 5 GHz" },
      { label: "Ethernet ports", value: "1 × Gigabit LAN/WAN; 3 × Gigabit LAN" },
      { label: "SIM slot", value: "Nano SIM" },
      { label: "LTE antennas", value: "2 detachable external antennas" },
      { label: "Dimensions", value: "202 × 141 × 33.6 mm" },
    ],
    beforeYouBuy: ["Check the router variant's supported LTE bands against your mobile operator before purchase.", "LTE and Wi-Fi link rates are theoretical; actual internet speeds depend on coverage, congestion and signal conditions."],
  },
  "tp-link-sm6110-sr": {
    bestFor: ["Compatible 10G/25G short-range fibre uplinks", "Multimode LC network connections"],
    notIdealFor: ["Single-mode fibre or incompatible SFP host ports"],
    name: "TP-Link Omada SM6110-SR 10G/25G SFP28 Multimode Optical Transceiver",
    overview: "The TP-Link Omada SM6110-SR is a short-range 850 nm multimode optical transceiver for compatible 10G and 25G network ports. It uses a duplex LC/UPC connection, supports digital diagnostic monitoring and is hot-swappable. Supported reach depends on the fibre grade and link speed.",
    specs: [
      { label: "Brand", value: "TP-Link" },
      { label: "Model", value: "SM6110-SR" },
      { label: "Type", value: "Optical transceiver" },
      { label: "Form factor", value: "SFP28 (10G/25G)" },
      { label: "Data rates", value: "10.31 Gbps / 25.78 Gbps" },
      { label: "Wavelength", value: "850 nm" },
      { label: "Fibre type", value: "Multimode (50/125 µm or 62.5/125 µm)" },
      { label: "Connector", value: "Duplex LC/UPC" },
      { label: "Maximum link distance", value: "70 m on OM3 or 100 m on OM4 at 25.78 Gbps; 300 m on OM3 at 10.31 Gbps" },
      { label: "Digital diagnostics", value: "DDM supported" },
      { label: "Hot-swappable", value: "Yes" },
      { label: "Power supply", value: "3.3 V" },
    ],
    beforeYouBuy: [
      "Confirm the switch port supports the required 10G or 25G SFP+/SFP28 connection.",
      "Use compatible multimode fibre and a matching optical module at the other end; supported reach varies by OM grade and data rate.",
      "Confirm the supplied hardware revision and host-switch compatibility before payment.",
    ],
  },
};

export const networkingImportProducts: Product[] = networkingImportRows.map((row): Product => {
  const p = buildNetworkingProduct(row);
  const verified = manufacturerVerified[p.slug];
  const g = guidance[p.category];
  const checks = g?.checks ?? p.beforeYouBuy;
  const kind = g?.kind ?? p.specs.find(s => s.label === "Type")?.value ?? "network product";
  const purpose = g?.purpose ?? p.benefit;
  const switches = ["network-switches", "managed-switches", "poe-switches"].includes(p.category);
  const injector = /injector|adapter|splitter|^POE-/i.test(p.name) && p.category === "poe-switches";
  const extra = switches ? [injector
    ? "This is a PoE accessory, not a multi-port switch. Match active/passive PoE, voltage, connector and device power demand."
    : "Confirm port count and speed, managed/unmanaged operation, uplinks and the total PoE budget where applicable."] : [];
  const { stock: _stock, ...base } = p;
  const name = p.name.replace(/,?\s*(?:\d+-Year Limited Hardware Warranty|Limited Lifetime Protection|Enhanced Limited Lifetime Warranty|90-Day.*Warranty).*$/i, "").trim();
  return {
    ...base, name: verified?.name ?? name,
    sku: `WS-NET-${p.slug.toUpperCase()}`,
    ...(networkingImportImages[p.slug] ? { image: networkingImportImages[p.slug] } : {}),
    countries: [],
    delivery: "Delivery location, cost and lead time are confirmed before payment",
    warranty: "Warranty period and coverage for the exact model must be confirmed before payment",
    benefit: verified?.benefit ?? (verified ? `${p.brand} ${p.model}: 10G/25G multimode optical uplink for compatible network equipment.` : `${p.brand} ${p.model}: ${purpose}`),
    overview: verified?.overview ?? (row[7]?.trim() || `${name}. ${purpose} Confirm the exact hardware revision, region, configuration and included parts before ordering.`),
    ...(g ? { problemSolved: verified?.problemSolved ?? (verified ? "Connect compatible 10G/25G network equipment over short-distance multimode fibre." : g.purpose), whoFor: verified?.whoFor ?? (verified ? "Network engineers and IT teams upgrading compatible switches or servers with 10G/25G short-range fibre links." : "Owners and installers of compatible equipment."), bestFor: verified?.bestFor ?? ["Compatible installations", "Model-matched upgrades"], notIdealFor: verified?.notIdealFor ?? ["Use without checking host-device compatibility"], installation: g.install, useCase: verified?.useCase ?? (verified ? "Use a matched pair of compatible 850 nm multimode transceivers to link SFP+/SFP28 network ports over duplex LC fibre within the supported distance for the selected speed and fibre grade." : `${p.brand} ${p.model} for compatible ${g.kind} installations.`) } : {}),
    ...(verified && !g ? { problemSolved: verified.problemSolved, whoFor: verified.whoFor, useCase: verified.useCase, bestFor: verified.bestFor, notIdealFor: verified.notIdealFor } : {}),
    beforeYouBuy: verified?.beforeYouBuy ?? [...checks, ...extra],
    specs: verified?.specs ?? p.specs.map((spec) => spec.label === "Type" ? { ...spec, value: kind } : spec),
    voltage: "", users: "", coverage: "", powerBackup: "",
    inBox: ["Exact contents and included accessories are confirmed for this model before payment"],
    tags: [...p.tags, ...(/Omada/i.test(name) ? ["omada", "business"] : [])],
    faqs: verified ? [
      { q: `What speeds does ${p.brand} ${p.model} support?`, a: "It supports 10.31 Gbps and 25.78 Gbps on compatible network ports." },
      { q: `What fibre works with ${p.brand} ${p.model}?`, a: "Use compatible multimode fibre with duplex LC/UPC connectors. Maximum reach depends on the fibre grade and link speed." },
      { q: `Will ${p.brand} ${p.model} work with my switch?`, a: "Check that the switch supports the required SFP+/SFP28 interface and module compatibility before ordering." },
    ] : [
      { q: `What is ${p.brand} ${p.model} used for?`, a: purpose },
      { q: `What should I check before buying ${p.brand} ${p.model}?`, a: [...checks, ...extra].join(" ") },
      { q: `What is included with ${p.brand} ${p.model}?`, a: "Confirm the exact hardware revision, quantity, power supply, licences and accessories with WiFi Store before payment. The listing is not proof that optional parts are included." },
      { q: `Will ${p.brand} ${p.model} work during a power cut?`, a: /cable|antenna|accessory|transceiver/.test(kind) ? "This item does not provide backup power. Any connected powered equipment must have its own suitable backup supply." : "Only when the device and all required network equipment have compatible backup power. Runtime depends on the actual load and backup system; no runtime is guaranteed." },
    ],
  };
});