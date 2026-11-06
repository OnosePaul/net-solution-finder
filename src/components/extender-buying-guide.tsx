import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { WaButton } from '@/components/wa-button';
import { formatNaira } from '@/lib/product-pricing';
import type { Product } from '@/data/catalog-metadata';

export const extenderIntro = 'Improve weak WiFi signals in bedrooms, upstairs rooms and offices with WiFi range extenders from TP-Link, Tenda and Mercusys. Compare models, wireless standards and prices in Nigeria to find the right solution for your home or business.';
export const extenderDescription = 'Shop WiFi extenders and repeaters in Nigeria from TP-Link, Tenda and Mercusys. Compare prices, coverage and features. Delivery and setup support available.';

const questions = [
  { q: 'What is the difference between a WiFi extender and a repeater?', a: 'These names often describe the same type of device: it receives an existing WiFi signal and rebroadcasts it. Check the exact model’s operating modes. A USB WiFi adapter only connects a computer to WiFi; it does not extend coverage for other devices.' },
  { q: 'Will a WiFi extender make my internet faster?', a: 'It can improve the connection in a weak-signal area, but it cannot increase your internet plan’s speed. Repeating over WiFi uses wireless airtime, so throughput can be lower than near the main router. Compare a wired access point or wired mesh connection when reliable speed is important.' },
  { q: 'Where should I place a WiFi repeater?', a: 'Place it between the router and the weak room, where it still receives a usable signal—not inside the dead spot. Use the model’s signal indicator and test at the destination. Concrete walls, metal, interference and floor slabs can prevent a reliable wireless link.' },
  { q: 'Is an extender or mesh system better for upstairs WiFi?', a: 'An extender may suit one weak area when there is a strong signal near the stairs. For multiple floors or many weak rooms, consider mesh or cabled access points. Ethernet between floors is generally more predictable than sending the connection through a concrete slab.' },
  { q: 'Can I use a WiFi extender with Starlink?', a: 'Check the Starlink router generation, WiFi security settings and the extender’s supported modes. A wireless repeater connects to existing WiFi; a wired access point needs a usable Ethernet connection. Some Starlink kits need an Ethernet adapter and others have Ethernet built in. Do not buy an adapter without checking your exact kit.' },
  { q: 'Does every extender have an Ethernet port or mesh support?', a: 'No. Check the exact model and hardware revision before buying. An Ethernet port does not automatically mean access-point mode, gigabit speed or compatibility with your router’s mesh platform. Mesh branding and supported firmware must match the manufacturer’s compatibility requirements.' },
];

export function ExtenderBuyingGuide({ products }: { products: Product[] }) {
  const priced = products.filter(p => !p.quoteOnly && p.price > 0).map(p => p.discountPrice ?? p.price);
  return <section className="mt-12 border-t pt-8">
    <h2 className="font-display text-2xl font-bold">Choose the right WiFi coverage solution</h2>
    <p className="mt-3 max-w-3xl text-muted-foreground">Start with the existing router, the number of weak rooms and whether you can run Ethernet cable. Advertised wireless rates are not guaranteed internet speeds or a promise of whole-house coverage.</p>
    {priced.length > 0 && <p className="mt-3 text-sm">Listed WiFi extender prices range from {formatNaira(Math.min(...priced))} to {formatNaira(Math.max(...priced))}. Confirm the exact model, availability and final price before payment.</p>}
    <h2 className="mt-8 font-display text-2xl font-bold">Check the weak room before buying an extender</h2>
    <ol className="mt-4 grid list-decimal gap-5 pl-5 text-sm md:grid-cols-3 md:gap-8">
      <li><h3 className="font-semibold">Compare beside the router and in the weak room</h3><p className="mt-2 leading-relaxed text-muted-foreground">Use the same phone or laptop and the same task in both places. If both are slow, investigate the internet connection or router load first. An extender will not repair a congested mobile network, an exhausted data plan or an ISP outage.</p></li>
      <li><h3 className="font-semibold">Find a usable relay position</h3><p className="mt-2 leading-relaxed text-muted-foreground">Check a socket between the router and destination before ordering. If the connection is already poor there, putting a repeater in that socket passes on a weak link. Try moving the router or assess Ethernet cabling instead.</p></li>
      <li><h3 className="font-semibold">Choose the connection back to the router</h3><p className="mt-2 leading-relaxed text-muted-foreground">For one weak room, a wireless repeater can be a practical compromise. For work calls across concrete floors, consider a wired access point. For coordinated WiFi across several rooms, compare mesh—but confirm node compatibility and whether its backhaul will be wired or wireless.</p></li>
    </ol>
    <h3 className="mt-6 font-semibold">What to send WiFi Store for a model recommendation</h3>
    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">Send your router model, the number of floors, the weak room, whether Ethernet can be run and your budget. Include your Starlink kit generation if relevant. This helps distinguish a repeater purchase from an access-point installation; coverage is not confirmed without checking the building.</p>
    <div className="mt-5 overflow-x-auto">
      <table className="w-full min-w-[620px] text-left text-sm">
        <caption className="sr-only">WiFi repeater, mesh and wired access point comparison</caption>
        <thead className="border-b bg-muted"><tr>{['Option', 'When to consider it', 'What to check'].map(h => <th key={h} scope="col" className="p-3 font-semibold">{h}</th>)}</tr></thead>
        <tbody className="divide-y">
          <tr><th scope="row" className="p-3">WiFi extender / repeater</th><td className="p-3">One weak area with a usable router signal nearby</td><td className="p-3">Bands, security compatibility, placement and operating modes; repeated traffic shares airtime</td></tr>
          <tr><th scope="row" className="p-3"><Link to="/$category" params={{ category: 'mesh-wifi' }} className="underline">Mesh WiFi system</Link></th><td className="p-3">Several rooms or floors needing coordinated WiFi</td><td className="p-3">Compatible nodes, backhaul and placement; wireless nodes still need a good link</td></tr>
          <tr><th scope="row" className="p-3"><Link to="/$category" params={{ category: 'access-points' }} className="underline">Wired access point</Link></th><td className="p-3">Ethernet can reach the weak room or floor</td><td className="p-3">Cabling, power or PoE, controller requirements and installation</td></tr>
        </tbody>
      </table>
    </div>
    <h2 className="mt-8 font-display text-2xl font-bold">Availability, delivery and buying terms</h2>
    <div className="mt-3 grid gap-5 text-sm md:grid-cols-3">
      <div><h3 className="font-semibold">Confirm availability</h3><p className="mt-1 text-muted-foreground">A catalogue listing is not confirmation of stock. Send the exact model and your city before ordering; stock and delivery are confirmed before payment.</p></div>
      <div><h3 className="font-semibold">Delivery in Nigeria</h3><p className="mt-1 text-muted-foreground">Lagos: 1–2 working days. Outside Lagos: 3–5 working days. Delivery fees vary by location and are confirmed on WhatsApp.</p></div>
      <div><h3 className="font-semibold">Warranty and returns</h3><p className="mt-1 text-muted-foreground">Ask for the exact model’s warranty terms before payment. Do not assume every brand has the same warranty. Read our <Link to="/refund-policy" className="underline">refund policy</Link> for fault reporting and return conditions.</p></div>
    </div>
    <h2 className="mt-8 font-display text-2xl font-bold">WiFi extender questions</h2>
    <div className="mt-3 divide-y border-y">{questions.map(f => <details key={f.q} open className="py-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{f.a}</p></details>)}</div>
    <div className="mt-6 flex flex-wrap gap-3">
      <Button asChild variant="outline"><Link to="/guides/$slug" params={{ slug: 'how-to-extend-wifi' }}>WiFi coverage buying guide</Link></Button>
      <Button asChild variant="outline"><Link to="/solutions/$slug" params={{ slug: 'wifi-for-two-storey-house' }}>WiFi upstairs</Link></Button>
      <Button asChild variant="outline"><Link to="/solutions/$slug" params={{ slug: 'starlink-wifi-extension' }}>Extend Starlink WiFi</Link></Button>
      <Button asChild variant="outline"><Link to="/solutions/$slug" params={{ slug: 'weak-wifi' }}>Solve weak WiFi</Link></Button>
      <WaButton place="extender_category_advice" message="Hello WiFi Store, please help me choose a WiFi extender. My router model, building layout and city are:">Ask about compatibility</WaButton>
    </div>
  </section>;
}