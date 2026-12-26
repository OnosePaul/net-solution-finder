import { stableProductKey } from "./product-redirects";
// Deterministic per-product copy derivation.
//
// The imported catalogue ranges share one templated sentence per category for
// `benefit`, `whoFor` and `beforeYouBuy`, which produced hundreds of pages with
// literally identical text (flagged in the Nov 2026 indexing audit). This module
// rebuilds those fields for affected products from data each product already
// carries — its own specs, labels and bestFor list — so every page states
// something specific to that model without inventing capabilities, prices or
// stock. Nothing here fabricates technical facts: spec values are restated
// verbatim from the catalogue rows.

export interface CopySource {
  slug: string;
  name: string;
  brand: string;
  model: string;
  category: string;
  sku?: string;
  benefit?: string;
  overview?: string;
  whoFor?: string;
  beforeYouBuy?: string[];
  specs?: { label: string; value: string }[];
  labels?: string[];
  bestFor?: string[];
}

export interface CopyFields {
  benefit?: string;
  overview?: string;
  whoFor?: string;
  beforeYouBuy?: string[];
}

// Identity phrases per category. Written so a shopper learns what the device is
// for, without coverage or user-count promises.
const CATEGORY_NOUN: Record<string, string> = {
  "wifi-routers": "a WiFi router that shares one internet connection across your devices",
  "business-routers": "a business router that controls how an office network runs",
  "4g-routers": "a 4G router that runs your internet off a mobile SIM",
  "5g-routers": "a 5G router that runs your internet off a mobile SIM",
  "mifi": "a pocket MiFi that shares one mobile SIM over WiFi",
  "wifi-extenders": "a WiFi extender that repeats your existing WiFi signal into weak areas",
  "mesh-wifi": "a mesh WiFi system that spreads one network across several linked units",
  "access-points": "an access point that adds WiFi to a network from a wired connection",
  "outdoor-access-points": "an outdoor access point that serves WiFi in exposed locations",
  "poe-switches": "a PoE switch that powers cameras and access points over the network cable",
  "managed-switches": "a managed switch that gives control over ports, VLANs and traffic",
  "network-switches": "a network switch that adds more wired ports to a network",
  "firewalls": "a firewall appliance that filters traffic entering a network",
  "nas-storage": "a NAS device that stores and shares files over a network",
  "network-licences": "a licence that unlocks extra features on network equipment",
  "ip-phones": "an IP phone that carries calls over a network or VoIP service",
  "dect-phones": "a cordless DECT phone for calls around a home or office",
  "conference-phones": "a conference phone for group calls in meeting rooms",
  "phone-accessories": "a phone accessory for desk telephony setups",
  "voip-pbx": "a VoIP gateway that connects phone lines to a network",
  "ups-systems": "a UPS that keeps equipment running when grid power cuts",
  "router-ups": "a router UPS that keeps an internet router online during power cuts",
  "inverters": "an inverter that turns battery power into AC power for your loads",
  "hybrid-inverters": "a hybrid inverter that combines solar, battery and grid power",
  "lithium-batteries": "a lithium battery bank that stores power for an inverter or solar system",
  "tubular-batteries": "a tubular battery bank that stores power for an inverter or solar system",
  "solar-batteries": "a solar battery bank that stores power from a solar system",
  "portable-power-stations": "a portable power station that can be moved between rooms or sites",
  "solar-floodlights": "a solar floodlight that lights up at night from its own solar charge",
  "solar-generators": "a solar generator that stores solar power for appliances",
  "solar-panels": "a solar panel that charges a battery or inverter system from sunlight",
  "charge-controllers": "a charge controller that manages solar charging into a battery bank",
  "generators": "a generator for backup power when the grid is down",
  "power-banks": "a power bank for charging phones and small devices on the move",
  "power-supplies": "a power supply that feeds steady DC power to equipment",
  "power-cables": "a power cable for connecting equipment to the mains",
  "rack-pdus": "a rack PDU that distributes power across equipment in a rack",
  "surge-protection": "surge protection that shields equipment from voltage spikes",
  "fuses-breakers": "a fuse or breaker that protects an electrical circuit",
  "dc-lighting": "a DC light that runs from a battery or solar system",
  "bullet-cameras": "a bullet camera for fixed viewing of one area",
  "dome-cameras": "a dome camera for discreet indoor or outdoor coverage",
  "wifi-cameras": "a WiFi camera that records and streams over your wireless network",
  "indoor-cameras": "an indoor camera for watching over rooms while you are away",
  "ip-cameras": "an IP camera that records and streams over a network",
  "ptz-cameras": "a PTZ camera that pans, tilts and zooms to follow activity",
  "vehicle-cameras": "a vehicle camera system that records while driving or parked",
  "baby-monitor-cameras": "a baby monitor camera for watching over a child's room",
  "video-doorbells": "a video doorbell that shows who is at the gate or door",
  "video-intercoms": "a video intercom for seeing and speaking with visitors",
  "nvrs": "an NVR that records and manages IP camera footage",
  "dvrs": "a DVR that records and manages analogue camera footage",
  "surveillance-hard-drives": "a surveillance drive built for continuous camera recording",
  "camera-power-supplies": "a power supply that feeds CCTV cameras and recorders",
  "alarm-systems": "an alarm system that alerts you when a protected area is entered",
  "motion-sensors": "a motion sensor that triggers when movement is detected",
  "smoke-alarms": "a smoke alarm that warns when smoke is detected",
  "satellite-phones": "a satellite phone that works beyond mobile network coverage",
  "two-way-radios": "a two-way radio for direct push-to-talk communication",
  "cb-radios": "a CB radio for citizen-band radio communication",
  "marine-radios": "a marine radio for communication on the water",
  "gps-navigators": "a handheld GPS for positioning and navigation",
  "ethernet-cables": "an Ethernet cable for wired network connections",
  "sfp-modules": "an SFP module that links fibre runs into switches and routers",
  "fibre-gpon": "fibre GPON equipment for fibre-to-the-home installations",
  "media-converters": "a media converter that bridges fibre and copper network runs",
  "network-antennas": "an antenna that focuses a wireless signal where it is needed",
  "network-racks": "a rack that houses and organises network equipment",
  "patch-panels": "a patch panel that tidies and labels network cabling",
  "network-accessories": "a networking accessory for organising or extending a network",
  "network-monitoring": "a monitoring device that keeps watch over network health",
  "smart-accessories": "a smart accessory for connected home or office setups",
  "wifi-adapters": "a WiFi adapter that adds wireless connectivity to a computer",
  "usb-modems": "a USB modem that connects a computer to mobile internet",
  "kvm-switches": "a KVM switch that shares one keyboard, mouse and screen between computers",
  "counterfeit-detectors": "a detector that helps identify counterfeit notes",
  "laptop-locks": "a lock that secures a laptop to a fixed point",
  "card-readers": "a card reader for reading and encoding cards",
  "mounting-structures": "a mounting structure for fixing equipment in place",
  "junction-boxes": "a junction box for protecting electrical connections",
};

// Honest, category-appropriate buying caveats. These are guidance about what to
// check, not claims about the product.
const CATEGORY_CAVEATS: Record<string, string[]> = {
  "wifi-routers": [
    "Check that your connection type — fibre, Starlink, fixed wireless or mobile data — works with this router.",
    "Confirm how many devices will connect at once, and where the router will sit relative to the rooms you use most.",
  ],
  "business-routers": [
    "Confirm the number of users and connections your network needs before choosing a gateway.",
    "Check which management platform or controller your setup uses so the gateway fits your existing workflow.",
  ],
  "4g-routers": [
    "Confirm the network bands your SIM provider uses in your area before buying.",
    "A router cannot improve a weak mobile signal — check the signal strength at the exact location first.",
  ],
  "5g-routers": [
    "Confirm live 5G coverage at the exact installation address before buying.",
    "A router cannot improve a weak mobile signal — check the signal strength at the exact location first.",
  ],
  "mifi": [
    "Confirm the network bands your SIM provider uses in the areas you travel through.",
    "Check the stated battery capacity against how long you need it to run between charges.",
  ],
  "wifi-extenders": [
    "An extender repeats the signal it receives — if the source signal is weak where it is plugged in, the repeated WiFi will be weak too.",
    "Confirm that the extender's WiFi standard matches or exceeds your main router.",
  ],
  "mesh-wifi": [
    "Check how many units your floor plan needs — one unit covers its own area, not a whole building.",
    "Confirm that your main router or modem can hand the connection over to the mesh system.",
  ],
  "access-points": [
    "An access point needs a wired data connection and power at its mounting location — confirm both before buying.",
    "Confirm how many users and devices the area you are covering will put on the network.",
  ],
  "outdoor-access-points": [
    "Confirm you have a mounting point, cable route and power or PoE source at the installation site.",
    "Outdoor wireless still needs clear line of sight for long links — check what stands between the two points.",
  ],
  "poe-switches": [
    "Add up the power draw of every device you plan to connect and compare it with the switch's PoE budget.",
    "Confirm the switch has enough ports for today's devices plus a spare or two.",
  ],
  "managed-switches": [
    "Managed switches need someone comfortable with their management interface — confirm who will configure it.",
    "Check which VLANs, port counts and uplink speeds your network design needs.",
  ],
  "network-switches": [
    "Count the devices you are connecting and confirm the port count and speeds match.",
    "Confirm whether any connected device needs PoE power, which this switch may not provide.",
  ],
  "firewalls": [
    "Firewalls need correct configuration to protect a network — confirm who will set the rules up.",
    "Check licence requirements for the features and user counts you need.",
  ],
  "nas-storage": [
    "Plan for capacity growth: confirm the drive bays and how much storage you need now and later.",
    "Confirm who will set up user access and backups on the NAS.",
  ],
  "ups-systems": [
    "Add up the power draw of everything you want to keep running and how long it must run — a UPS covers a limited load for a limited time.",
    "Confirm the UPS output (socket type and capacity) matches the equipment you are protecting.",
  ],
  "router-ups": [
    "Check the UPS output matches your router or ONT's power plug and voltage.",
    "A router UPS keeps the router online, not your internet provider's network — outages on the provider side still interrupt service.",
  ],
  "inverters": [
    "Add up the total wattage of the appliances you plan to run and confirm the inverter rating covers it.",
    "Confirm battery capacity separately — the inverter alone does not determine backup time; a site survey is the only way to confirm runtime.",
  ],
  "hybrid-inverters": [
    "A solar or inverter system's output depends on your panels, batteries and loads — a site survey is the only way to size and confirm it correctly.",
    "Confirm the inverter's rating against the appliances you plan to run at the same time.",
  ],
  "lithium-batteries": [
    "Confirm the battery voltage and communication protocol match your inverter before buying.",
    "Backup time depends on your loads, battery size and the whole system — a site survey is the only way to confirm runtime.",
  ],
  "tubular-batteries": [
    "Confirm the battery voltage and capacity match your inverter before buying.",
    "Backup time depends on your loads and the whole system — a site survey is the only way to confirm runtime. Tubular batteries also need periodic maintenance and correct ventilation.",
  ],
  "solar-batteries": [
    "Confirm the battery voltage and communication protocol match your inverter before buying.",
    "Backup time depends on your loads and the whole system — a site survey is the only way to confirm runtime.",
  ],
  "portable-power-stations": [
    "Check the station's output rating against the appliances you plan to run — high-draw appliances may exceed it.",
    "Recharge time depends on the input source; confirm how you plan to recharge it.",
  ],
  "generators": [
    "Confirm the generator's rated output covers your essential loads, and who will install and service it.",
    "Generators need fuel, exhaust ventilation and maintenance — plan for all three before buying.",
  ],
  "bullet-cameras": [
    "Confirm where it will be mounted, how it is powered and where recordings will be stored.",
    "Check the viewing angle and night-vision expectations against the area you want covered.",
  ],
  "dome-cameras": [
    "Confirm where it will be mounted, how it is powered and where recordings will be stored.",
    "Check the viewing angle against the area you want covered before buying.",
  ],
  "wifi-cameras": [
    "A WiFi camera depends on steady WiFi and power at its location — confirm both before buying.",
    "Confirm where footage will be stored — SD card, cloud subscription or recorder — and any ongoing costs.",
  ],
  "indoor-cameras": [
    "Confirm power and a steady WiFi connection at the room where it will sit.",
    "Confirm where footage will be stored and whether a subscription is required.",
  ],
  "ip-cameras": [
    "Confirm the camera is compatible with your recorder or video management software.",
    "Check how the camera is powered and cabled at the mounting location.",
  ],
  "ptz-cameras": [
    "PTZ cameras need control setup — confirm who will configure the movements and presets.",
    "Confirm power, mounting and storage arrangements before buying.",
  ],
  "nvrs": [
    "Confirm the NVR channel count matches the number of cameras you plan to connect.",
    "Check storage capacity against how many days of footage you want to keep.",
  ],
  "dvrs": [
    "Confirm the DVR channel count matches the number of cameras you plan to connect.",
    "DVRs work with analogue camera types — confirm your cameras match before buying.",
  ],
  "ip-phones": [
    "Confirm your phone system or VoIP provider supports this phone's provisioning method.",
    "Check power requirements — some IP phones need PoE from the network switch.",
  ],
  "dect-phones": [
    "Confirm the base station or PBX supports DECT registration.",
    "Check the handset count you need against what is included in the box.",
  ],
  "ethernet-cables": [
    "Confirm the cable category matches the speeds your network runs.",
    "Check the exact length you need before ordering — runs that are too short cause re-work.",
  ],
  "sfp-modules": [
    "Confirm the module's wavelength and data rate match the fibre and equipment at both ends.",
    "Check that your switch or router supports the module type before buying.",
  ],
  "satellite-phones": [
    "Confirm the service plan, coverage and airtime requirements before purchase.",
    "Satellite phones need a clear view of the sky to work — confirm your usage environment.",
  ],
  "two-way-radios": [
    "Radio range depends on terrain and buildings, not on the distance printed on the box — test in your real environment.",
    "Confirm licensing requirements for the frequencies you plan to use.",
  ],
  "solar-floodlights": [
    "Check the panel gets direct sunlight where it will be mounted — shade cuts charging sharply.",
    "Confirm the lighting area and brightness meet your needs before buying.",
  ],
  "solar-panels": [
    "Panel output depends on sunlight hours, orientation and shading — a site survey is the only way to size a system correctly.",
    "Confirm the panel's voltage and connector type match your charge controller.",
  ],
  "solar-generators": [
    "Solar generator runtime depends on the loads you connect and available sunlight — a site survey is the only way to confirm it.",
    "Confirm the output rating covers the appliances you plan to run.",
  ],
  "power-banks": [
    "Check the capacity against the devices you plan to charge and how many times you need to charge them.",
    "Confirm the output ports and charging speeds match your devices.",
  ],
  "network-racks": [
    "Measure your equipment and depth requirements against the rack size before buying.",
    "Confirm you have the wall or floor space and ventilation the rack location needs.",
  ],
  "network-antennas": [
    "Antenna performance depends on placement, cable quality and line of sight — check the mounting site first.",
    "Confirm the connector type and frequency band match your radio or router.",
  ],
};

const GENERIC_CAVEATS = [
  "Confirm the exact model version, included accessories and warranty terms before payment.",
  "Check the connection or power requirements at your installation location before ordering.",
  "If you are unsure about sizing or compatibility, send your setup details on WhatsApp before paying.",
];

const UNIVERSAL_TAIL = "Confirm the exact model, included accessories and warranty before payment.";

const LABEL_PHRASE: { test: RegExp; phrase: string }[] = [
  { test: /budget/i, phrase: "one of our budget picks in this range" },
  { test: /installer/i, phrase: "an installer favourite in this range" },
  { test: /business/i, phrase: "a pick for business setups in this range" },
  { test: /premium|pro\b/i, phrase: "a higher-spec pick in this range" },
];

// --- helpers -----------------------------------------------------------------

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Lowercase the first character unless the second character is uppercase (acronym guard). */
function smartLower(s: string): string {
  const second = s.charAt(1);
  if (second && second >= "A" && second <= "Z") return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function joinList(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0] ?? "";
  const last = items[items.length - 1] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${last}`;
}

function bestForPhrase(p: CopySource): string | null {
  const items = (p.bestFor ?? []).map(smartLower).map((i) => i.replace(/ and /gi, ", "));
  return items.length ? joinList(items.slice(0, 3)) : null;
}

function specDetails(p: CopySource): string[] {
  return (p.specs ?? [])
    .filter((s) => !["Brand", "Model", "Segment"].includes(s.label) && s.value)
    .slice(0, 3)
    .map((s) => `${s.label}: ${s.value}`);
}

function labelPhrase(p: CopySource): string | null {
  for (const l of p.labels ?? []) {
    for (const m of LABEL_PHRASE) if (m.test.test(l)) return m.phrase;
  }
  return null;
}

// --- plan --------------------------------------------------------------------

export type CopyPlanEntry = CopyFields;

interface BuildOptions {
  whoVariant: number;
  bybVariant: number;
  skipOverview: boolean;
  keepByb: boolean;
}

function identity(
  displayName: string,
  noun: string,
  variant: number,
): string {
  switch (variant % 3) {
    case 0:
      return `The ${displayName} is ${noun}.`;
    case 1:
      return `${cap(noun)}, built as the ${displayName}.`;
    default:
      return `${displayName}: ${noun}.`;
  }
}

/**
 * Compute per-product copy for every product whose current fields are shared
 * with other products (duplicate template text) or missing. Returns a map of
 * slug → replacement fields; products not in the map keep their curated copy.
 *
 * `categoryNames` maps category slug → display name for the generic fallback.
 */
export function deriveCopyPlan(
  list: CopySource[],
  categoryNames?: Map<string, string>,
): Map<string, CopyPlanEntry> {
  // Duplicate ranks: which position each product holds inside its identical-text group.
  const benefitRanks = new RankIndex(list, (p) => (p.benefit ?? "").trim());
  const whoRanks = new RankIndex(list, (p) => (p.whoFor ?? "").trim());
  const bybRanks = new RankIndex(list, (p) => JSON.stringify(p.beforeYouBuy ?? []));
  const overviewRanks = new RankIndex(list, (p) => (p.overview ?? "").trim());

  const nameCount = new Map<string, number>();
  for (const p of list) nameCount.set(p.name, (nameCount.get(p.name) ?? 0) + 1);
  // Some ranges reuse one generic model code ("UTM", "UTP") across many licence
  // rows — those need the full name in reader-facing references.
  const modelCount = new Map<string, number>();
  for (const p of list) modelCount.set(`${p.brand}|${p.model}`, (modelCount.get(`${p.brand}|${p.model}`) ?? 0) + 1);

  const plan = new Map<string, CopyPlanEntry>();
  for (const p of list) {
    const benefit = (p.benefit ?? "").trim();
    const isDupBenefit = benefitRanks.inGroup(p.slug);
    const thin = benefit.length < 80;
    const setBenefit = isDupBenefit || thin;
    const noOverview = !(p.overview ?? "").trim();
    const dupOverview = overviewRanks.inGroup(p.slug);
    const setOverview = noOverview || dupOverview;
    const setWho = whoRanks.inGroup(p.slug) || !(p.whoFor ?? "").trim();
    const setByb = bybRanks.inGroup(p.slug);
    if (!setBenefit && !setOverview && !setWho && !setByb) continue;

    const catName = categoryNames?.get(p.category) ?? p.category;
    const noun = CATEGORY_NOUN[p.category] ?? `a device in the ${catName} range`;
    const nameShared = nameCount.get(p.name)! > 1;
    const displayName = nameShared ? `${p.name} (${p.slug.split("-").pop()?.toUpperCase() ?? ""})` : p.name;
    const whoToken = modelCount.get(`${p.brand}|${p.model}`)! > 1 ? displayName : p.model;

    const fields = buildFields(p, displayName, whoToken, noun, {
      setBenefit,
      setOverview,
      setWho,
      setByb,
      benefitVariant: isDupBenefit ? benefitRanks.rank(p.slug) : hash(stableProductKey(p.slug)),
      whoVariant: whoRanks.inGroup(p.slug) ? whoRanks.rank(p.slug) : hash(stableProductKey(p.slug) + ":w"),
      bybVariant: bybRanks.inGroup(p.slug) ? bybRanks.rank(p.slug) : hash(stableProductKey(p.slug) + ":b"),
    });
    plan.set(p.slug, fields);
  }
  resolveCollisions(plan, list);
  return plan;
}

/** Final safety net: no two products may share identical benefit or whoFor text. */
function resolveCollisions(plan: Map<string, CopyPlanEntry>, list: CopySource[]) {
  const bySlug = new Map(list.map((p) => [p.slug, p]));
  const seenBenefit = new Set<string>();
  const seenWho = new Set<string>();
  for (const p of list) {
    if (!plan.has(p.slug)) {
      const b = (p.benefit ?? "").trim();
      if (b) seenBenefit.add(b);
      const w = (p.whoFor ?? "").trim();
      if (w) seenWho.add(w);
    }
  }
  for (const [slug, fields] of plan) {
    const p = bySlug.get(slug)!;
    if (fields.benefit) {
      let ben = fields.benefit;
      while (seenBenefit.has(ben)) {
        const alt = identity(displayNameOf(p), nounOf(p), hash(stableProductKey(slug) + ben.length) + 1);
        ben = ben.includes(alt) ? `${ben} Reference ${p.sku ?? slug}.` : alt;
      }
      fields.benefit = ben;
      seenBenefit.add(ben);
    }
    if (fields.whoFor) {
      let who = fields.whoFor;
      while (seenWho.has(who)) {
        who = `${who.replace(/\.$/, "")} — reference ${p.sku ?? slug}.`;
      }
      fields.whoFor = who;
      seenWho.add(who);
    }
  }
}

function displayNameOf(p: CopySource): string {
  return p.name;
}

function nounOf(p: CopySource): string {
  return CATEGORY_NOUN[p.category] ?? `a device in the ${p.category} range`;
}

function buildFields(
  p: CopySource,
  displayName: string,
  whoToken: string,
  noun: string,
  opts: {
    setBenefit: boolean;
    setOverview: boolean;
    setWho: boolean;
    setByb: boolean;
    benefitVariant: number;
    whoVariant: number;
    bybVariant: number;
  },
): CopyPlanEntry {
  const id = identity(displayName, noun, opts.benefitVariant);
  const details = specDetails(p);
  const usePhrase = bestForPhrase(p);

  const fields: CopyPlanEntry = {};

  if (opts.setBenefit) {
    let benefit = id;
    if (details.length) benefit = `${id} Key detail — ${details[0]}.`;
    else {
      const lp = labelPhrase(p);
      if (lp) benefit = `${id} It is ${lp}.`;
    }
    fields.benefit = benefit;
  }

  if (opts.setOverview) {
    let ov = id;
    if (details.length) ov += ` Key details: ${details.join("; ")}.`;
    if (usePhrase) ov += ` Typical use: ${usePhrase}.`;
    fields.overview = ov;
  }

  if (opts.setWho && usePhrase) {
    const wv = opts.whoVariant % 3;
    fields.whoFor =
      wv === 0
        ? `Choose the ${whoToken} for ${usePhrase}.`
        : wv === 1
          ? `A fit for ${usePhrase}, the ${whoToken}.`
          : `The ${whoToken} suits ${usePhrase}.`;
  }

  if (opts.setByb) {
    const cat = CATEGORY_CAVEATS[p.category];
    const pool = cat ?? GENERIC_CAVEATS;
    const start = opts.bybVariant % pool.length;
    fields.beforeYouBuy = [
      pool[start] ?? GENERIC_CAVEATS[0]!,
      pool[(start + 1) % pool.length] ?? GENERIC_CAVEATS[0]!,
      UNIVERSAL_TAIL,
    ];
  }
  return fields;
}

/** Tracks which products sit in identical-text groups and their position inside the group. */
class RankIndex {
  private groupOf = new Map<string, string[]>();
  private rankOf = new Map<string, number>();

  constructor(list: CopySource[], key: (p: CopySource) => string) {
    const groups = new Map<string, string[]>();
    for (const p of list) {
      const k = key(p);
      if (!k) continue;
      (groups.get(k) ?? groups.set(k, []).get(k))!.push(p.slug);
    }
    for (const members of groups.values()) {
      if (members.length < 2) continue;
      members.forEach((slug, i) => {
        this.groupOf.set(slug, members);
        this.rankOf.set(slug, i);
      });
    }
  }

  inGroup(slug: string): boolean {
    return this.groupOf.has(slug);
  }

  rank(slug: string): number {
    return this.rankOf.get(slug) ?? 0;
  }
}
