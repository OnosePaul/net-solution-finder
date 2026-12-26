import type { Product } from './catalog-metadata';

// Editorial overrides never contain commercial fields or URL/image identity.
type RouterContent = Pick<Product, 'benefit' | 'overview' | 'whoFor' | 'problemSolved' | 'useCase' | 'bestFor' | 'notIdealFor' | 'beforeYouBuy' | 'faqs'> & Partial<Pick<Product, 'specs' | 'supportedNetworks' | 'labels' | 'users' | 'coverage' | 'powerBackup' | 'alternatives'>>;
export const routerContent: Record<string, RouterContent> = {
  'tp-link-archer-mr200': {
    benefit: 'Archer MR200 combines a 4G LTE SIM connection with AC750 dual-band WiFi for a home workspace or small shop.',
    overview: 'The MR200 is a fixed indoor router, not a rechargeable pocket hotspot. Its 2.4 GHz and 5 GHz WiFi lets phones connect wirelessly while Ethernet serves a desk computer. The LTE modem is rated up to 150 Mbps download; that ceiling is separate from the AC750 WiFi link rates and is not an expected Nigerian network speed.',
    whoFor: 'A household or small shop needing SIM-based internet and a wired workstation.',
    problemSolved: 'Connect a desk computer and wireless devices where a wired broadband service is unavailable.',
    useCase: 'Indoor SIM broadband for everyday browsing and remote work, subject to local network capacity.',
    bestFor: ['Home workstations with a 4G SIM', 'Small shops needing wired and wireless connections'],
    notIdealFor: ['Battery-powered travel', 'A 5G SIM modem upgrade', 'Gigabit wired networks'],
    specs: [{ label: 'Cellular', value: '4G LTE; up to 150 Mbps download / 50 Mbps upload (theoretical)' }, { label: 'WiFi', value: 'AC750 dual-band: 300 Mbps at 2.4 GHz + 433 Mbps at 5 GHz (link rates)' }, { label: 'Ethernet', value: '10/100 Mbps LAN/WAN; confirm port count for supplied revision' }],
    beforeYouBuy: ['Confirm the supplied MR200 hardware version and regional LTE band list, rather than relying on the family name.', 'Check SIM lock, APN and signal at the installation address before payment.', 'Match backup power to the supplied adaptor voltage, current, polarity and connector; this router has no travel battery.'],
    faqs: [{ q: 'Is Archer MR200 a 5G router?', a: 'No. Its cellular connection is 4G LTE. The 5 GHz WiFi band connects nearby devices; it is not 5G mobile service.' }, { q: 'Does AC750 mean 750 Mbps internet?', a: 'No. AC750 combines advertised WiFi link rates. The LTE modem ceiling is 150 Mbps download, and actual internet throughput depends on the SIM plan, signal and congestion.' }, { q: 'Should I choose MR200 or MR400?', a: 'MR200 offers AC750 WiFi; MR400 offers AC1200. Both have a 150 Mbps LTE download ceiling. Compare WiFi needs and the supplied hardware revision rather than expecting faster mobile broadband solely from AC1200.' }],
    alternatives: ['tp-link-archer-mr400', 'tp-link-archer-mr600'],
  },
  'tp-link-archer-mr400': {
    benefit: 'Archer MR400 shares 4G LTE over AC1200 dual-band WiFi, with Ethernet for a fixed indoor setup.',
    overview: 'Choose the MR400 when local dual-band WiFi matters but you do not need the MR600’s Cat6 modem and Gigabit wired connections. Its advertised WiFi rates are 300 Mbps at 2.4 GHz and 867 Mbps at 5 GHz; the 4G modem remains rated up to 150 Mbps download. It needs external power rather than a MiFi battery.',
    whoFor: 'Homes and retail workspaces comparing an AC1200 SIM router with the lower-WiFi-rate MR200.',
    problemSolved: 'Share one indoor LTE connection with wireless devices and a wired desk.',
    useCase: 'A fixed indoor connection for browsing, calls and shop administration after a local SIM test.',
    bestFor: ['Indoor home internet', 'Shop administration and remote work'],
    notIdealFor: ['5G mobile service', 'Outdoor mounting', 'Gigabit wired transfer requirements'],
    specs: [{ label: 'Cellular', value: '4G LTE; up to 150 Mbps download (theoretical)' }, { label: 'WiFi', value: 'AC1200 dual-band: 300 Mbps at 2.4 GHz + 867 Mbps at 5 GHz (link rates)' }, { label: 'Ethernet', value: '10/100 Mbps LAN/WAN; confirm port count for supplied revision' }],
    beforeYouBuy: ['Ask for the MR400 revision and regional band list; antenna arrangement and SIM size can differ by revision.', 'Confirm the unit accepts your intended SIM and APN; no Nigerian operator is guaranteed by the model name alone.', 'Test busy-hour signal before replacing your router: AC1200 WiFi does not resolve mobile-network congestion.'],
    faqs: [{ q: 'Is MR400 faster on 4G than MR200?', a: 'Both have a published LTE download ceiling of 150 Mbps. MR400 has higher advertised local WiFi rates, not a Cat6 LTE upgrade.' }, { q: 'Why compare MR400 with MR600?', a: 'MR600 adds Cat6 carrier aggregation and Gigabit ports. Those differences matter only if your network supports the relevant LTE aggregation and your wired devices need Gigabit links.' }, { q: 'Can I mount MR400 outside for better reception?', a: 'It is an indoor router. Test a safe indoor window position; use equipment with an explicit outdoor rating for exposed installation.' }],
    alternatives: ['tp-link-archer-mr200', 'tp-link-archer-mr600'],
  },
  'tp-link-archer-mr600': {
    benefit: 'TP-Link Archer MR600 pairs a 4G+ Cat6 modem with AC1200 WiFi and Gigabit Ethernet for an indoor SIM connection.',
    overview: 'The MR600’s distinguishing feature is LTE carrier aggregation: on a supporting network it can combine supported LTE carriers, with a theoretical download ceiling of 300 Mbps. Gigabit LAN/WAN avoids the 100 Mbps wired-port limit of the MR200 and MR400. Neither feature guarantees faster service where signal, plan limits or congestion are the bottleneck.',
    whoFor: 'Homes and offices comparing Cat6 SIM broadband and Gigabit wired connectivity.',
    problemSolved: 'Provide a SIM broadband connection with Gigabit wired links where fixed broadband is unavailable or a separate backup connection is needed.',
    useCase: 'A fixed home connection, shop network or separately configured office backup connection.',
    bestFor: ['4G+ areas with supported carrier aggregation', 'Wired computers needing Gigabit LAN', 'Indoor home or shop networks'],
    notIdealFor: ['5G cellular service', 'Battery-operated travel', 'Guaranteed whole-building WiFi'],
    beforeYouBuy: ['Confirm exact revision, LTE bands and supported aggregation combinations with your network; Cat6 does not mean every pair of bands can be combined.', 'Check the supplied SIM format, unlock status and APN before ordering.', 'For backup power, match the adaptor voltage, current, connector and polarity; runtime requires the actual load and battery capacity.'],
    supportedNetworks: [], labels: ['Best for home'], users: 'Capacity depends on active traffic; confirm the limit for the supplied revision', coverage: 'Placement and walls determine indoor coverage', powerBackup: 'Size backup power from the supplied adaptor and measured load; runtime depends on the battery and load',
    specs: [{ label: 'Cellular', value: '4G+ LTE Cat6; up to 300 Mbps download (theoretical)' }, { label: 'WiFi', value: 'AC1200 dual-band (WiFi 5)' }, { label: 'Ethernet', value: 'Gigabit LAN/WAN; confirm exact port count by revision' }, { label: 'LTE antennas', value: 'External LTE antennas; confirm connector and revision before selecting replacements' }],
    faqs: [{ q: 'Does Archer MR600 support 5G mobile broadband?', a: 'No. MR600 is a 4G+ LTE Cat6 router. Its 5 GHz WiFi is a local wireless band, not a 5G cellular modem.' }, { q: 'When does MR600 carrier aggregation help?', a: 'When your operator provides supported LTE carrier combinations at the installation point. A Cat6 modem cannot create extra coverage or remove congestion and plan speed limits.' }, { q: 'Can MR600 serve a CCTV connection?', a: 'It can provide the network’s internet link. Remote access depends on the recorder/app and the SIM provider’s addressing or CGNAT; the router alone does not guarantee inbound access or recording.' }],
    alternatives: ['tp-link-archer-mr200', 'tp-link-archer-mr400', 'tenda-4g09'],
  },
  'huawei-b535': {
    benefit: 'Huawei B535 is a fixed 4G router family; confirm the full regional suffix before choosing bands, antennas or backup power.',
    overview: 'This page covers the B535 family without a regional suffix. Huawei’s B535 family documentation describes dual-band WiFi and Gigabit wired connections, but the regional unit supplied must be confirmed before you order. Do not assume it is B535-232, B535-932 or B535-235a. Ask for the label and exact variant before matching it to your Nigerian SIM.',
    whoFor: 'Buyers considering a fixed Huawei SIM router who can confirm the supplied variant before payment.',
    problemSolved: 'Evaluate fixed SIM broadband without mistaking a family name for a specific regional model.',
    useCase: 'Home or desk-based broadband after regional model and local network checks.',
    bestFor: ['Fixed indoor internet after variant confirmation'], notIdealFor: ['Purchases that depend on a specific band list before the model is confirmed'],
    beforeYouBuy: ['The full B535 suffix varies by unit; request a label photo before payment.', 'Do not transfer band, antenna or SIM-lock claims from another B535 variant.', 'Ask for the adaptor label and actual ports before selecting accessories.'],
    faqs: [{ q: 'Is this B535 the same as B535-232?', a: 'Not necessarily. B535 is a family name; B535-232 is one regional variant. Confirm the supplied unit before treating the two as interchangeable.' }, { q: 'Will this B535 work with my Nigerian SIM?', a: 'We need the exact suffix, supported bands, unlock status and your network/location to confirm. A B535 family name alone does not prove compatibility.' }, { q: 'Which B535 specifications still need checking?', a: 'The supplied regional variant, LTE bands, SIM restrictions, adaptor, antenna connectors and exact box contents remain subject to confirmation.' }], alternatives: ['huawei-b535-232', 'tp-link-archer-mr600'],
  },
  'huawei-b311': {
    benefit: 'Huawei B311 is sold without a stated regional suffix, so confirm the unit identity before comparing it with B311-221.',
    overview: 'The B311 is a fixed SIM router rather than a pocket MiFi. Confirm the regional variant and full technical configuration of the unit supplied. Before choosing it for a workstation or shop, request the device label, Ethernet details and supported bands. Similar pricing to B311-221 does not mean both pages sell the same unit.',
    whoFor: 'Customers seeking a basic indoor SIM connection who can confirm the model before purchase.',
    problemSolved: 'Assess a basic fixed router without relying on specifications that belong to another regional variant.',
    useCase: 'A home desk or small shop, conditional on local signal and supplied variant confirmation.',
    bestFor: ['Indoor SIM broadband once the exact model is confirmed'], notIdealFor: ['5G or dual-band WiFi requirements'],
    beforeYouBuy: ['B311 alone does not identify the complete regional model; request the label.', 'Confirm LAN speed, WiFi band, SIM lock and LTE bands on the actual unit.', 'Do not order an antenna or UPS until connectors and electrical requirements are checked.'],
    faqs: [{ q: 'Does B311 mean B311-221?', a: 'Not necessarily. B311 is a family name without a suffix, so check the label before treating it as the same product.' }, { q: 'Can I choose B311 for a wired computer?', a: 'Confirm the actual Ethernet port and speed first; these differ between B311 variants.' }, { q: 'Is B311 a battery-powered MiFi?', a: 'No. It is a fixed router that needs mains power, not a pocket hotspot with a rechargeable battery. Ask for the supplied power requirements and consider the MiFi category for travel.' }], alternatives: ['huawei-b311-221', 'tp-link-archer-mr200'],
  },
  'huawei-b311-221': {
    benefit: 'Huawei B311-221 is an indoor 4G router for a basic home or shop connection; confirm the network bands and ports on the unit before you buy.',
    overview: 'Unlike the generic B311, this page identifies the exact B311-221 variant, a model covered by Huawei’s 4G Router 2 quick-start documentation. It is intended for a fixed SIM connection. Confirm the LTE band list, Ethernet speed and antenna sockets on the supplied unit rather than assuming them.',
    whoFor: 'Home and shop buyers who need a precisely identified B311-221 unit rather than an unspecified B311.',
    problemSolved: 'Choose a named regional router while checking the actual network and wired connection requirements.',
    useCase: 'Basic home browsing or shop administration after a signal and SIM test.',
    bestFor: ['Fixed home broadband', 'Small shop connectivity once SIM support is confirmed'], notIdealFor: ['5G broadband', 'Setups that depend on Gigabit LAN or external antennas'],
    specs: [{ label: 'Model', value: 'B311-221 (Huawei 4G Router 2 quick-start model)' }, { label: 'Connection type', value: 'Fixed 4G SIM router' }, { label: 'Confirm before payment', value: 'Exact LTE bands, WiFi rate, Ethernet speed, antenna connector and adaptor rating' }],
    beforeYouBuy: ['Ask for the B311-221 label and band list before payment; do not assume multi-band support.', 'Confirm LAN speed and antenna socket before selecting cables or antennas.', 'Match backup power to the actual adaptor, including current, plug and polarity.'], supportedNetworks: [], labels: ['Best for home'], users: 'Confirm the connected-device limit for the supplied unit', powerBackup: 'Confirm adaptor rating and connector before selecting a UPS',
    faqs: [{ q: 'Why choose B311-221 rather than B311?', a: 'B311-221 names the full regional variant; B311 does not. That makes the unit easier to identify, although the two may still be similar hardware.' }, { q: 'Does B311-221 have Gigabit LAN and two SMA sockets?', a: 'Huawei’s quick-start documentation does not confirm them. Check the actual unit before purchasing accessories.' }, { q: 'Does B311-221 work with every Nigerian 4G network?', a: 'No. Compatibility is not universal. Check the exact bands, unlock status, APN and reception for your chosen SIM at your address.' }], alternatives: ['huawei-b311', 'tp-link-archer-mr200'],
  },
  'huawei-b535-232': {
    benefit: 'Huawei B535-232 is a 4G+ router with dual-band WiFi and four Gigabit ports.',
    overview: 'B535-232 is specified with LTE Cat7, AC1200 dual-band WiFi and four Gigabit Ethernet ports. These are published specifications, not WiFi Store test results. Huawei’s B535 family page describes dual-band WiFi and four Gigabit ports; confirm the exact B535-232 band list, aggregation combinations and supplied adaptor before payment.',
    whoFor: 'Households and small offices comparing wired Gigabit connectivity and a specified B535 suffix.',
    problemSolved: 'Assess a 4G+ router for an indoor network without assuming all B535 regional variants are interchangeable.',
    useCase: 'Home workstations and small-office internet where supported LTE service is available.',
    bestFor: ['Wired and wireless home devices', 'Small-office SIM internet after band checks'], notIdealFor: ['5G cellular service', 'Assumed compatibility with every B535 accessory'],
    beforeYouBuy: ['Ask for a B535-232 label photo to confirm Cat7 and four Gigabit ports before payment.', 'Confirm regional LTE bands and carrier aggregation combinations with your operator.', 'Do not assume a generic B535 is this variant; check lock status and adaptor separately.'], supportedNetworks: [], users: 'Confirm the supplied unit’s connected-device limit; active traffic determines capacity', powerBackup: 'Check the supplied adaptor voltage, current, polarity and plug before choosing backup power',
    faqs: [{ q: 'Is B535-232 a 5G cellular router?', a: 'No. It is a 4G+ router. Dual-band WiFi includes 5 GHz local WiFi, not a 5G cellular connection.' }, { q: 'Are the B535-232 specifications confirmed for the exact unit?', a: 'It is specified with Cat7, AC1200 and four Gigabit ports, and Huawei’s family documentation describes the same features. Check the exact variant on the label of the supplied unit before payment.' }, { q: 'Should I replace B311-221 with B535-232?', a: 'First identify the bottleneck. Compare confirmed local network support and wired/WiFi requirements; a new router will not remove an operator plan limit or congestion.' }], alternatives: ['huawei-b535', 'tp-link-archer-mr600'],
  },
};

export function applyRouterContent(p: Product): Product {
  const content = routerContent[p.slug];
  return content ? { ...p, ...content } : p;
}