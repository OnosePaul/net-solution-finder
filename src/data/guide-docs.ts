/**
 * Template guides from the guide content plan (/guides/$slug).
 * A guide is indexable only once `review` names a technical reviewer and date.
 * Prices are never written here: product links show the live catalogue price.
 */
export type GuideDoc = {
  slug: string;
  rank: number;
  keywords: string;
  seoTitle: string;
  description: string;
  h1: string;
  answer: string;
  table: { caption: string; head: string[]; rows: string[][] };
  sections: { id: string; h: string; p: string[]; list?: string[] }[];
  products: { slug: string; why: string }[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  related: { label: string; to: string }[];
  author: string;
  published: string;
  /** Only change for a meaningful content update. */
  updated: string;
  /** Required before the page is indexed or listed in the sitemap. */
  review?: { by: string; role: string; on: string };
  next: { label: string; message: string; enquiry: string };
  /** Dated, sourced price tables (official provider pages only). */
  tariffs?: { caption: string; verified: string; note: string; source: { label: string; url: string }; head: string[]; rows: string[][] }[];
  /** Upgrades an existing URL: the reviewed version replaces the old content. */
  upgrades?: boolean;
};

const STARLINK_SPECS = { label: "Starlink specifications (by kit)", url: "https://www.starlink.com/specifications" };
const STARLINK_SUPPORT = { label: "Starlink support articles", url: "https://www.starlink.com/support" };
const MTN = { label: "MTN Nigeria: broadband, 5G and FibreX plans", url: "https://www.mtn.ng/" };
const AIRTEL = { label: "Airtel Nigeria: 5G and home broadband", url: "https://www.airtel.com.ng/" };
const NCC = { label: "Nigerian Communications Commission: consumer information", url: "https://ncc.gov.ng/" };
const SPEED = { label: "WiFi Store speed test (fast.wifistore.ng)", url: "https://fast.wifistore.ng/" };
const TPL_NX200 = { label: "TP-Link Archer NX200 specifications", url: "https://www.tp-link.com/en/home-networking/5g-4g-router/archer-nx200/" };

import { upgradedGuides } from "./guide-docs-upgrades";

export const guideDocs: GuideDoc[] = [
  {
    slug: "best-internet-for-working-from-home-nigeria", rank: 1,
    keywords: "best internet for remote work nigeria; reliable internet nigeria",
    seoTitle: "Best Internet for Working From Home in Nigeria | WiFi Store",
    description: "How to choose reliable work-from-home internet in Nigeria when fibre is unavailable: test your address, compare upload and latency, and add a backup line.",
    h1: "Best internet for working from home in Nigeria: how to choose for your area",
    answer: "If fibre is available at your address, it is usually the most stable choice for video calls. Where fibre is unavailable, test 4G/5G from at least two networks at your desk at peak hours, and consider Starlink where mobile signal is weak. For work you cannot miss, use two different connections with a router that switches automatically, and keep the router on backup power.",
    table: { caption: "Which connection to choose for remote work", head: ["Your situation", "Start with", "Watch out for"], rows: [
      ["Fibre is offered on your street", "Fibre plan, plus a 4G/5G backup", "Installation lead time; outages during cable cuts"],
      ["Good 4G/5G signal indoors, no fibre", "4G or 5G router on the strongest network at your desk", "Peak-hour slowdowns; plan fair-use limits"],
      ["Weak mobile signal, clear view of the sky", "Starlink", "Hardware and monthly cost; needs constant power"],
      ["Video calls must never drop", "Two connections on a multi-WAN router + UPS", "Calls still reconnect briefly when the router switches"],
    ] },
    sections: [
      { id: "what-matters", h: "What matters most for remote work?", p: ["Download speed matters less than most people think. Video calls need steady upload speed and low, stable latency. A 10 Mbps connection that stays steady usually serves one video call better than a 100 Mbps connection that drops every afternoon."], list: ["Upload speed: test it, many plans advertise download only", "Latency and jitter: lower and steadier is better for calls", "Uptime at the hours you work", "Total monthly cost, including backup and power"] },
      { id: "test-checklist", h: "How do I test internet at my address before committing?", p: ["Test from the room where you will work, not the gate or balcony. Repeat the test on weekday mornings and evenings, because tower load changes through the day."], list: ["Borrow or buy SIMs from two or three networks and test each with the same phone", "Run the WiFi Store speed test at your desk at 9am, 2pm and 8pm", "Record download, upload and response time, not just download", "Ask neighbours which providers stay up during rain and power cuts", "Ask a fibre provider for written confirmation that your building is connected"] },
      { id: "no-fibre", h: "Which internet should I choose if fibre is unavailable?", p: ["Choose the mobile network with the strongest, steadiest result in your own tests and a router that supports its bands. If no network gives steady results indoors, an outdoor 4G/5G unit or Starlink is the next step. Starlink needs a clear view of the sky and constant power; check the requirements for your kit before buying."] },
      { id: "backup", h: "Do I need a backup connection?", p: ["If losing internet for an afternoon costs you work, yes. A second connection on a different network, joined through a multi-WAN router, lets the router move traffic when the main line fails. This is failover: active calls usually drop and reconnect, it does not merge the two speeds."] },
      { id: "power", h: "What about power cuts?", p: ["A router stops when power stops. A mini UPS keeps a small router running through short outages; for long outages, the router, any ONT or Starlink kit need inverter or power-station backup. Runtime depends on the battery and the equipment's real draw."] },
    ],
    products: [
      { slug: "tp-link-archer-nx200", why: "5G router with a SIM slot for homes with good 5G signal" },
      { slug: "hexanet-4g-router-a12", why: "4G+ router for addresses without 5G" },
      { slug: "nodewave-dual-wan-router-b2", why: "Multi-WAN router for automatic failover between two connections" },
      { slug: "voltkeep-router-mini-ups", why: "Keeps a small router running through short power cuts" },
      { slug: "starlink-gen-3-standard-kit", why: "For addresses where mobile signal is too weak" },
    ],
    faqs: [
      { q: "Is 5G better than 4G for working from home?", a: "Only where 5G signal is strong indoors at your desk. A strong 4G signal is often more stable than a weak 5G one. Test both before buying." },
      { q: "How much upload speed do I need for video calls?", a: "Requirements vary by app and video quality; check your meeting app's published bandwidth guidance and leave headroom for other people using the connection at the same time." },
      { q: "Can WiFi Store guarantee my speed?", a: "No. Speed depends on the provider, signal and time of day at your address. We can test your location and recommend equipment, but we cannot guarantee provider performance." },
    ],
    sources: [MTN, AIRTEL, STARLINK_SPECS, NCC, SPEED],
    related: [{ label: "Internet backup solution", to: "/solutions/internet-backup" }, { label: "Starlink vs fibre vs 5G", to: "/guides/starlink-vs-mtn-fibrex-vs-5g-nigeria" }, { label: "MTN vs Airtel 5G router", to: "/guides/best-router-for-mtn-5g" }, { label: "Router UPS", to: "/router-ups" }],
    author: "WiFi Store editorial team", review: { by: "Onose Paul", role: "Project Manager", on: "2026-10-19" }, published: "2026-10-19", updated: "2026-10-19",
    next: { label: "Book an internet consultation", message: "Hello WiFi Store, I read the guide \"Best internet for working from home in Nigeria\" and would like help choosing internet for my address.", enquiry: "remote-work-internet" },
  },
  {
    slug: "starlink-vs-mtn-fibrex-vs-5g-nigeria", rank: 2,
    keywords: "starlink vs mtn fibrex; starlink vs 5g nigeria",
    seoTitle: "Starlink vs MTN FibreX vs 5G in Nigeria: Which Fits Your Home? | WiFi Store",
    description: "Compare Starlink, MTN FibreX fibre and 5G home internet in Nigeria by availability, stability, installation and power needs, and how to decide for your address.",
    h1: "Starlink vs MTN FibreX vs 5G in Nigeria: which fits your home?",
    answer: "Choose fibre (such as MTN FibreX) when it is available at your exact address, because a cable connection is usually the most consistent. Choose 5G when your own tests show strong 5G signal indoors and you want a quick, cable-free setup. Choose Starlink when fibre is unavailable and mobile signal is weak, and you can give the dish a clear view of the sky and constant power.",
    table: { caption: "Fibre, 5G and Starlink compared", head: ["", "Fibre (e.g. MTN FibreX)", "5G home router", "Starlink"], rows: [
      ["Availability", "Only on connected streets and estates", "Only where 5G reaches indoors", "Most locations with a clear sky view"],
      ["Installation", "Provider installs cable to your home", "Plug in a SIM; place near a window", "Mount the dish and run its cable"],
      ["Consistency", "Usually steadiest", "Varies with tower load and placement", "Varies with obstructions and congestion"],
      ["Power needs", "Small ONT and router", "Router only", "Dish and router draw more; check your kit"],
      ["Moving house", "New installation needed", "Router moves with you, subject to coverage", "Kit moves; service terms apply"],
    ] },
    sections: [
      { id: "availability", h: "How do I check what is available at my address?", p: ["Availability decides more than any speed claim. Ask the fibre provider to confirm coverage for your exact address in writing. For 5G, test each network on a 5G phone inside the room where the router will sit. For Starlink, check your address on Starlink's site and look for trees or buildings blocking the sky."] },
      { id: "speed-vs-reliability", h: "Is the fastest option the most reliable?", p: ["Not always. Advertised speeds are maximums. What you feel day to day is consistency at the hours you use the internet. Compare upload, latency and evening performance, not just the headline download figure."] },
      { id: "costs", h: "How should I compare costs fairly?", p: ["Compare the total first-year cost: hardware, installation, monthly plan, mounts and cabling, and power backup. Plans and prices change often, so check the current terms on each provider's official site on the day you decide. We list Starlink hardware with current prices on our product pages."] },
      { id: "power", h: "Which option is easiest to keep running during power cuts?", p: ["A 5G router or a fibre ONT plus router draws little power and runs well on a mini UPS or small inverter. Starlink draws considerably more; size the backup from the figures on Starlink's specifications page for your kit."] },
      { id: "both", h: "Can I combine two of them?", p: ["Yes. Many homes use fibre or Starlink as the main line and a 5G or 4G router as backup, joined through a multi-WAN router for automatic failover."] },
    ],
    products: [
      { slug: "starlink-gen-3-standard-kit", why: "Standard Starlink kit with built-in WiFi 6 router" },
      { slug: "starlink-mini-standard-wifi-kit-mini", why: "Compact Starlink kit with lower power draw" },
      { slug: "tp-link-archer-nx200", why: "5G router with SIM slot" },
      { slug: "zte-mc888-5g-router", why: "5G indoor router with SIM slot" },
      { slug: "nodewave-dual-wan-router-b2", why: "Combine two connections for failover" },
    ],
    faqs: [
      { q: "When should I choose fibre, 5G or Starlink?", a: "Fibre when it is confirmed at your address; 5G when your own indoor tests show strong 5G; Starlink when neither is available or reliable and you have a clear sky view and power." },
      { q: "Is Starlink faster than 5G in Nigeria?", a: "It depends on the location. Strong 5G can match or beat Starlink; weak 5G will not. Test at your address rather than relying on other people's results." },
      { q: "Does MTN FibreX work during power cuts?", a: "Only if your ONT and router have backup power. A mini UPS or inverter keeps them running." },
      { q: "Is 5 GHz WiFi the same as 5G?", a: "No. 5 GHz is a WiFi frequency inside your home. 5G is a mobile network generation. A router can have 5 GHz WiFi and only 4G mobile internet." },
    ],
    sources: [MTN, AIRTEL, STARLINK_SPECS, STARLINK_SUPPORT, SPEED],
    related: [{ label: "Working from home internet", to: "/guides/best-internet-for-working-from-home-nigeria" }, { label: "Extend Starlink WiFi", to: "/solutions/starlink-wifi-extension" }, { label: "Power for Starlink", to: "/solutions/solar-for-starlink" }, { label: "5G routers", to: "/5g-routers" }],
    author: "WiFi Store editorial team", review: { by: "Onose Paul", role: "Project Manager", on: "2026-10-19" }, published: "2026-10-19", updated: "2026-10-19",
    next: { label: "Ask which option fits my address", message: "Hello WiFi Store, I read \"Starlink vs MTN FibreX vs 5G\" and need help choosing for my address.", enquiry: "starlink-fibre-5g-choice" },
  },
  {
    slug: "unlimited-internet-nigeria", rank: 3,
    keywords: "unlimited internet nigeria; unlimited data plans nigeria",
    seoTitle: "Unlimited Internet in Nigeria: Data Caps, Speed Limits and Costs | WiFi Store",
    description: "What 'unlimited' really means on Nigerian internet plans: fair-use policies, speed caps, throttling and how to compare the total monthly cost.",
    h1: "Unlimited internet in Nigeria: data caps, speed limits and total costs",
    answer: "Unlimited plans differ: some have no data cap, while others apply fair-use thresholds or speed limits. Check the specific plan. Read the terms for the speed tier, fair-use rules and billing period before buying, and compare the total cost including setup, equipment and power backup.",
    table: { caption: "Questions to ask before buying an unlimited plan", head: ["Check", "Why it matters"], rows: [
      ["Maximum speed on the plan", "Some unlimited plans are capped at a set speed"],
      ["Fair-use threshold", "Speed may drop after a certain amount of data"],
      ["Validity and renewal", "Monthly, weekly or daily plans cost differently over a year"],
      ["Network and device restrictions", "Some plans only work on specific routers or SIM types"],
      ["Measured speed at your address", "Advertised speed is a maximum, not what you will get"],
    ] },
    sections: [
      { id: "fair-use", h: "Does unlimited internet mean unlimited full-speed data?", p: ["Unlimited describes the data allowance, not a promise of constant speed. Check each plan separately: a plan may have no data cap, a fixed speed tier, or a fair-use threshold that changes its speed. The MTN FibreX and ipNX residential offers in the dated tables below are described by their providers as uncapped; do not assume they have the same restrictions as a mobile SIM plan."] },
      { id: "advertised-vs-measured", h: "Advertised speed vs measured speed", p: ["A plan's advertised rate is not proof of the speed at your desk. Mobile connections depend on signal and tower load; fibre and satellite connections can also be affected by congestion, equipment and local WiFi. Test at the hours you use the internet most before deciding a faster plan is worth paying for.", "If the connection is fast beside the router but slow in another room, investigate local WiFi before upgrading the subscription. If it is slow beside the router too, check plan restrictions, provider status and other devices using the connection. One low result does not prove throttling."] },
      { id: "heavy-users", h: "What should heavy users (several hundred GB a month) look for?", p: ["Compare plans by cost per month at your real usage, not by headline price. Fibre or Starlink can suit heavy use where available. On mobile plans, check whether streaming, downloads or tethering are restricted."] },
      { id: "total-cost", h: "Compare the first payment, renewal and cost of staying online", p: ["Keep three figures separate: the first payment (subscription plus setup and hardware), the recurring renewal, and any additional equipment needed for WiFi coverage or power cuts. The dated ipNX table lists a separate setup fee; Starlink hardware and installation are separate from its subscription. MTN FibreX installation and free-to-use router terms belong to FibreX, not an MTN SIM-router plan.", "Compare like-for-like billing periods. A 30-day renewal and a calendar-month subscription are not identical over a full year. For a budget covering a chosen number of renewals, use: subscription × renewals + one-off charges + separately quoted equipment and installation. Do not treat a camera, router or Starlink hardware purchase as including a provider subscription."], list: ["Confirm address coverage and installation timing before paying", "Ask for the final first-payment total and any taxes or activation charges", "Check ownership or return conditions for provider-supplied equipment", "Budget backup for every required device, including a fibre ONT or Starlink kit", "For work-critical use, price a separate backup connection rather than assuming unlimited means uninterrupted"] },
      { id: "dates", h: "How current are these prices?", p: ["The prices below were checked on the providers' official pages on 19 October 2026. Tariffs change, and coverage must be confirmed for your address, so check the provider's page and final order total on the day you buy. Airtel and FiberOne prices are not listed because we could not verify them on their official pages."] },
    ],
    tariffs: [
      { caption: "MTN FibreX home plans", verified: "2026-10-19", note: "MTN states FibreX has unlimited data without a fair-use policy. Free installation and free-to-use router, subject to MTN's terms. These are FibreX fibre tariffs, not MTN SIM-router plans. Coverage must be confirmed for your address.", source: { label: "MTN Nigeria: FibreX", url: "https://www.mtn.ng/broadband/fibrex/" }, head: ["Plan", "Advertised speed", "Subscription", "Billing period"], rows: [
        ["FibreX Basic", "50 Mbps", "₦30,000", "30 days"], ["FibreX Standard", "100 Mbps", "₦45,000", "30 days"], ["FibreX Advanced", "200 Mbps", "₦70,000", "30 days"], ["FibreX Premium", "300 Mbps", "₦100,000", "30 days"], ["FibreX Prestige", "1 Gbps", "₦200,000", "30 days"] ] },
      { caption: "ipNX residential unlimited plans", verified: "2026-10-19", note: "ipNX describes these residential plans as having no data cap or throttling. Published setup fee ₦55,900. Confirm address coverage and the final order total with ipNX.", source: { label: "ipNX Nigeria: home broadband plans", url: "https://www.ipnxnigeria.ng/home-broadband-plans/" }, head: ["Plan", "Advertised speed", "Subscription", "Billing period"], rows: [
        ["Bronze Unlimited", "20 Mbps", "₦22,253", "Monthly"], ["Silver Unlimited", "30 Mbps", "₦29,475", "Monthly"], ["Gold Unlimited", "60 Mbps", "₦39,750", "Monthly"], ["Diamond Unlimited", "100 Mbps", "₦53,925", "Monthly"], ["Platinum Unlimited", "150 Mbps", "₦80,175", "Monthly"], ["Platinum Plus Unlimited", "200 Mbps", "₦106,425", "Monthly"] ] },
      { caption: "Starlink Residential (advertised tariff)", verified: "2026-10-19", note: "Advertised residential tariff, subject to availability at your address — not a guaranteed offer in restricted areas, and not a business Priority tariff. Hardware, activation where applicable and installation are separate.", source: { label: "Starlink Nigeria: service plans", url: "https://starlink.com/ng/service-plans" }, head: ["Plan", "Data", "Subscription", "Billing period"], rows: [
        ["Residential", "Unlimited", "₦57,000", "Monthly"] ] },
    ],
    products: [
      { slug: "tp-link-archer-nx200", why: "Unlocked 5G router, so you can switch to the best plan on another network" },
      { slug: "hexanet-4g-router-a12", why: "4G router for addresses without 5G" },
      { slug: "starlink-gen-3-standard-kit", why: "Option where mobile signal is weak" },
    ],
    faqs: [
      { q: "Why is my unlimited plan slow in the evening?", a: "Evening is peak time on most networks, and some plans reduce speed after a fair-use threshold. Check your plan terms and test at different times." },
      { q: "Does an unlocked router help with unlimited plans?", a: "It lets you move your SIM to another network's plan if it is better value at your address, provided the router supports that network's bands." },
      { q: "Is fibre truly unlimited?", a: "It depends on the plan. MTN FibreX and the ipNX residential plans listed above are advertised without data caps; other providers may apply fair-use terms. Check the specific plan." },
      { q: "Can I buy a 5G router and use the FibreX prices listed here?", a: "No. Those prices are for MTN FibreX fibre service at a connected address, not a mobile SIM subscription. A 5G router needs a compatible SIM plan; a fibre service uses the provider's installed connection and equipment." },
      { q: "Will unlimited internet keep working during a power cut?", a: "Not automatically. Your router and any required ONT, PoE equipment or Starlink kit need suitable backup power, and the provider's network must still be operating. Unlimited refers to the plan's data terms, not guaranteed uptime." },
    ],
    sources: [{ label: "MTN Nigeria: FibreX", url: "https://www.mtn.ng/broadband/fibrex/" }, { label: "ipNX Nigeria: home broadband plans", url: "https://www.ipnxnigeria.ng/home-broadband-plans/" }, { label: "Starlink Nigeria: service plans", url: "https://starlink.com/ng/service-plans" }, MTN, AIRTEL, NCC, SPEED],
    related: [{ label: "Working from home internet", to: "/guides/best-internet-for-working-from-home-nigeria" }, { label: "Starlink vs fibre vs 5G", to: "/guides/starlink-vs-mtn-fibrex-vs-5g-nigeria" }, { label: "4G routers", to: "/4g-routers" }],
    author: "WiFi Store editorial team", review: { by: "Onose Paul", role: "Project Manager", on: "2026-10-19" }, published: "2026-10-19", updated: "2026-11-03",
    next: { label: "Get help choosing a plan and router", message: "Hello WiFi Store, I read \"Unlimited internet in Nigeria\" and want help choosing a plan and router. My area, current connection, monthly budget and main use are:", enquiry: "unlimited-internet" },
  },
  {
    slug: "best-router-for-mtn-5g", rank: 5, upgrades: true,
    keywords: "mtn vs airtel 5g router; best router for mtn",
    seoTitle: "MTN vs Airtel 5G Router: Test Your Location Before Buying | WiFi Store",
    description: "Which 5G network works better at your address? How to test MTN and Airtel 5G side by side, what to check in a router, and locked vs unlocked routers.",
    h1: "MTN vs Airtel 5G router: test your location before buying",
    answer: "Neither network is better everywhere: 5G performance changes street by street and hour by hour. Test MTN and Airtel at the same spot, at the same time, on download, upload and response time, including evening hours. Then buy an unlocked 5G router that supports the bands your chosen network uses, so you can switch if coverage changes.",
    table: { caption: "Locked network router vs unlocked 5G router", head: ["", "Network-branded router", "Unlocked 5G router"], rows: [
      ["SIM networks", "Usually that network only", "Any network whose bands it supports"],
      ["Switching provider", "Needs a new router", "Swap the SIM"],
      ["Typical buyer", "Already sure of one network", "Wants to test or keep options open"],
      ["Check before buying", "Lock status in writing", "Supported 5G and 4G bands"],
    ] },
    sections: [
      { id: "test", h: "Which network works better at my exact address?", p: ["Only a test at your address can tell you. Put an MTN and an Airtel SIM in 5G phones, stand where the router will sit, and run the WiFi Store speed test on each at the same time. Repeat in the morning and evening on at least two days."], list: ["Record download, upload and response time", "Note whether the phone shows 5G or falls back to 4G", "Test near a window facing outside, where routers perform best"] },
      { id: "network-vs-router", h: "Is the network or the router the problem?", p: ["Network performance and router features are separate. A better router cannot create signal that is not there. Fix the network choice first, then choose a router for its WiFi coverage, ports and antenna options."] },
      { id: "bands", h: "What should I check in the router's specifications?", p: ["Check the router lists the 5G bands your network uses and supports 4G fallback where 5G is weak. Confirm it has a SIM slot (some 5G-branded products are WiFi routers with no SIM slot). External antenna ports help where signal is weak."] },
      { id: "wifi-vs-5g", h: "Is a 5 GHz WiFi router a 5G router?", p: ["No. 5 GHz is a WiFi band inside your home. A 5G router has a SIM slot and connects to the 5G mobile network."] },
    ],
    products: [
      { slug: "tp-link-archer-nx200", why: "Unlocked 5G router with SIM slot" },
      { slug: "zte-mc888-5g-router", why: "5G indoor router with SIM slot" },
      { slug: "huawei-5g-cpe-pro-5", why: "5G router for heavier home use" },
      { slug: "mikrotik-chateau-5g", why: "5G router with advanced configuration options" },
    ],
    faqs: [
      { q: "Will an MTN 5G router work with an Airtel SIM?", a: "Only if it is unlocked and supports Airtel's bands. Network-branded routers are often locked; ask for the lock status before buying." },
      { q: "Will a 5G router work where there is only 4G?", a: "Most 5G routers fall back to 4G. Check the specifications list 4G bands for your network." },
      { q: "Where should I place a 5G router?", a: "Near a window facing outside, raised off the floor, away from thick walls. Test a few spots and keep the best one." },
    ],
    sources: [MTN, AIRTEL, TPL_NX200, SPEED],
    related: [{ label: "5G routers", to: "/5g-routers" }, { label: "Choosing a 4G router", to: "/guides/best-4g-router-in-nigeria" }, { label: "Working from home internet", to: "/guides/best-internet-for-working-from-home-nigeria" }],
    author: "WiFi Store editorial team", review: { by: "Onose Paul", role: "Project Manager", on: "2026-10-19" }, published: "2026-09-27", updated: "2026-10-19",
    next: { label: "Request a signal check", message: "Hello WiFi Store, I read \"MTN vs Airtel 5G router\" and want a signal check before buying.", enquiry: "5g-signal-survey" },
  },
  ...upgradedGuides,
];

export const guideDocBySlug = (s: string) => guideDocs.find((g) => g.slug === s);
export const isGuideIndexable = (g: GuideDoc) => !!g.review?.by && !!g.review.on && g.sources.length > 0;

/** Guide plan URL map: rank, guide, keyword cluster, destination and status. */
export const guideUrlMap = [
  ...guideDocs.map((g) => ({ rank: g.rank, guide: g.h1, keywords: g.keywords, destination: `/guides/${g.slug}`, action: g.upgrades ? "Upgrade existing guide (URL kept)" : "New guide", status: isGuideIndexable(g) ? "Published" : "Awaiting technical review" })),
  { rank: 4, guide: "How to extend Starlink Wi-Fi across a duplex, compound or another building", keywords: "extend starlink wifi; starlink wifi extender", destination: "/solutions/starlink-wifi-extension", action: "Upgrade existing solution page", status: "Published" },
];
