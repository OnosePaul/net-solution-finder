import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { WaButton } from '@/components/wa-button';
import { formatNaira } from '@/lib/product-pricing';
import type { Product } from '@/data/catalog-metadata';

type Guide = {
  heading: string; intro: string; description: string;
  decision: { heading: string; steps: { h: string; p: string }[]; avoid: string };
  table: { caption: string; head: string[]; rows: string[][] };
  checks: { h: string; p: string }[];
  faqs: { q: string; a: string }[];
  links: { label: string; to: string }[];
  ask: string;
};

const DELIVERY = { h: 'Delivery and availability', p: 'Lagos: 1–2 working days. Outside Lagos: 3–5 working days. Fees vary by location. A listing is not confirmation of stock; stock and the final price are confirmed on WhatsApp before payment.' };

/** Buyer guidance for SIM-based categories. Statements stay general where band use varies by operator and site. */
export const cellularGuides: Record<string, Guide> = {
  'usb-modems': {
    heading: 'How to choose a USB modem in Nigeria',
    intro: 'A cellular USB modem connects compatible equipment to a mobile network. Check the exact modem, SIM requirements and operating-system support; a USB WiFi adapter is a different device.',
    description: 'Compare cellular USB modems in Nigeria by exact model, SIM requirements, operating-system support and price. Confirm network compatibility and availability before payment.',
    decision: { heading: 'Match the modem to the device you use', steps: [
      { h: 'One laptop', p: 'Confirm driver support for your exact Windows, macOS or Linux version and whether the modem needs software or presents a network interface. A USB plug alone does not establish compatibility.' },
      { h: 'A router backup connection', p: 'Check the router manufacturer’s supported-modem list for the exact modem revision and firmware. Having a USB port does not mean a router supports cellular modems.' },
      { h: 'Several phones or laptops', p: 'Check whether the exact USB modem has built-in hotspot functionality. Otherwise compare a MiFi or SIM router; ordinary USB modem connectivity does not automatically provide shared WiFi.' },
    ], avoid: 'Do not confuse a cellular modem with a USB WiFi adapter, which connects to an existing WiFi network. “Unlocked” does not confirm supported bands, router compatibility or a working data plan.' },
    table: { caption: 'USB modem and hotspot choices', head: ['Device', 'Connection', 'Before buying'], rows: [
      ['Cellular USB modem', 'Mobile data for compatible USB-connected equipment', 'Exact bands, drivers, SIM lock and APN'],
      ['USB WiFi adapter', 'An existing WiFi network; not a cellular connection', 'Operating system and WiFi standard'],
      ['MiFi or SIM router', 'A shared mobile-data connection', 'Battery or power source, network support and ports'],
    ] },
    checks: [
      { h: 'Test your Nigerian SIM at the intended location', p: 'Compare reception and congestion where you work, including busy evening hours. Confirm the exact regional modem’s bands, lock status, APN and plan with the intended operator; no generic 4G label guarantees service.' },
      { h: 'Check power and heat', p: 'Follow the modem and host manufacturer’s USB power requirements. Keep ventilation clear and confirm any hub or extension is suitable; do not assume a phone charger provides a data connection.' }, DELIVERY,
    ],
    faqs: [
      { q: 'Does every USB modem share internet over WiFi?', a: 'No. Some exact models include hotspot functionality, while others provide a connection only to compatible host equipment. Check the specification before buying; host-based sharing requires a supported operating system and setup.' },
      { q: 'Will a USB modem work in my router?', a: 'Only when the router supports that exact modem and revision. Check the supported-device list, firmware and mobile-network settings; a USB port may serve storage or other functions instead.' },
      { q: 'Can I use any Nigerian SIM?', a: 'Confirm the modem’s regional bands, lock status and the operator’s plan, APN and provisioning. Test coverage at the intended address before payment.' },
    ],
    links: [{ label: 'Portable MiFi hotspots', to: 'mifi' }, { label: 'Fixed 4G routers', to: '4g-routers' }, { label: '5G routers', to: '5g-routers' }],
    ask: 'Hello WiFi Store, please help me choose a USB modem. My laptop or router model, operating system, mobile network and location are:',
  },
  '4g-routers': {
    heading: 'How to choose a fixed 4G router in Nigeria',
    intro: 'Fixed 4G LTE routers share mobile internet over WiFi and Ethernet. Compare modem capability, wired ports and the exact regional model; choose a battery-powered MiFi instead for travel.',
    description: 'Compare 4G LTE and 4G+ routers in Nigeria by modem capability, WiFi and Ethernet. Check regional bands, SIM restrictions, signal and backup power before buying.',
    decision: { heading: 'Choose from the connection you actually need', steps: [
      { h: 'A desk or small shop', p: 'A fixed indoor SIM router suits a permanent workstation. MR200 offers AC750 local WiFi; MR400 offers AC1200. Both have a published 150 Mbps LTE download ceiling, not a promised internet speed.' },
      { h: '4G+ and wired Gigabit devices', p: 'MR600 adds Cat6 carrier aggregation and Gigabit Ethernet. Confirm the supported aggregation combinations and whether your operator provides them locally. Higher WiFi rates alone do not upgrade the cellular modem.' },
      { h: 'Weak indoor reception or power cuts', p: 'Compare reception near a safe window with the intended working area. Select an antenna only after checking frequency and connector; outdoor equipment needs an explicit weather rating. Size backup power from the adaptor and actual load.' },
    ], avoid: 'A generic B311 or B535 family name does not identify a regional variant. Ask for the label before relying on a band list for one regional variant. No model name alone guarantees MTN, Airtel, Glo or 9mobile compatibility.' },
    table: { caption: 'Recorded TP-Link router differences', head: ['Model', 'Cellular modem', 'Local connections'], rows: [
      ['Archer MR200', '4G LTE, up to 150 Mbps theoretical download', 'AC750 WiFi; 10/100 Mbps Ethernet'],
      ['Archer MR400', '4G LTE, up to 150 Mbps theoretical download', 'AC1200 WiFi; 10/100 Mbps Ethernet'],
      ['Archer MR600', '4G+ Cat6, up to 300 Mbps theoretical download', 'AC1200 WiFi; Gigabit Ethernet'],
    ] },
    checks: [
      { h: 'Bands, SIM lock and APN', p: 'Check the exact hardware revision and regional LTE band list against your intended network at your address. Confirm unlock status and APN separately; advertised LTE support is not universal operator approval.' },
      { h: 'Signal and antennas', p: 'Mobile reception and local WiFi are separate links. An appropriately matched external antenna may help reception at a better mounting position, but it cannot remove congestion or data-plan limits.' },
      { h: 'Ethernet and CCTV', p: 'Use wired ports for a workstation or recorder when suitable. Remote CCTV access also depends on the app, recorder and SIM provider’s addressing; CGNAT can prevent inbound connections.' },
      { h: 'Backup power', p: 'Match voltage, current, polarity and plug size before choosing a mini UPS. Keep any required switch, access point and recorder powered too; battery runtime is not established by the router name.' }, DELIVERY,
    ],
    faqs: [
      { q: 'Fixed 4G router or MiFi: which is better for me?', a: 'Choose a fixed router for a permanent indoor position and wired devices. Choose a verified battery-powered hotspot for travel. Check the exact ports and power source rather than assuming every SIM device is portable.' },
      { q: 'Will a 4G+ router always be faster than a 4G router?', a: 'No. Carrier aggregation helps only when the unit and local network support compatible carriers. Signal, congestion and plan limits still affect actual throughput.' },
      { q: 'Can I use a 5G SIM in a 4G router?', a: 'A 4G router cannot connect to 5G cellular service. Whether the SIM can use the operator’s 4G service depends on the plan, bands, lock status and provisioning.' },
    ], links: [{ label: 'Portable MiFi hotspots', to: 'mifi' }, { label: '5G cellular routers', to: '5g-routers' }, { label: 'Router backup power', to: 'router-ups' }],
    ask: 'Hello WiFi Store, please help me choose a fixed 4G router. My network, address and wired devices are:',
  },
  mifi: {
    heading: 'How to choose a MiFi in Nigeria',
    decision: {
      heading: 'Buying a MiFi for commuting, study or a small flat?',
      steps: [
        { h: 'For a phone and laptop on the move', p: 'Start with a pocket hotspot, not an outdoor CPE. Check its charging connector, replaceable-battery policy and the exact model’s supported bands. Carrying a power bank does not remove the need to manage heat while charging.' },
        { h: 'For video calls and evening study at home', p: 'Try your intended SIM in the room where you work, both in the daytime and during busy evening hours. Compare the same call or download near a window. Stronger WiFi bars alone do not prove that the mobile-network connection is good.' },
        { h: 'For a shared flat or all-day office', p: 'Compare a mains-powered SIM router before buying a pocket hotspot. Count simultaneous calls, streaming and uploads rather than just connected phones; a hotspot’s maximum device count is not a capacity promise.' },
      ],
      avoid: 'Do not choose by “unlocked”, “5G WiFi” or battery hours alone. Unlocked describes the SIM restriction; 5 GHz WiFi is the local wireless band and is not proof of a 5G cellular modem. Confirm the exact cellular specification.',
    },
    intro: 'A MiFi shares a mobile-data connection with nearby phones and laptops. Compare 4G, 4G+ and 5G pocket hotspots by exact cellular model, battery and charging requirements—not just the WiFi speed label. Check your Nigerian SIM and intended location before choosing.',
    description: 'Compare 4G and 5G MiFi prices in Nigeria. Check battery, regional bands, SIM lock and charging requirements before choosing a pocket hotspot for work or travel.',
    table: { caption: 'MiFi types compared', head: ['Type', 'Best for', 'What to check'], rows: [
      ['4G LTE pocket MiFi', 'Daily commuting, a phone and a laptop, areas with good 4G', 'Exact regional LTE bands, battery size, charging and SIM lock'],
      ['4G+ (LTE-Advanced) MiFi', 'Busier areas where your network offers carrier aggregation', 'LTE category and whether your network supports aggregation where you use it'],
      ['5G mobile hotspot', 'Places with confirmed compatible 5G service from your network', 'Regional 5G bands/modes, heat, battery use and operator plan'],
    ] },
    checks: [
      { h: 'Test the signal first', p: 'Check coverage where you will actually use the MiFi, indoors and at busy hours. A hotspot cannot create mobile coverage. If reception improves outside, ask for an assessment before selecting outdoor equipment or an antenna; connector and band compatibility must be checked.' },
      { h: 'Battery and connected devices', p: 'Manufacturer battery hours are measured under ideal conditions. Runtime drops with more connected devices, 5G use and weak signal. The maximum user count is a technical limit, not a recommendation.' },
      { h: 'SIM lock and network', p: 'Some MiFi units are locked to one network. Confirm the exact model works with your SIM before payment.' },
      DELIVERY,
    ],
    faqs: [
      { q: 'Which MiFi works with MTN, Airtel, Glo and 9mobile?', a: 'Compare the exact regional model’s bands with your network at the locations you use. Unlock status alone is insufficient: confirm the SIM plan, APN and network provisioning before payment.' },
      { q: 'How many devices can connect to a MiFi?', a: 'Check the exact model’s supported connection count. That is not a guarantee of capacity for simultaneous video calls or downloads: all devices share the mobile link. Compare a fixed SIM router for a permanent workspace.' },
      { q: 'Is a 5G MiFi worth it?', a: 'Compare the price premium against compatible 5G coverage and plan access at your actual location. Verify the unit’s 4G fallback bands as well. Owning a 5G hotspot does not guarantee a 5G connection.' },
      { q: 'Can I use a MiFi while it charges?', a: 'Follow the exact manufacturer’s instructions for charging, heat and continuous use. Confirm connector and power requirements; a pocket hotspot is not automatically designed as an always-on office gateway.' },
      { q: 'Does 5 GHz WiFi mean the hotspot supports 5G mobile data?', a: 'No. 5 GHz is a local WiFi frequency band. A hotspot needs a documented 5G cellular modem and compatible bands, service and SIM settings to connect to 5G mobile data.' },
      { q: 'Does every portable hotspot have Ethernet ports?', a: 'No. Check the exact model’s port diagram and revision. USB charging is not automatically Ethernet or USB tethering, and a specification from a fixed router should not be copied onto a pocket hotspot.' },
    ],
    links: [{ label: '4G routers', to: '4g-routers' }, { label: '5G routers', to: '5g-routers' }, { label: 'Power banks—match charging requirements', to: 'power-banks' }],
    ask: 'Hello WiFi Store, please help me choose a MiFi. My network and city are:',
  },
  '5g-routers': {
    heading: 'How to choose a 5G router in Nigeria',
    decision: {
      heading: 'Before replacing your connection with a 5G router',
      steps: [
        { h: 'Separate mobile signal from indoor WiFi', p: 'Test your intended operator at the installation point and in the rooms that need internet. If the connection is poor beside the router, investigate the SIM, plan, signal or network congestion first. If it works beside the router but not upstairs, address WiFi distribution rather than buying a second SIM router.' },
        { h: 'Choose indoor or outdoor from the signal test', p: 'Use an indoor CPE when a practical window position has a usable connection. If outside reception is better, ask for an outdoor-CPE assessment covering safe mounting, the cable entry, weather protection and compatible PoE. An indoor router must not be mounted outside unless its manufacturer permits it.' },
        { h: 'Price the complete installation', p: 'Separate the router price from the SIM plan, mounting, cabling, indoor access points and backup power. For office failover, verify how the exact router detects WAN failure and whether existing calls or VPN sessions must reconnect; dual SIM alone does not mean two active connections.' },
      ],
      avoid: 'A WiFi 6 or “5G WiFi” router without a cellular modem cannot accept a 5G SIM connection by itself. Check cellular bands, SIM support, regional variant and lock status; n78 support alone is not an operator compatibility guarantee.',
    },
    intro: '5G routers and CPEs turn a 5G SIM into home or office internet. Compare indoor and outdoor units, 5G band support, Ethernet ports and price.',
    description: 'Buy 5G routers in Nigeria: compare indoor and outdoor 5G CPEs from Huawei, ZTE, TP-Link, Tenda and Teltonika by band support, ports and price. Delivery across Nigeria.',
    table: { caption: 'Indoor and outdoor 5G routers compared', head: ['Type', 'Best for', 'What to check'], rows: [
      ['Indoor 5G CPE', 'Strong 5G signal near a window', 'n78 (3.5 GHz) support, WiFi standard, Ethernet ports, 4G fallback'],
      ['Outdoor 5G CPE', 'Weak indoor signal; mounted on a wall or mast', 'Weather rating, PoE power, cable route to an indoor WiFi router'],
      ['Industrial 5G router', 'Businesses needing failover, VPN or remote management', 'Dual SIM, WAN failover, management software, operating temperature'],
    ] },
    checks: [
      { h: 'Confirm 5G at your address', p: 'Nigerian 5G is mainly on the 3.5 GHz (n78) band and coverage is still limited to parts of some cities. Test your SIM at the exact location; outside coverage the router uses 4G.' },
      { h: 'Placement decides speed', p: '5G at 3.5 GHz is easily weakened by walls. Place an indoor unit by a window facing the mast, or use an outdoor unit when indoor signal is poor.' },
      { h: 'Plan the WiFi separately', p: 'A 5G router’s built-in WiFi covers a limited area. For several rooms or floors, connect access points or mesh by Ethernet.' },
      DELIVERY,
    ],
    faqs: [
      { q: 'Do 5G routers work with MTN and Airtel 5G in Nigeria?', a: 'Confirm the exact regional variant, supported 5G mode and bands, SIM lock and operator provisioning. n78 support alone is not a compatibility guarantee. Test the intended service at your installation address first.' },
      { q: 'Will a 5G router work where there is no 5G?', a: 'Most 5G routers fall back to 4G LTE, but you then get 4G speeds. If there is no 5G where you live, a good 4G router can cost less.' },
      { q: 'Indoor or outdoor 5G router: which should I buy?', a: 'Choose indoor when the signal is strong near a window. Choose outdoor when indoor signal is weak; it needs mounting, weatherproof cabling and usually PoE power, so installation is recommended.' },
      { q: 'Does a 5G router need power backup?', a: 'Yes, if you want internet during power cuts. Put the router, and any switch or access point it feeds, on a UPS or inverter sized for their power draw.' },
    ],
    links: [{ label: '4G routers', to: '4g-routers' }, { label: 'MiFi', to: 'mifi' }, { label: 'Mesh WiFi', to: 'mesh-wifi' }],
    ask: 'Hello WiFi Store, please help me choose a 5G router. My network, city and building type are:',
  },
};

export function CellularBuyingGuide({ slug, products }: { slug: string; products: Product[] }) {
  const g = cellularGuides[slug];
  if (!g) return null;
  const priced = products.filter(p => !p.quoteOnly && p.price > 0).map(p => p.discountPrice ?? p.price);
  return <section className="mt-12 border-t pt-8">
    <h2 className="font-display text-2xl font-bold">{g.heading}</h2>
    <p className="mt-3 max-w-3xl text-muted-foreground">{g.intro}</p>
    {priced.length > 0 && <p className="mt-3 text-sm">Listed prices range from {formatNaira(Math.min(...priced))} to {formatNaira(Math.max(...priced))}. Confirm the exact model, availability and final price before payment.</p>}
    <h3 className="mt-8 font-display text-xl font-bold">{g.decision.heading}</h3>
    <ol className="mt-4 grid list-decimal gap-5 pl-5 text-sm md:grid-cols-3 md:gap-8">{g.decision.steps.map(s => <li key={s.h}><h4 className="font-semibold">{s.h}</h4><p className="mt-2 leading-relaxed text-muted-foreground">{s.p}</p></li>)}</ol>
    {slug === '4g-routers' && <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">{['tp-link-archer-mr200', 'tp-link-archer-mr400', 'tp-link-archer-mr600'].filter(model => products.some(p => p.slug === model)).map(model => <Link key={model} to="/product/$slug" params={{ slug: model }} className="underline">{products.find(p => p.slug === model)?.name}</Link>)}</p>}
    <p className="mt-5 max-w-3xl border-l-2 border-primary pl-4 text-sm leading-relaxed">{g.decision.avoid}</p>
    <div tabIndex={0} role="region" aria-label={g.table.caption} className="mt-5 overflow-x-auto focus-visible:outline-2 focus-visible:outline-ring">
      <table className="w-full min-w-[620px] text-left text-sm">
        <caption className="sr-only">{g.table.caption}</caption>
        <thead className="border-b bg-muted"><tr>{g.table.head.map(h => <th key={h} scope="col" className="p-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y">{g.table.rows.map(r => <tr key={r[0]}><th scope="row" className="p-3">{r[0]}</th><td className="p-3">{r[1]}</td><td className="p-3">{r[2]}</td></tr>)}</tbody>
      </table>
    </div>
    <div className="mt-8 grid gap-5 text-sm md:grid-cols-2">{g.checks.map(c => <div key={c.h}><h3 className="font-semibold">{c.h}</h3><p className="mt-1 text-muted-foreground">{c.p}</p></div>)}</div>
    <h2 className="mt-8 font-display text-2xl font-bold">Questions buyers ask</h2>
    <div className="mt-3 divide-y border-y">{g.faqs.map(f => <details key={f.q} open className="py-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{f.a}</p></details>)}</div>
    <div className="mt-6 flex flex-wrap gap-3">
      {slug === 'mifi' && <><Button asChild variant="outline"><Link to="/brands/$slug" params={{ slug: 'zte' }}>ZTE hotspots and routers</Link></Button><Button asChild variant="outline"><Link to="/brands/$slug" params={{ slug: 'huawei' }}>Huawei alternatives</Link></Button></>}
      {g.links.map(l => <Button key={l.to} asChild variant="outline"><Link to="/$category" params={{ category: l.to }}>{l.label}</Link></Button>)}
      <Button asChild variant="outline"><Link to="/guides/$slug" params={{ slug: 'unlimited-internet-nigeria' }}>Unlimited internet guide</Link></Button>
      <WaButton place={`${slug}_category_advice`} message={g.ask}>Ask which model fits</WaButton>
    </div>
  </section>;
}
