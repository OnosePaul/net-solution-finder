import type { IconKey, Product, ProductLabel } from "./catalog";
import { powerRows } from "./power-catalogue";
import { solarRows } from "./solar-catalogue";
import type { NetworkingRow } from "./networking-catalogue";

const DELIVERY = "Delivery timing and supplier availability are confirmed on WhatsApp before payment.";
const CONFIRM = "Exact model version, included accessories, warranty and current availability are confirmed before payment.";
const SIZING = "Size backup power on your real load in watts, not on the product name.";

type Template = {
  icon: IconKey; kind: string; benefit: string; problem: string; who: string;
  best: string[]; notFor: string[]; before: string[]; installation: Product["installation"];
  tags: string[]; labels?: ProductLabel[]; users: string; coverage: string; backup: string; voltage: string;
};

const templates: Record<string, Template> = {
  "ups-systems": {
    icon: "power", kind: "uninterruptible power supply (UPS)",
    benefit: "Holds connected equipment on for a short period when mains power drops, so it can keep working or shut down safely.",
    problem: "Outages and voltage dips interrupt work and can damage equipment mid-task.",
    who: "Offices, shops, comms rooms and anyone running computers, routers or recorders.",
    best: ["Computers, routers and recorders", "Short outages and safe shutdown"],
    notFor: ["Running heavy appliances", "Long outages — a UPS is measured in minutes, not hours"],
    before: [
      "Add up the watts of everything you will plug in and keep well under the unit's stated watt rating.",
      "Runtime falls sharply as load rises and shortens as batteries age; batteries are consumables.",
      "Check the outlet type (IEC or local socket), voltage and whether the model is rated for your mains supply.",
      SIZING,
    ],
    installation: "optional", tags: ["ups", "backup", "indoor"],
    users: "Depends on the equipment connected", coverage: "Protects only what is plugged into it",
    backup: "This is the backup device; runtime depends on load and battery condition",
    voltage: "Confirm mains voltage and socket type for the exact model",
  },
  "inverters": {
    icon: "inverter", kind: "power inverter or inverter/charger",
    benefit: "Converts battery power into mains-style power so equipment can run when the grid is off.",
    problem: "You need longer backup than a UPS provides, or power away from the grid.",
    who: "Homes, offices, workshops and remote sites with a suitable battery bank.",
    best: ["Longer backup with a battery bank", "Off-grid and hybrid systems"],
    notFor: ["Use without correctly sized batteries and cabling", "Loads above the stated continuous rating"],
    before: [
      "Batteries, cabling, protection and mounting are normally purchased separately.",
      "Check continuous watt rating, surge rating, battery voltage and waveform for sensitive electronics.",
      "Electrical connection to a building supply must be done by a qualified electrician.",
      SIZING,
    ],
    installation: "required", tags: ["inverter", "backup", "solar"], labels: ["Requires installation"],
    users: "Depends on the connected load", coverage: "Depends on system design and battery capacity",
    backup: "Requires a matched battery bank to provide backup",
    voltage: "Confirm battery voltage and output voltage before purchase",
  },
  "generators": {
    icon: "power", kind: "generator set",
    benefit: "Supplies power independently of the grid for longer outages.",
    problem: "Mains power is unavailable for hours at a time and batteries alone cannot carry the load.",
    who: "Homes, businesses, sites and facilities with somewhere safe to install and run it.",
    best: ["Extended outages", "Sites without reliable mains power"],
    notFor: ["Indoor or enclosed operation", "Loads above the stated running rating"],
    before: [
      "Never run a generator indoors, in a garage or near windows — exhaust fumes are lethal.",
      "Compare your starting (surge) load, not only the running load, against the set's rating.",
      "Installation, changeover switching, earthing, fuelling and exhaust routing must be done by qualified technicians.",
      "Plan for servicing, fuel supply, noise limits and any local permits before ordering.",
    ],
    installation: "required", tags: ["generator", "backup", "outdoor"], labels: ["Requires installation", "Best for business"],
    users: "Depends on the connected load", coverage: "Depends on the installed distribution and changeover design",
    backup: "This is the backup source; pair with a UPS for equipment that cannot tolerate switchover gaps",
    voltage: "Confirm phase, voltage and frequency for your installation",
  },
  "portable-power-stations": {
    icon: "battery", kind: "portable power station",
    benefit: "Plug-and-play battery backup for phones, laptops, routers and small equipment, with no installation.",
    problem: "You need quiet, fume-free backup you can move between rooms or take to site.",
    who: "Homes, remote workers, small offices and field teams.",
    best: ["Phones, laptops, routers and lights", "Portable and short-term backup"],
    notFor: ["Air conditioners, pumps and other heavy appliances", "Whole-house backup"],
    before: [
      "Check the continuous watt output and the stored capacity in watt-hours against what you plan to run.",
      "Solar charging needs compatible panels and cables, usually sold separately.",
      "Recharge time depends on the charger or panels used, not only the battery size.",
      SIZING,
    ],
    installation: "not needed", tags: ["portable", "backup", "lithium", "solar", "router-load"], labels: ["Portable"],
    users: "Depends on the devices connected", coverage: "Powers only the devices plugged into it",
    backup: "This is the backup device; runtime depends on the load you connect",
    voltage: "Check output sockets and voltage suit your equipment",
  },
  "power-banks": {
    icon: "battery", kind: "power bank",
    benefit: "Pocket battery for keeping phones, MiFi units and small USB devices charged.",
    problem: "Devices run flat while you are away from a socket.",
    who: "Students, commuters, field staff and anyone working through outages.",
    best: ["Phones, MiFi and USB devices", "Travel and daily carry"],
    notFor: ["Laptops or equipment needing mains power unless the model states it"],
    before: [
      "Usable charge is always lower than the printed capacity because of conversion losses.",
      "Check the output watts and cable type your device needs for fast charging.",
    ],
    installation: "not needed", tags: ["portable", "power-bank", "lithium"], labels: ["Portable"],
    users: "One or two devices at a time on most models", coverage: "Charges connected devices only",
    backup: "Suitable only for small USB-powered devices",
    voltage: "USB output — confirm the standard your device supports",
  },
  "rack-pdus": {
    icon: "rack", kind: "rack power distribution unit (PDU)",
    benefit: "Distributes mains power tidily to equipment inside a rack or cabinet.",
    problem: "Rack equipment needs organised, safely rated power outlets.",
    who: "Comms rooms, server cabinets and installers.",
    best: ["Racks and cabinets", "Organised equipment power"],
    notFor: ["Loads above the stated current rating", "Use as surge protection unless stated"],
    before: [
      "Check socket type, current rating, voltage and rack width before ordering.",
      "A PDU distributes power; it does not provide backup.",
    ],
    installation: "recommended", tags: ["rack", "pdu", "indoor"],
    users: "Depends on the rack equipment", coverage: "Rack-mounted equipment only",
    backup: "Feed from a UPS where equipment must stay on",
    voltage: "Confirm voltage and socket standard for your installation",
  },
  "surge-protection": {
    icon: "breaker", kind: "surge protector",
    benefit: "Helps absorb voltage spikes that can damage connected electronics.",
    problem: "Spikes from switching, lightning or unstable supply reach sensitive equipment.",
    who: "Homes, offices and workshops.",
    best: ["Computers, TVs and office equipment"],
    notFor: ["Replacing proper earthing or a UPS", "Guaranteeing protection against a direct lightning strike"],
    before: [
      "Surge protection depends on correct earthing at the property.",
      "Protection components wear with each surge; replace units after a major event.",
    ],
    installation: "optional", tags: ["surge", "protection", "indoor"],
    users: "Depends on connected equipment", coverage: "Protects only connected outlets",
    backup: "Provides no backup power on its own",
    voltage: "Confirm socket type and voltage rating",
  },
  "power-supplies": {
    icon: "power", kind: "power supply or charger",
    benefit: "Supplies the correct voltage and current to a compatible device.",
    problem: "Equipment needs a replacement or additional power source that matches it exactly.",
    who: "IT teams, installers and owners replacing a matching unit.",
    best: ["Replacing a matching unit", "Compatible listed equipment"],
    notFor: ["Devices with a different voltage, polarity or connector"],
    before: [
      "Match voltage, current, polarity and connector to the device — a mismatch can destroy it.",
      "Confirm the device model this unit is listed for before ordering.",
    ],
    installation: "not needed", tags: ["power-supply", "accessory", "indoor"],
    users: "One device", coverage: "Powers the connected device only",
    backup: "Provides no backup during an outage",
    voltage: "Confirm output voltage and polarity against the device label",
  },
  "power-cables": {
    icon: "cable", kind: "power cable or lead",
    benefit: "Connects equipment to power or to a matching socket type.",
    problem: "You need the correct lead, length or plug standard for an installation.",
    who: "Installers, IT teams and facilities staff.",
    best: ["Replacing or extending a matching lead"],
    notFor: ["Loads above the cable's rating", "Permanently daisy-chaining extensions"],
    before: [
      "Confirm connector types at both ends, length and current rating before ordering.",
      "Damaged or under-rated leads are a fire risk; replace rather than repair.",
    ],
    installation: "not needed", tags: ["cable", "accessory"],
    users: "One connection", coverage: "N/A", backup: "Provides no backup power",
    voltage: "Confirm the rating printed on the cable suits your load",
  },
  "ethernet-cables": {
    icon: "cable", kind: "network cable",
    benefit: "Carries a wired network connection between equipment.",
    problem: "Devices need a reliable wired link instead of WiFi.",
    who: "Installers, offices and homes with wired points.",
    best: ["Wired links between equipment"],
    notFor: ["Runs longer than the standard supports"],
    before: ["Confirm category, length and indoor or outdoor rating.", "Keep copper runs within the 100 m standard limit."],
    installation: "optional", tags: ["cable", "ethernet", "accessory"],
    users: "One link per cable", coverage: "N/A", backup: "N/A",
    voltage: "Not applicable",
  },
  "network-tools": {
    icon: "tool", kind: "cable tester",
    benefit: "Checks cabling and connections so faults can be found quickly.",
    problem: "A link is failing and you need to test the cable rather than guess.",
    who: "Installers, IT teams and maintenance staff.",
    best: ["Fault finding and installation checks"],
    notFor: ["Certified structured-cabling test reports unless the model states it"],
    before: ["Confirm which cable types and test functions the model supports.", "Batteries and adapters may be sold separately."],
    installation: "not needed", tags: ["tool", "accessory"],
    users: "One technician", coverage: "N/A", backup: "N/A",
    voltage: "Battery powered — confirm from the model",
  },
  "hybrid-inverters": {
    icon: "inverter", kind: "hybrid solar inverter",
    benefit: "Combines an inverter, battery charger and solar charge controller so panels, batteries and grid power can share one system.",
    problem: "Grid power is unreliable and you want solar to charge the batteries and reduce generator use.",
    who: "Homes, shops and offices planning a solar backup system.",
    best: ["Solar plus battery backup systems", "Homes and small businesses"], notFor: ["Use without a matched battery bank", "Loads above the stated continuous rating"],
    before: ["Match the inverter battery voltage (12V, 24V or 48V) to your battery bank before ordering.", "Check the maximum solar input (PV voltage and watts) against your planned panel string.", "Air conditioners, pumps and motors need surge headroom above their running watts.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician.", "Runtime and system size are confirmed after a site survey; WiFi Store does not guarantee backup hours from the product rating alone."],
    installation: "required", tags: ["inverter", "hybrid", "solar", "backup"], labels: ["Requires installation", "Solar-compatible"],
    users: "Depends on the connected load", coverage: "Depends on system design and battery capacity",
    backup: "Requires batteries; solar charging needs correctly sized panels",
    voltage: "Confirm battery voltage, PV input limits and 230V output for the exact model",
  },
  "lithium-batteries": {
    icon: "battery", kind: "lithium solar battery",
    benefit: "Stores energy for inverter and solar systems with deeper usable discharge and longer cycle life than lead-acid batteries.",
    problem: "Lead-acid batteries wear out quickly under daily outages and need replacing too often.",
    who: "Homes and businesses with a compatible inverter or hybrid system.",
    best: ["Daily backup cycling", "Solar systems that need long battery life"], notFor: ["Inverters that cannot be set for lithium charging", "Mixing with lead-acid batteries"],
    before: ["Battery voltage must match the inverter (12V, 24V or 48V/51.2V).", "Check the inverter supports lithium charge settings or BMS communication with this battery.", "Usable energy is lower than the stated kWh once depth of discharge and inverter losses are counted.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician.", "Runtime and system size are confirmed after a site survey; WiFi Store does not guarantee backup hours from the product rating alone."],
    installation: "required", tags: ["lithium", "battery", "solar", "backup"], labels: ["Requires installation"],
    users: "Depends on the connected load", coverage: "Stores energy only; delivered through a matched inverter",
    backup: "Backup hours depend on load, inverter efficiency and battery health",
    voltage: "Confirm nominal voltage and BMS compatibility with your inverter",
  },
  "tubular-batteries": {
    icon: "battery", kind: "tubular lead-acid battery",
    benefit: "Affordable deep-cycle storage for inverter backup, widely used with home inverters in Nigeria.",
    problem: "You need inverter backup at a lower upfront cost than lithium.",
    who: "Homes and small shops with standard or hybrid inverters.",
    best: ["Budget inverter backup", "Homes with occasional deep outages"], notFor: ["Very frequent deep discharge", "Sealed rooms without ventilation"],
    before: ["Tubular batteries need distilled water top-ups and a ventilated space; they release gas while charging.", "Several 12V batteries are wired together to reach 24V or 48V — buy matched units at the same time.", "Avoid draining below about half capacity regularly to protect battery life.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician.", "Runtime and system size are confirmed after a site survey; WiFi Store does not guarantee backup hours from the product rating alone."],
    installation: "required", tags: ["tubular", "battery", "backup"], labels: ["Requires installation"],
    users: "Depends on the connected load", coverage: "Stores energy only; delivered through an inverter",
    backup: "Backup hours depend on load, battery age and depth of discharge",
    voltage: "12V per battery unless stated; confirm bank voltage",
  },
  "solar-batteries": {
    icon: "battery", kind: "deep-cycle solar battery",
    benefit: "Maintenance-free deep-cycle storage for inverter and solar systems.",
    problem: "You want sealed backup batteries without water top-ups.",
    who: "Homes, offices and solar installations using lead-acid storage.",
    best: ["Maintenance-free inverter backup", "Indoor installations"], notFor: ["Mixing different ages or capacities in one bank", "Very deep daily cycling"],
    before: ["Wire matched 12V batteries in series to reach your inverter voltage; do not mix old and new units.", "Gel and dry-cell batteries need the correct charge profile set on the inverter or controller.", "Avoid regular discharge below about half capacity to protect battery life.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician.", "Runtime and system size are confirmed after a site survey; WiFi Store does not guarantee backup hours from the product rating alone."],
    installation: "required", tags: ["battery", "gel", "solar", "backup"], labels: ["Requires installation"],
    users: "Depends on the connected load", coverage: "Stores energy only; delivered through an inverter",
    backup: "Backup hours depend on load, battery age and depth of discharge",
    voltage: "12V per battery unless stated; confirm bank voltage",
  },
  "solar-panels": {
    icon: "solar", kind: "solar panel",
    benefit: "Generates electricity from sunlight to charge batteries and reduce grid and generator use.",
    problem: "Fuel and grid costs are high and batteries need a daily recharge source.",
    who: "Homes, businesses and sites with unshaded roof or ground space.",
    best: ["Charging battery banks", "Daytime loads"], notFor: ["Shaded roofs", "Connecting straight to appliances without a controller or inverter"],
    before: ["Real output is below the stated watts in heat, haze, dust and partial shade.", "Check the panel voltage and current against your charge controller or inverter PV input limits.", "Mounting structures, solar cable, MC4 connectors and protection are usually bought separately.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician."],
    installation: "required", tags: ["solar", "panel", "outdoor"], labels: ["Requires installation"],
    users: "N/A", coverage: "Output depends on sunlight, orientation and shading",
    backup: "Charges batteries through a controller or hybrid inverter; provides no backup on its own",
    voltage: "Confirm Voc, Vmp and Imp from the panel label for string design",
  },
  "charge-controllers": {
    icon: "solar", kind: "solar charge controller",
    benefit: "Regulates solar panel power so batteries charge safely and are protected from overcharge.",
    problem: "Panels connected without a controller damage batteries and waste solar energy.",
    who: "Solar systems using a standard inverter or DC loads.",
    best: ["Adding solar to a standard inverter", "DC solar systems"], notFor: ["Hybrid inverters that already include a controller", "Panel strings above its PV voltage limit"],
    before: ["Match the amp rating to your panel array current and the battery voltage to your bank.", "Check the maximum PV input voltage before wiring panels in series.", "MPPT controllers harvest more energy than PWM controllers from the same panels.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician."],
    installation: "required", tags: ["solar", "controller", "mppt"], labels: ["Requires installation"],
    users: "N/A", coverage: "N/A",
    backup: "Charges batteries from panels; provides no backup on its own",
    voltage: "Confirm supported battery voltages and maximum PV voltage",
  },
  "solar-generators": {
    icon: "battery", kind: "solar generator (battery and inverter system)",
    benefit: "Packages battery storage and an inverter in one unit for quiet, fume-free backup, rechargeable from solar or the grid.",
    problem: "You want backup without a petrol generator or a full wall-mounted installation.",
    who: "Homes, small offices and shops with light essential loads.",
    best: ["Lights, fans, TV, routers and laptops", "Quiet backup without fuel"], notFor: ["Air conditioners, pumps and heavy appliances unless rated for them", "Whole-house backup"],
    before: ["Compare the continuous watt output and the stored kWh against what you will run.", "Included panels, if any, and recharge times are confirmed for the exact package before payment.", "Advertised kit contents vary between batches — confirm the battery capacity in kWh, not only the watt figure.", "Runtime and system size are confirmed after a site survey; WiFi Store does not guarantee backup hours from the product rating alone."],
    installation: "optional", tags: ["solar", "generator", "battery", "backup"], labels: ["Solar-compatible"],
    users: "Depends on the connected load", coverage: "Powers what is plugged into it",
    backup: "Runtime depends on load and stored capacity",
    voltage: "Confirm 230V output and solar input limits",
  },
  "solar-floodlights": {
    icon: "solar", kind: "solar street or flood light",
    benefit: "Lights compounds, streets and yards from its own panel and battery, with no wiring to mains power.",
    problem: "Outdoor areas are dark during outages and running cable is costly.",
    who: "Estates, compounds, schools, churches and business premises.",
    best: ["Compound, street and yard lighting", "Areas without mains wiring"], notFor: ["Shaded mounting spots", "Indoor use"],
    before: ["Advertised watt figures on solar lights are often marketing ratings; compare panel size, battery capacity and lumens instead.", "Brightness and hours fall after cloudy days; the panel needs direct sun.", "Pole, bracket and mounting height are confirmed before installation.", "Confirm the battery type, remote or sensor modes and warranty for the exact model."],
    installation: "recommended", tags: ["solar", "lighting", "outdoor"], labels: ["Solar-compatible"],
    users: "N/A", coverage: "Lights the area below the fitting only",
    backup: "Runs from its own built-in battery",
    voltage: "Self-contained; no mains connection",
  },
  "solar-inverters": {
    icon: "inverter", kind: "standard inverter",
    benefit: "Converts battery power into 230V mains-style power so equipment runs during outages.",
    problem: "Grid power cuts interrupt home and office equipment.",
    who: "Homes and offices adding battery backup, with or without a separate solar controller.",
    best: ["Grid-charged battery backup", "Homes and small offices"], notFor: ["Solar charging without an added charge controller", "Loads above the stated continuous rating"],
    before: ["A standard (non-hybrid) inverter needs a separate charge controller to use solar panels.", "Match the battery voltage to your battery bank.", "Check continuous and surge ratings against your appliances.", "Connection to a building supply, panels and batteries must be done by a qualified solar installer or electrician.", "Runtime and system size are confirmed after a site survey; WiFi Store does not guarantee backup hours from the product rating alone."],
    installation: "required", tags: ["inverter", "backup"], labels: ["Requires installation"],
    users: "Depends on the connected load", coverage: "Depends on system design and battery capacity",
    backup: "Requires a matched battery bank to provide backup",
    voltage: "Confirm battery voltage and output voltage before purchase",
  },
  "network-accessories": {
    icon: "cable", kind: "power and connectivity accessory",
    benefit: "Adds ports, power or connectivity to compatible equipment.",
    problem: "An existing setup needs a matching accessory to work the way you want.",
    who: "IT teams, offices, installers and home users.",
    best: ["Compatible listed equipment"],
    notFor: ["Use without confirming device compatibility"],
    before: [
      "Confirm the exact device, port type and power requirement this accessory supports.",
      "Some accessories need their own power supply, sold separately.",
    ],
    installation: "optional", tags: ["accessory", "indoor"],
    users: "Depends on the connected equipment", coverage: "N/A",
    backup: "Provides no backup power unless stated",
    voltage: "Confirm from the exact model",
  },
};

const specsFromName = (name: string) => {
  const specs: { label: string; value: string }[] = [];
  const va = name.match(/(\d+(?:[.,]\d+)?)\s*[kK]?VA\b/);
  const watts = name.match(/(\d[\d,]*)\s*(?:W|Watt|Watts)\b/i);
  const wh = name.match(/(\d[\d,]*)\s*Wh\b/i);
  const mah = name.match(/(\d[\d,]*)\s*mAh\b/i);
  const volts = name.match(/\b(\d{1,3})\s*V(?:olt|dc|ac)?\b/i);
  const outlets = name.match(/(\d+)\s*(?:Outlet|Outlets|Port|Ports|Way)\b/i);
  const kva = name.match(/(\d+(?:\.\d+)?)\s*kVA/i);
  if (kva) specs.push({ label: "Stated rating", value: `${kva[1]} kVA` });
  else if (va) specs.push({ label: "Stated rating", value: `${va[1]} VA` });
  if (watts) specs.push({ label: "Stated power", value: `${watts[1]} W` });
  if (wh) specs.push({ label: "Stated capacity", value: `${wh[1]} Wh` });
  if (mah) specs.push({ label: "Stated capacity", value: `${mah[1]} mAh` });
  if (volts) specs.push({ label: "Stated voltage", value: `${volts[1]} V` });
  if (outlets) specs.push({ label: "Outlets or ports stated", value: outlets[1]! });
  if (/rackmount|rack-mount|\b\dU\b/i.test(name)) specs.push({ label: "Mounting", value: "Rack-mount stated in listing" });
  if (/lithium|lifepo4/i.test(name)) specs.push({ label: "Battery type", value: "Lithium stated in listing" });
  if (/solar/i.test(name)) specs.push({ label: "Solar", value: "Solar charging stated in listing" });
  return specs;
};

export function buildPowerProduct([brand, slug, name, model, category, price, quote]: NetworkingRow): Product {
  const t = templates[category] ?? templates["network-accessories"];
  if (!t) throw new Error(`Missing power template for ${category}`);
  const labels: ProductLabel[] = [...(t.labels ?? [])];
  if (quote) labels.unshift("Available by quotation");
  if (!quote && price > 500000 && !labels.includes("Best for business")) labels.push("Best for business");
  if (/solar/i.test(name) && !labels.includes("Solar-compatible")) labels.push("Solar-compatible");
  const priceText = quote ? "available by quotation" : `listed at ₦${price.toLocaleString("en-NG")}`;
  const before = [...t.before, CONFIRM];
  return {
    slug, name, brand, model,
    sku: `WS-PWR-${brand.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase()}-${model.replace(/[^A-Za-z0-9]/g, "").slice(0, 14).toUpperCase()}`,
    category,
    ...(category === "portable-power-stations" || category === "ups-systems" ? { alsoIn: ["cctv-backup-power"] } : {}),
    price, ...(quote ? { quoteOnly: true } : {}),
    warranty: "Manufacturer warranty terms are confirmed for this model before payment.",
    delivery: DELIVERY, countries: ["NG"],
    benefit: t.benefit, problemSolved: t.problem, whoFor: t.who, bestFor: t.best, notIdealFor: t.notFor,
    beforeYouBuy: before, users: t.users, coverage: t.coverage, powerBackup: t.backup,
    supportedNetworks: [], compatibleWith: [], voltage: t.voltage,
    requiredAccessories: [], recommendedAccessories: [], installation: t.installation,
    labels, useCase: `${brand} ${t.kind} for ${t.best[0]?.toLowerCase() ?? "backup power"}.`,
    specs: [{ label: "Brand", value: brand }, { label: "Model", value: model }, { label: "Product type", value: t.kind }, ...specsFromName(name)],
    inBox: ["Product and accessories supplied with the confirmed model"], alternatives: [],
    faqs: [
      { q: `How much is the ${name} in Nigeria?`, a: `The ${name} is ${priceText} at WiFi Store. Current availability and the final price are confirmed on WhatsApp before payment.` },
      { q: `What is the ${brand} ${model} used for?`, a: `${t.benefit} It suits ${t.best.join(" and ").toLowerCase()}.` },
      { q: `Does the ${brand} ${model} need professional installation?`, a: t.installation === "required" ? "Yes. A qualified electrician or technician must install and connect it safely." : t.installation === "recommended" ? "Professional setup is recommended so ratings, compatibility and safety can be checked." : "Most customers can set it up themselves after checking compatibility and ratings." },
      { q: `What should I check before buying the ${brand} ${model}?`, a: before.join(" ") },
    ],
    relatedGuides: [], tags: [...t.tags, price > 500000 || quote ? "business" : "home"], icon: t.icon,
    accent: quote || price > 500000 ? 2 : 1,
  };
}

export const powerProducts: Product[] = [...powerRows, ...solarRows].map(buildPowerProduct);
