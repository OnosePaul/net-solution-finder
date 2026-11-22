/** Lightweight editorial data: no catalogue or account SDK imports. */
export type EditorialContent = {
  title: string; description: string; h1: string; intro: string;
  sections: { heading: string; text: string }[];
  faqs: { q: string; a: string }[];
  links: { label: string; path: string }[];
};

export const targetedPages: Record<string, EditorialContent> = {
  '/': {
    title: 'WiFi Store Nigeria | Routers, Starlink, CCTV & Solar',
    description: 'Compare routers, MiFi, Starlink networking, CCTV and solar backup in Nigeria. Get advice on compatibility, installation and availability before ordering.',
    h1: 'WiFi Store Nigeria — Internet, CCTV & Solar',
    intro: 'WiFi Store, a brand of Palmer Technologies, helps Nigerian homes and businesses choose internet equipment, security cameras and backup power. Compare the exact model and its limits, then ask our team to confirm compatibility, availability and installation before payment.',
    sections: [], faqs: [], links: [],
  },
  '/mesh-wifi': {
    title: 'Mesh WiFi Systems in Nigeria | TP-Link, Tenda & More',
    description: 'Compare mesh WiFi systems in Nigeria by node count, Ethernet ports and backhaul. Choose a setup for your rooms, existing router and internet connection.',
    h1: 'Mesh WiFi Systems in Nigeria',
    intro: 'Mesh WiFi uses a main unit and additional nodes to distribute an existing internet connection. For a Nigerian flat, duplex or small office, choose from the room layout, cabling and busiest devices—not a promised whole-house coverage figure.',
    sections: [
      { heading: 'Mesh, extender or access point?', text: 'An extender can help one weak area when it receives a usable signal. Mesh coordinates compatible nodes as one system. Wired access points are worth comparing for offices with Ethernet cabling, VLANs or centrally managed wireless. A mesh kit does not supply mobile data or a Starlink subscription.' },
      { heading: 'Wireless backhaul versus Ethernet backhaul', text: 'Wireless nodes use radio capacity to communicate with each other, so walls and placement affect both the backhaul and your devices. Ethernet backhaul can avoid that wireless hop when the exact kit supports it. Dual-band and tri-band describe radios, not a guarantee of dedicated backhaul or internet speed.' },
      { heading: 'Size the kit from the building', text: 'Place an extra node where it still receives a good connection, not inside the dead zone. Compare a two-pack and three-pack against floors, concrete walls and available sockets. Check each model’s Ethernet port speed: a Fast Ethernet port can bottleneck a faster wired internet service.' },
      { heading: 'Using mesh with fibre, a SIM router or Starlink', text: 'Confirm the internet equipment has a suitable Ethernet output. Starlink hardware generations have different Ethernet and adapter requirements. Choose router or access-point mode deliberately to avoid unnecessary double NAT. Do not assume TP-Link Deco, Tenda Nova and another brand’s nodes form one mesh together.' },
      { heading: 'Power cuts and total cost', text: 'Every node and the upstream modem or terminal needs power. Budget for sockets, cabling, installation and compatible backup power separately. Ask for a layout assessment when several floors or thick walls make a wireless-only design uncertain.' },
    ],
    faqs: [
      { q: 'Will mesh make my internet subscription faster?', a: 'It can improve how a working connection reaches another room; it cannot increase your operator’s plan speed or fix a poor upstream connection. Test beside the main router before choosing more nodes.' },
      { q: 'Can I mix Deco and Nova nodes?', a: 'Do not assume cross-brand mesh compatibility. Check the manufacturer’s compatibility list for every node and firmware version, including whether mixed models lose particular features.' },
      { q: 'Does every mesh node have Gigabit Ethernet?', a: 'No. Compare the exact model’s port count and link speed. The wireless speed class is not the Ethernet specification.' },
      { q: 'Can mesh work with Starlink?', a: 'A compatible mesh system can use a suitable Ethernet handoff. Check your Starlink generation, required adapter, bypass settings and the mesh system’s operating modes before ordering.' },
    ],
    links: [{ label: 'Wired-internet WiFi routers', path: '/wifi-routers' }, { label: 'Office access points', path: '/access-points' }, { label: 'Starlink networking accessories', path: '/starlink-accessories' }, { label: 'Starlink WiFi extension advice', path: '/solutions/starlink-wifi-extension' }, { label: 'Ethernet cabling', path: '/ethernet-cables' }],
  },
  '/wifi-cameras': {
    title: 'WiFi Security Cameras in Nigeria | Shop & Compare',
    description: 'Compare WiFi security cameras in Nigeria. Check power, WiFi bands, indoor or outdoor use, recording storage and app requirements before buying.',
    h1: 'WiFi Security Cameras in Nigeria',
    intro: 'WiFi cameras send footage over a wireless network, but power and recording still need planning. Compare indoor, outdoor and battery models for your home or shop, checking the exact app, storage options and WiFi requirements before buying.',
    sections: [
      { heading: 'Indoor, outdoor and battery models', text: 'Indoor pan-and-tilt cameras suit rooms where their privacy and field of view are appropriate. Outdoor models need an explicit weather rating and protected power connections. Battery cameras may record events rather than continuous video; verify the recording mode and charging needs of the exact unit.' },
      { heading: 'Wireless data does not mean wireless power', text: 'Many WiFi cameras still need a mains adapter. A 4G camera uses a SIM connection instead, while a PoE camera may use Ethernet for both data and power. Neither a solar panel nor PoE support is implied by a WiFi label.' },
      { heading: 'Check the network at the mounting point', text: 'Confirm whether the camera uses 2.4 GHz WiFi, 5 GHz WiFi or both, and which security settings it accepts. Test reception at the mounting position, not just beside the router. Concrete walls, metal gates and interference can make a wired camera a better choice.' },
      { heading: 'Choose how footage will be saved', text: 'Check whether the unit records to a supported microSD card, a compatible recorder or a paid cloud service. Card capacity limits, continuous recording, cloud charges and ONVIF/NVR support vary by model. A surveillance hard drive is not a direct substitute for a camera’s microSD card.' },
      { heading: 'Remote viewing, power cuts and privacy', text: 'Remote viewing needs internet at the site and a supported app or recorder. Offline local recording depends on the exact model and storage setup. Back up the camera and any router, switch or recorder it depends on. Aim cameras responsibly, protect account access and comply with privacy and surveillance laws.' },
    ],
    faqs: [
      { q: 'Can a WiFi camera record without internet?', a: 'Some models record locally without internet when configured with compatible storage, but this is not universal. Remote viewing and cloud uploads need an internet connection.' },
      { q: 'Can I connect any WiFi camera to an NVR?', a: 'No. Verify the exact recorder and camera compatibility, supported protocols, codec and resolution. An app-only camera may not expose a recorder-compatible stream.' },
      { q: 'Does a WiFi camera need a SIM card?', a: 'Ordinary WiFi cameras use an existing wireless network rather than a SIM. Choose a verified 4G camera for a site without WiFi and budget for its data service separately.' },
      { q: 'Will my camera work during a power cut?', a: 'Only while its power source and the equipment required for that recording or viewing mode remain powered. A battery does not establish continuous-recording capability or guaranteed runtime.' },
      { q: 'Is cloud storage included?', a: 'Check the exact model and service terms. A free app does not mean free cloud recording; trial periods, retention and subscription costs can differ.' },
    ],
    links: [{ label: 'CCTV installation services', path: '/installation-services' }, { label: 'IP cameras for wired systems', path: '/ip-cameras' }, { label: '4G cameras for sites without WiFi', path: '/4g-cctv-cameras' }, { label: 'Compatible recorder choices', path: '/nvrs' }, { label: 'Recorder storage drives', path: '/surveillance-hard-drives' }, { label: 'Power supplies—match the exact camera', path: '/power-supplies' }, { label: 'CCTV backup planning', path: '/solutions/cctv-backup-power' }],
  },
  '/brands/zte': {
    title: 'ZTE Routers & MiFi in Nigeria | 4G & 5G',
    description: 'Compare ZTE MiFi, 4G and 5G routers in Nigeria. Check the exact regional model, SIM lock, network bands, ports and power before ordering.',
    h1: 'ZTE Routers & MiFi in Nigeria',
    intro: 'Choose ZTE equipment by its connection type: a pocket MiFi for portable mobile data, a fixed 4G or 5G router for a desk or shop, or fibre equipment for an operator-provisioned connection. Similar ZTE model names do not establish the same bands, ports or regional firmware.',
    sections: [
      { heading: 'Portable hotspot or fixed router?', text: 'For commuting, compare a battery-powered ZTE hotspot and its charging requirements. For a permanent workspace, compare the fixed router’s Ethernet connections, placement and backup power. Choose from simultaneous calls and uploads rather than a maximum connected-device figure.' },
      { heading: 'Check Nigerian operator support per unit', text: 'Ask for the full model suffix and regional label, then match the published cellular bands and modes to your intended operator and location. Confirm SIM lock, APN and plan provisioning separately. Neither “unlocked” nor a ZTE brand label guarantees MTN, Airtel, Glo or 9mobile service.' },
      { heading: '5G cellular, 5 GHz WiFi and fibre are different', text: '5G describes the mobile connection; 5 GHz describes a local WiFi frequency band. An ONT or GPON terminal needs operator provisioning and is not a SIM router. The fibre and switching products in this catalogue serve different jobs from portable MiFi.' },
    ],
    faqs: [
      { q: 'Are all ZTE routers unlocked?', a: 'No universal lock status is established here. Confirm the exact supplied unit and any operator restrictions before payment.' },
      { q: 'Does a ZTE 5G hotspot guarantee 5G speeds?', a: 'No. Bands, service provisioning, coverage, congestion, signal and the data plan determine the connection. WiFi link rates are not measured internet speeds.' },
      { q: 'Can I replace my fibre ONT with a ZTE SIM router?', a: 'They use different access technologies. A SIM router may provide a separate connection, but it does not register as your provider’s fibre terminal.' },
      { q: 'What should I send when asking for a ZTE recommendation?', a: 'Send your city, operator, exact model if known, whether you need portability, and any wired devices. Our team can check the unit and installation requirements without assuming network compatibility.' },
    ],
    links: [{ label: 'Portable MiFi options', path: '/mifi' }, { label: 'Fixed 4G routers', path: '/4g-routers' }, { label: '5G routers', path: '/5g-routers' }, { label: 'Huawei alternatives', path: '/brands/huawei' }],
  },
};

export const targetedProductMeta: Record<string, { title: string; description: string; links: EditorialContent['links']; sources: string[] }> = {
  'synology-4-bay-diskstation-ds923-diskless': {
    title: 'Synology DS923+ 4-Bay NAS Price in Nigeria',
    description: 'Plan shared files and backups with the diskless Synology DS923+ in Nigeria. Compare drive compatibility, two 1GbE ports and the optional 10GbE upgrade.',
    links: [{ label: 'NAS and network storage', path: '/nas-storage' }, { label: 'Network switches for your storage network', path: '/network-switches' }, { label: 'UPS systems for safe shutdown planning', path: '/ups-systems' }, { label: 'Discuss an office backup design', path: '/business-enquiries' }],
    sources: ['https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/23-year/DS923+/enu/Synology_DS923+_Data_Sheet_enu.pdf', 'https://www.synology.com/en-global/compatibility'],
  },
  'draytek-v2928be-k': {
    title: 'DrayTek Vigor2928be WiFi 7 Router in Nigeria',
    description: 'Compare the UK/IE DrayTek V2928BE-K WiFi 7 router for office fibre, multi-WAN and VPN. Check port-sharing limits, regional settings and installation.',
    links: [{ label: 'Business router alternatives', path: '/business-routers' }, { label: 'Managed network switches', path: '/managed-switches' }, { label: 'Office access points', path: '/access-points' }, { label: 'Network installation services', path: '/installation-services' }],
    sources: ['https://www.draytek.co.uk/download/DrayTek_Datasheet_Vigor_2928be.pdf'],
  },
  'bread-3-5-kva-24v-hybrid-solar-inverter': {
    title: 'Bread 3.5kVA 24V Hybrid Inverter in Nigeria',
    description: 'Review the listed Bread 3.5kVA 24V hybrid inverter in Nigeria. Confirm continuous watts, battery settings and PV limits with a site assessment before buying.',
    links: [{ label: 'Compare hybrid inverter listings', path: '/hybrid-inverters' }, { label: 'Battery options—verify voltage and charging first', path: '/solar-batteries' }, { label: 'Panels for an installer-designed array', path: '/solar-panels' }, { label: 'Solar installation and assessment', path: '/installation-services' }], sources: [],
  },
  'unicron-2-kva-12v-hybrid-solar-inverter': {
    title: 'Unicron 2kVA 12V Hybrid Inverter in Nigeria',
    description: 'Consider the listed Unicron 2kVA 12V hybrid inverter for an assessed essential-load circuit. Confirm watts, exact model and battery/PV requirements first.',
    links: [{ label: 'Other hybrid inverter options', path: '/hybrid-inverters' }, { label: 'Solar batteries—confirm the required bank', path: '/solar-batteries' }, { label: 'Solar panels—check PV limits before selection', path: '/solar-panels' }, { label: 'Request an installation assessment', path: '/installation-services' }], sources: [],
  },
};