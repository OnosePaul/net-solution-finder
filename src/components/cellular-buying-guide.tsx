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
    intro: 'Portable 4G and 5G MiFi hotspots share one SIM connection with phones and laptops. Compare network support, battery, connected-device limits and price before you buy.',
    description: 'Buy MiFi and pocket WiFi in Nigeria: compare 4G and 5G hotspots from Huawei, ZTE, TP-Link and Tenda by network support, battery and price. Delivery across Nigeria.',
    table: { caption: 'MiFi types compared', head: ['Type', 'Best for', 'What to check'], rows: [
      ['4G LTE pocket MiFi', 'Daily commuting, a phone and a laptop, areas with good 4G', 'Supported LTE bands (Band 3 / 1800 MHz is widely used in Nigeria), battery size, SIM lock'],
      ['4G+ (LTE-Advanced) MiFi', 'Busier areas where your network offers carrier aggregation', 'LTE category and whether your network supports aggregation where you use it'],
      ['5G mobile hotspot', 'Places with confirmed 5G coverage from your network', '5G band n78 (3.5 GHz) support, heat and battery drain, 5G plan cost'],
    ] },
    checks: [
      { h: 'Test the signal first', p: 'Check coverage where you will actually use the MiFi, indoors and at busy hours. A MiFi cannot create signal that is not there; in weak areas an outdoor router with an antenna is the better choice.' },
      { h: 'Battery and connected devices', p: 'Manufacturer battery hours are measured under ideal conditions. Runtime drops with more connected devices, 5G use and weak signal. The maximum user count is a technical limit, not a recommendation.' },
      { h: 'SIM lock and network', p: 'Some MiFi units are locked to one network. Confirm the exact model works with your SIM before payment.' },
      DELIVERY,
    ],
    faqs: [
      { q: 'Which MiFi works with MTN, Airtel, Glo and 9mobile?', a: 'An unlocked MiFi that supports the LTE bands your network uses in your area will work. Band 3 (1800 MHz) is widely used for 4G in Nigeria; check the exact model’s band list and whether the unit is network-locked before buying.' },
      { q: 'How many devices can connect to a MiFi?', a: 'Each model lists a maximum, often 10 to 32 devices, but speed is shared. For more than a few heavy users, a 4G/5G router on mains power usually gives a steadier connection.' },
      { q: 'Is a 5G MiFi worth it?', a: 'Only where your network has 5G coverage at your location. Outside 5G areas a 5G MiFi falls back to 4G, so test coverage before paying extra.' },
      { q: 'Can I use a MiFi while it charges?', a: 'Most models can, but continuous charging adds heat. For all-day home or office use, a mains-powered 4G or 5G router is more suitable.' },
    ],
    links: [{ label: '4G routers', to: '4g-routers' }, { label: '5G routers', to: '5g-routers' }, { label: 'Power banks', to: 'power-banks' }],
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
      { q: 'Do 5G routers work with MTN and Airtel 5G in Nigeria?', a: 'Routers that support band n78 (3.5 GHz) and are not locked to another network can be used with 5G SIMs on that band. Check the exact model’s band list and confirm 5G coverage at your address first.' },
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
    <h2 className="mt-8 font-display text-2xl font-bold">{g.decision.heading}</h2>
    <ol className="mt-4 grid list-decimal gap-5 pl-5 text-sm md:grid-cols-3 md:gap-8">{g.decision.steps.map(s => <li key={s.h}><h3 className="font-semibold">{s.h}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{s.p}</p></li>)}</ol>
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
      {g.links.map(l => <Button key={l.to} asChild variant="outline"><Link to="/$category" params={{ category: l.to }}>{l.label}</Link></Button>)}
      <Button asChild variant="outline"><Link to="/guides/$slug" params={{ slug: 'unlimited-internet-nigeria' }}>Unlimited internet guide</Link></Button>
      <WaButton place={`${slug}_category_advice`} message={g.ask}>Ask which model fits</WaButton>
    </div>
  </section>;
}
