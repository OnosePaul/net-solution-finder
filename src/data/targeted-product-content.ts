import type { Product } from './catalog-metadata';

type TechnicalCopy = Pick<Product, 'benefit' | 'overview' | 'problemSolved' | 'whoFor' | 'bestFor' | 'notIdealFor' | 'beforeYouBuy' | 'users' | 'coverage' | 'powerBackup' | 'supportedNetworks' | 'compatibleWith' | 'voltage' | 'useCase' | 'specs' | 'inBox' | 'faqs'>;

/** Only editorial/technical fields may be overridden; identities and commerce remain upstream. */
export const targetedProductContent: Record<string, TechnicalCopy> = {
  'synology-4-bay-diskstation-ds923-diskless': {
    benefit: 'The diskless Synology DS923+ gives a small office four SATA bays for shared files and planned backups, with two built-in 1GbE ports and an optional 10GbE upgrade.',
    overview: 'Use DS923+ as a central file store for an office, creative workspace or home backup routine. Its AMD Ryzen R1600 processor and 4 GB ECC memory support Synology DSM applications, but usable storage depends on the drives and redundancy scheme you choose. This enclosure does not include disks. Budget separately for supported drives, an independent backup destination and any network upgrade; NAS redundancy is not protection against every form of data loss.',
    problemSolved: 'Keep shared folders and computer backups in one managed place instead of spreading business files across individual PCs and removable drives.',
    whoFor: 'Small teams that can manage user permissions, scheduled backups, firmware updates and recovery checks.',
    bestFor: ['Shared office files and controlled access', 'Scheduled PC backups and an independent backup copy', 'Compatible surveillance storage after camera/licence checks'],
    notIdealFor: ['An only copy of irreplaceable data', 'Expecting disks or 10GbE hardware in this diskless configuration', 'Assuming two 1GbE ports make one ordinary transfer run at 2Gbps'],
    beforeYouBuy: ['Choose SATA HDDs or SSDs from the current Synology DS923+ compatibility information, including firmware and capacity restrictions.', 'The two M.2 NVMe slots do not accept SATA M.2 drives. Cache and storage-pool support depend on supported drives and DSM requirements.', 'For 10GbE, check the optional E10G22-T1-Mini module, switch, client network adapter and cabling; none is implied included.', 'Define permissions, redundancy and an independent backup, then test restoring a file. Keep the NAS and required network equipment on suitable backup power.'],
    users: 'Size from concurrent file transfers and application workload, not the maximum account count',
    coverage: 'Network-attached storage; it does not provide WiFi coverage',
    powerBackup: 'Plan a compatible UPS and DSM shutdown setup; runtime depends on the installed drives and load',
    supportedNetworks: ['Wired Ethernet network'], compatibleWith: ['Synology DSM', 'Compatible SATA drives and approved NVMe SSDs'],
    voltage: 'Manufacturer AC input: 100–240 V, 50/60 Hz through the specified power supply',
    useCase: 'A managed shared-folder and backup server with a documented recovery process.',
    specs: [{ label: 'Model', value: 'DS923+' }, { label: 'Listed configuration', value: 'Diskless enclosure' }, { label: 'Drive bays', value: '4 SATA drive bays for compatible 3.5-inch or 2.5-inch drives' }, { label: 'Processor', value: 'AMD Ryzen R1600, dual-core / four threads' }, { label: 'Memory', value: '4 GB DDR4 ECC SODIMM; expandable to 32 GB with supported modules' }, { label: 'Ethernet', value: '2 × 1GbE' }, { label: 'Network upgrade', value: 'Optional E10G22-T1-Mini 10GbE module; not supplied as standard' }, { label: 'M.2 slots', value: '2 × M.2 2280 NVMe SSD slots; supported drives and DSM requirements apply' }, { label: 'External ports', value: '2 × USB 3.2 Gen 1; 1 × eSATA expansion port' }],
    inBox: ['Diskless DS923+ enclosure; disks are not included', 'Confirm the power supply, cables, drive fittings and exact accessory package before payment'],
    faqs: [
      { q: 'Does the DS923+ arrive with usable storage?', a: 'This is a diskless listing. Select supported drives and configure a storage pool; the number and capacity of drives, redundancy and filesystem overhead determine usable space.' },
      { q: 'Will the DS923+ give me 10GbE immediately?', a: 'No. The supplied network interfaces are two 1GbE ports. The E10G22-T1-Mini is an optional upgrade, and the switch, computer adapter, cabling and disk workload must also support the intended transfer speed.' },
      { q: 'Which hard drives and M.2 SSDs should I choose?', a: 'Use Synology’s current compatibility list for DS923+ and check drive firmware and DSM version. SATA bays and NVMe M.2 slots are different interfaces; an SSD fitting physically does not establish supported storage-pool or cache use.' },
      { q: 'Can DS923+ replace both my backup and CCTV recorder?', a: 'DSM supports backup applications and Surveillance Station, but these are separate planned workloads. Check camera compatibility, licences and retention capacity. Keep an independent backup and test recovery; RAID alone is not a backup.' },
    ],
  },
  'draytek-v2928be-k': {
    benefit: 'DrayTek V2928BE-K is the UK/IE Vigor2928be business router with dual-band WiFi 7, multi-WAN routing, VPN and multi-gigabit wired interfaces.',
    overview: 'This model suits an office with an Ethernet handoff from fibre equipment and a need to manage more than one internet connection. The UK/IE datasheet identifies V2928BE-K as the wireless Vigor2928be—not a DSL modem or a built-in 5G SIM router. Plan WAN failover, VLANs and remote access as part of the network design. Its BE7200 label describes combined theoretical wireless PHY rates, not an internet speed promise.',
    problemSolved: 'Manage office WAN connections, separate local networks and provide configured VPN access through one business gateway.',
    whoFor: 'IT-managed small offices and branches that need a documented fibre handoff, wired port plan and VPN configuration.',
    bestFor: ['Ethernet-delivered fibre internet', 'Configured multi-WAN failover and traffic policies', 'Business WiFi with compatible clients'],
    notIdealFor: ['Connecting a DSL phone line directly', 'Using a SIM without a supported external modem', 'Expecting every high-speed port to operate simultaneously'],
    beforeYouBuy: ['Confirm the actual unit is UK/IE V2928BE-K, its firmware and permitted Nigerian wireless settings before installation.', 'Only two of P2, P3 and P4 can be active at once. Plan the SFP+ and copper connections before choosing switches or optics.', 'Use the provider’s supported ONT/modem and authentication settings. An SFP+ slot alone does not make this router a provisioned GPON terminal.', 'Failover may require calls or VPN sessions to reconnect; two subscriptions do not automatically combine into one faster download.', 'Confirm service licences, compatible USB modem support, power adapter and supplied accessories separately.'],
    users: 'Size from routing, VPN and wireless workloads; no universal user-capacity guarantee',
    coverage: 'Indoor WiFi depends on walls, placement, channels and clients; add planned access points when needed',
    powerBackup: 'Keep the router, ONT/modem and required switches/APs powered; match the actual adapter before choosing backup',
    supportedNetworks: ['Ethernet WAN; external access equipment and ISP provisioning required'],
    compatibleWith: ['Compatible Ethernet clients and WiFi clients; features depend on client support'],
    voltage: 'UK datasheet lists a 100–240 V AC power supply; confirm the supplied adapter and DC connector',
    useCase: 'An office fibre gateway with separately configured backup WAN and segmented staff/guest networks.',
    specs: [{ label: 'Regional product code', value: 'V2928BE-K (UK/IE Vigor2928be)' }, { label: 'WiFi standard', value: 'IEEE 802.11be / WiFi 7; dual-band 2.4 GHz and 5 GHz' }, { label: 'Wireless class', value: 'BE7200; combined theoretical PHY class, not measured internet throughput' }, { label: 'P1', value: '1 × 1GbE RJ-45 WAN' }, { label: 'P2', value: '1 × 1G/10G SFP+ WAN slot' }, { label: 'P3', value: '1 × 10GbE RJ-45 WAN/LAN switchable' }, { label: 'P4', value: '1 × 1G/10G SFP+ LAN slot' }, { label: 'P5', value: '1 × 2.5GbE RJ-45 LAN (UK specification)' }, { label: 'P6–P8', value: '3 × 1GbE RJ-45 LAN' }, { label: 'Port-sharing constraint', value: 'Only two of P2/P3/P4 can be active at once' }, { label: 'USB', value: '2 × USB 2.0; supported external devices required' }, { label: 'VPN', value: 'Up to 50 active tunnels in UK datasheet; workload and configuration limits apply' }],
    inBox: ['UK datasheet lists router, two detachable wireless antennas, quick-start guide, RJ-45 cable and power adapter', 'Confirm the actual ordered package; external modem, SFP modules and optional services are not implied included'],
    faqs: [
      { q: 'Does V2928BE-K have a DSL or 5G modem inside?', a: 'This is an Ethernet FTTP router, not a built-in DSL or 5G cellular modem. Use an appropriate upstream ONT/modem; USB mobile backup requires a specifically supported external modem.' },
      { q: 'How many wired ports can I use at the same time?', a: 'The UK hardware has six RJ-45 ports and two SFP+ slots. P2, P3 and P4 share a constraint: only two of those three can be active at once. Choose the WAN/LAN arrangement before ordering optics or switches.' },
      { q: 'Does BE7200 mean 7.2Gbps internet?', a: 'No. It is a rounded combined theoretical WiFi PHY class across 2.4 GHz and 5 GHz. Internet service, client radio capabilities, interference, channel settings and routing workload determine actual throughput; the listed variant has no advertised 6 GHz radio.' },
      { q: 'Will a backup WAN keep every call connected?', a: 'Not necessarily. A WAN change can change the public address and interrupt an existing session. Configure detection and routing policies, then test your actual calling and VPN applications. Back up power for the access equipment as well as the router.' },
    ],
  },
  'bread-3-5-kva-24v-hybrid-solar-inverter': {
    benefit: 'Bread’s listed 3.5 kVA 24V hybrid inverter is an option to assess for a dedicated backup circuit; its continuous watt output and solar-input limits need exact-model confirmation.',
    overview: 'Start with the appliances you need during an outage rather than treating 3.5 kVA as 3,500 watts. The existing listing identifies a Bread hybrid inverter with a stated 24V system, but no exact manufacturer manual has been verified for this unit. Before selecting batteries or panels, ask for the nameplate and installation documentation. A qualified installer should establish which essential loads it can safely supply and itemise the rest of the system.',
    problemSolved: 'Provide a candidate inverter for an assessed essential-load backup design instead of buying batteries and panels without a matching inverter specification.',
    whoFor: 'A home or small shop owner prepared to confirm the exact Bread unit and obtain an installer-designed circuit before purchase.',
    bestFor: ['An assessed essential-load circuit', 'Buyers comparing the full battery, panel and installation budget'],
    notIdealFor: ['Assuming 3.5 kVA equals 3,500 W continuous output', 'Unverified panel strings or battery combinations', 'DIY connection to building wiring'],
    beforeYouBuy: ['Get the Bread model code and nameplate. The 3.5 kVA and 24V figures come from the listing, not an independently checked manual.', 'Confirm continuous watts, surge duration, output waveform and AC voltage/frequency before assigning appliances.', 'Require the PV maximum open-circuit voltage, operating range, input current, array-watt limit and controller type before any panel wiring.', 'Confirm battery chemistry, voltage, charging limits and any BMS communication requirements; do not assume every lithium battery is compatible.', 'Use a qualified solar installer for protection, cable sizing, earthing and changeover design. Runtime requires a load and battery assessment.'],
    users: '', coverage: 'Only the circuits approved in the installation design',
    powerBackup: 'Backup duration is not established; it depends on verified inverter limits, battery capacity and actual load',
    supportedNetworks: [], compatibleWith: [], voltage: 'Listed as 24V; verify battery input and AC/PV limits on the exact nameplate',
    useCase: 'Assess lights, internet equipment and other selected essentials against measured watts and verified inverter limits.',
    specs: [{ label: 'Brand in listing', value: 'Bread' }, { label: 'Listed product', value: '3.5 kVA 24V hybrid solar inverter' }, { label: 'Apparent-power rating', value: 'Listed 3.5 kVA; manufacturer confirmation pending' }, { label: 'Battery-system voltage', value: 'Listed 24V; confirm exact nameplate before connecting batteries' }, { label: 'Continuous watts / PV limits', value: 'Not verified; exact-model manual required before system design' }],
    inBox: ['Exact supplied contents have not been verified; request an itemised package before payment'],
    faqs: [
      { q: 'Is the Bread 3.5 kVA rated at 3,500 watts?', a: 'That watt rating has not been verified. kVA measures apparent power, while continuous watts and surge capability need the exact manual. Do not convert the listing name into an appliance-capacity guarantee.' },
      { q: 'Which batteries can I connect to this Bread inverter?', a: 'The listing states 24V, but the exact battery voltage, chemistry and charge settings must be checked from the nameplate and manual. Select a matched bank only after the installer verifies those requirements.' },
      { q: 'How many panels and backup hours will I get?', a: 'Neither can be established from 3.5 kVA. Panel strings need verified PV voltage/current limits; runtime needs usable battery energy and actual watts. Request a site assessment and an itemised design.' },
      { q: 'Can I install it or run an air conditioner without an assessment?', a: 'No unsupported load claim is made here. A qualified installer must check running and starting demand, protection and building wiring against the documented inverter ratings before connection.' },
    ],
  },
  'unicron-2-kva-12v-hybrid-solar-inverter': {
    benefit: 'The listed Unicron 2 kVA 12V hybrid inverter needs model and output verification before it is chosen for a small essential-load backup installation.',
    overview: 'Consider this Unicron listing for a carefully sized set of essentials, not an assumed whole-house supply. The catalogue states 2 kVA and 12V but does not establish the exact manufacturer model or continuous watts. Do not borrow specifications from a similarly named Nova or home UPS. Ask for the supplied unit’s label, manual and package details so your installer can confirm the battery, charging and solar connections before accepting the design.',
    problemSolved: 'Offer a starting point for comparing an essential-load inverter system when the exact unit still needs technical confirmation.',
    whoFor: 'Buyers planning a small backup circuit who will confirm the Unicron revision and installation requirements first.',
    bestFor: ['Comparing an installer-assessed essential-load system', 'Checking a proposed battery and inverter pairing before buying'],
    notIdealFor: ['Treating 2 kVA as a verified 2,000 W output', 'Using specifications from another Unicron model', 'Selecting panels from a guessed PV limit'],
    beforeYouBuy: ['Obtain the Unicron model code and label; the catalogue’s 2 kVA and 12V figures are not independently verified manufacturer ratings.', 'Verify continuous watts, starting-load headroom and waveform before selecting appliances.', 'Have the installer calculate battery-cable current, protection and voltage drop from the actual load and documented DC input.', 'Do not connect PV panels until controller type, PV voltage/current limits and maximum array power are documented for this unit.', 'Confirm charging profiles, battery compatibility, supplied accessories and safe installation. No backup duration is guaranteed.'],
    users: '', coverage: 'Backup is limited to the assessed connected circuits',
    powerBackup: 'Assess usable battery energy and conversion losses; no runtime is established by the 2 kVA listing',
    supportedNetworks: [], compatibleWith: [], voltage: 'Listed as 12V; exact battery input and charging/AC/PV limits need confirmation',
    useCase: 'An electrician-reviewed circuit for selected lights and electronic equipment once the exact watt and surge limits are known.',
    specs: [{ label: 'Brand in listing', value: 'Unicron' }, { label: 'Listed product', value: '2 kVA 12V hybrid solar inverter' }, { label: 'Apparent-power rating', value: 'Listed 2 kVA; not a verified 2,000 W continuous rating' }, { label: 'Battery-system voltage', value: 'Listed 12V; check the supplied unit’s label and manual' }, { label: 'Model-specific PV and charge limits', value: 'Unverified; do not substitute another Unicron model’s figures' }],
    inBox: ['Request the confirmed unit and accessory list; batteries, panels or cables are not implied included'],
    faqs: [
      { q: 'Will this Unicron unit run 2,000 watts continuously?', a: 'The continuous watt rating is not verified. The 2 kVA listing is apparent power; use the exact model’s documented watt and surge limits for any appliance decision.' },
      { q: 'Can I use the specifications of Unicron Nova 2KVA?', a: 'Not without matching the actual product code and revision. This unnamed listing has not been proven identical to Nova 2KVA or UN-2000, so their PV, charging and output claims are not copied here.' },
      { q: 'Does a listed 12V system work with any 12V battery?', a: 'No. Verify nominal voltage, chemistry, charge limits and any BMS support. Current capability, cable sizing and protection must suit the installation; a matching voltage label alone is insufficient.' },
      { q: 'Does the Unicron include solar panels or guarantee overnight backup?', a: 'Neither is established. Request the actual box contents and separate system quotation. A panel design needs verified PV limits, and backup hours depend on battery energy, loads and installation losses.' },
    ],
  },
};

export function applyTargetedProductContent(p: Product): Product {
  const copy = targetedProductContent[p.slug];
  return copy ? { ...p, ...copy } : p;
}