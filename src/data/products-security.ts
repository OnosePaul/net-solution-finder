import type { IconKey, Product, ProductLabel } from "./catalog";
import { securityRows } from "./security-catalogue";

const DELIVERY = "Delivery timing and supplier availability are confirmed on WhatsApp before payment.";
const CONFIRM = "Exact model version, included accessories, warranty and current availability are confirmed before payment.";

type Template = {
  icon: IconKey; kind: string; benefit: string; problem: string; who: string;
  best: string[]; notFor: string[]; before: string[]; installation: Product["installation"];
  tags: string[]; labels?: ProductLabel[];
};

const cameraBefore = ["Confirm recorder, app and power compatibility before purchase.", "Image detail depends on distance, lighting, lens and installation position."];
const templates: Record<string, Template> = {
  "dome-cameras": { icon: "camera", kind: "dome security camera", benefit: "Dome-format camera for discreet monitoring of indoor or sheltered areas.", problem: "You need a compact camera for a room, entrance or covered external area.", who: "Homes, shops, offices and professionally managed sites.", best: ["Entrances and shared spaces", "Ceiling or sheltered mounting"], notFor: ["Use without checking recorder and power compatibility"], before: cameraBefore, installation: "recommended", tags: ["camera", "cctv", "dome"] },
  "bullet-cameras": { icon: "camera", kind: "bullet security camera", benefit: "Visible fixed camera for monitoring a defined area or approach.", problem: "You need a camera aimed at a gate, driveway, corridor or perimeter.", who: "Homes, shops, offices and managed sites.", best: ["Gates and perimeters", "Clearly directed views"], notFor: ["Wide areas that need active pan and zoom"], before: cameraBefore, installation: "recommended", tags: ["camera", "cctv", "bullet"] },
  "ptz-cameras": { icon: "camera", kind: "PTZ security camera", benefit: "Pan, tilt and zoom camera for actively monitoring a larger area.", problem: "A fixed camera cannot cover the viewpoints your operators need.", who: "Commercial premises and professionally monitored sites.", best: ["Large compounds", "Operator-controlled monitoring"], notFor: ["Unattended coverage where several fixed views are required at once"], before: [...cameraBefore, "PTZ setup and presets should be commissioned by a CCTV technician."], installation: "required", tags: ["camera", "cctv", "ptz", "outdoor"], labels: ["Requires installation"] },
  "wifi-cameras": { icon: "camera", kind: "WiFi security camera", benefit: "App-connected camera for monitoring a home or small premises over WiFi.", problem: "You want remote viewing without running a network cable to the camera.", who: "Homes, small shops and short-let properties.", best: ["Rooms and small premises", "App-based remote viewing"], notFor: ["Locations with weak WiFi", "Critical recording without backup power"], before: ["Check WiFi strength at the mounting point.", "Remote viewing and alerts depend on internet and the manufacturer's app."], installation: "optional", tags: ["camera", "cctv", "wifi"] },
  "indoor-cameras": { icon: "camera", kind: "indoor security camera", benefit: "Indoor camera for monitoring a room, desk or entrance.", problem: "You need a fixed view inside a home or workplace.", who: "Homes and small businesses.", best: ["Indoor rooms", "Entrances and counters"], notFor: ["Outdoor exposure unless the model is weather-rated"], before: cameraBefore, installation: "optional", tags: ["camera", "cctv", "indoor"] },
  "baby-monitor-cameras": { icon: "camera", kind: "baby-monitor add-on camera", benefit: "Additional camera for a compatible baby-monitor system.", problem: "You need another view on an existing compatible monitor.", who: "Parents who already own the matching monitor system.", best: ["Extending a compatible baby monitor"], notFor: ["Standalone use without the matching parent unit"], before: ["This is an add-on camera; confirm the exact monitor model it supports.", "A baby monitor does not replace adult supervision."], installation: "not needed", tags: ["camera", "indoor", "baby-monitor"] },
  "hidden-cameras": { icon: "camera", kind: "concealed camera", benefit: "Compact concealed camera for lawful, authorised security monitoring.", problem: "You need discreet monitoring in a controlled setting.", who: "Authorised security teams with a lawful use case.", best: ["Lawful loss-prevention investigations"], notFor: ["Private spaces", "Covert recording without consent or legal authority"], before: ["Confirm that use is lawful and appropriately disclosed under local privacy rules.", "Never install in spaces where people reasonably expect privacy."], installation: "required", tags: ["camera", "indoor", "specialist"], labels: ["Requires installation"] },
  "vehicle-cameras": { icon: "camera", kind: "vehicle camera system", benefit: "Camera system for improving rear visibility on a compatible vehicle.", problem: "The driver has limited visibility while reversing or manoeuvring.", who: "Vehicle and fleet operators.", best: ["Rear-view assistance", "Fleet safety"], notFor: ["Use as a substitute for mirrors and safe driving checks"], before: ["Confirm vehicle voltage, display, cable length and mounting compatibility.", "Professional automotive installation is recommended."], installation: "required", tags: ["camera", "vehicle", "outdoor"], labels: ["Requires installation"] },
  "dummy-cameras": { icon: "camera", kind: "imitation security camera", benefit: "Visible imitation camera intended only as a basic deterrent.", problem: "You want a visible deterrent where recording is not required.", who: "Low-risk locations using it alongside real security measures.", best: ["Visible deterrence"], notFor: ["Recording video", "Replacing a working CCTV or alarm system"], before: ["This product does not record, stream or provide evidence.", "Do not rely on an imitation camera as your only security measure."], installation: "optional", tags: ["camera", "dummy"] },
  "camera-mounts": { icon: "mount", kind: "camera mounting accessory", benefit: "Mounting hardware for positioning a compatible security camera.", problem: "The camera needs secure fixing to a pole or structure.", who: "CCTV installers and facilities teams.", best: ["Professional camera mounting"], notFor: ["Cameras outside the stated compatibility range"], before: ["Confirm camera, pole diameter, load and corrosion compatibility."], installation: "required", tags: ["camera", "mount", "outdoor"], labels: ["Requires installation"] },
  "smoke-alarms": { icon: "alarm", kind: "smoke alarm", benefit: "Early audible warning when the unit detects smoke.", problem: "Occupants need warning of possible smoke or fire.", who: "Homes, offices and managed properties.", best: ["Bedrooms, corridors and occupied spaces"], notFor: ["Replacing a compliant building fire-alarm design"], before: ["Check local placement and testing requirements.", "Test alarms regularly and replace batteries or units at the manufacturer's stated interval."], installation: "recommended", tags: ["smoke", "fire-safety", "indoor"] },
  "laptop-locks": { icon: "lock", kind: "laptop security lock", benefit: "Physical cable lock that helps deter opportunistic laptop theft.", problem: "A laptop is used in a shared, public or unattended workspace.", who: "Offices, schools, retail teams and mobile workers.", best: ["Desks and shared workplaces"], notFor: ["Devices without the matching security slot"], before: ["Confirm your laptop's lock-slot shape and size before buying.", "A cable lock is a deterrent, not a guarantee against theft."], installation: "not needed", tags: ["lock", "laptop", "physical-security"] },
  "security-safes": { icon: "lock", kind: "security safe", benefit: "Lockable storage for cash, documents or small valuables.", problem: "Important items need controlled physical storage.", who: "Homes and small businesses.", best: ["Documents and small valuables"], notFor: ["Certified fire or burglary protection unless explicitly rated"], before: ["Confirm internal dimensions, lock type, anchoring and any fire or burglary rating.", "A safe should be anchored according to its instructions."], installation: "recommended", tags: ["safe", "physical-security"] },
  "card-readers": { icon: "biometric", kind: "card reader or encoder", benefit: "Reads or writes supported identity or magnetic-stripe credentials.", problem: "A workstation or access workflow needs compatible card input.", who: "Access-control teams, enrolment desks and specialist operators.", best: ["Credential enrolment", "Compatible access-control workflows"], notFor: ["Use without matching card technology and authorised software"], before: ["Confirm card technology, track or frequency, interface and software compatibility.", "Use card-writing equipment only for authorised credentials and lawful purposes."], installation: "recommended", tags: ["card-reader", "access-control", "usb"] },
  "fingerprint-scanners": { icon: "biometric", kind: "fingerprint scanner", benefit: "Captures fingerprints for a compatible identity or access-control application.", problem: "A system needs biometric enrolment or verification hardware.", who: "Authorised identity, access-control and workforce systems.", best: ["Biometric enrolment", "Compatible verification systems"], notFor: ["Use without compatible software and a lawful data policy"], before: ["Confirm operating-system, driver and application compatibility.", "Biometric data requires appropriate consent, access control and retention safeguards."], installation: "recommended", tags: ["biometric", "access-control", "usb"] },
  "card-printers": { icon: "biometric", kind: "ID card printer", benefit: "Prints identification cards for a compatible credential workflow.", problem: "An organisation needs to issue staff, visitor or membership cards.", who: "Offices, schools, clubs and access-control teams.", best: ["On-site ID card issuance"], notFor: ["Printing without the correct cards, ribbon and design software"], before: ["Confirm card stock, ribbon, software and encoding requirements.", "Consumables are normally purchased separately."], installation: "recommended", tags: ["card-printer", "access-control"] },
  "counterfeit-detectors": { icon: "tool", kind: "counterfeit detector", benefit: "Helps staff inspect banknotes or documents using the stated detection method.", problem: "Cash-handling staff need a quick authenticity check.", who: "Retail counters and cash offices.", best: ["Supporting manual cash checks"], notFor: ["Guaranteeing that a note is genuine"], before: ["Train staff to use several security features, not one test alone."], installation: "not needed", tags: ["cash-security", "portable"] },
  "security-cash-drawers": { icon: "lock", kind: "cash drawer", benefit: "Organises and secures notes and coins at a compatible point-of-sale station.", problem: "A till needs controlled cash storage.", who: "Retail and hospitality counters.", best: ["Point-of-sale cash handling"], notFor: ["Standalone high-security cash storage"], before: ["Confirm dimensions, till interface and point-of-sale compatibility."], installation: "optional", tags: ["cash-security", "pos"] },
  "security-accessories": { icon: "lock", kind: "security accessory", benefit: "Specialist accessory for a compatible physical-security system.", problem: "An existing security setup needs a matching component.", who: "Security teams and installers.", best: ["Compatible security systems"], notFor: ["Purchase without confirming compatibility"], before: ["Confirm the exact model, system and intended use before ordering."], installation: "recommended", tags: ["security", "accessory"] },
};

const specsFromName = (name: string) => {
  const specs: { label: string; value: string }[] = [];
  const mp = name.match(/\((\d+(?:\.\d+)?)\s*Megapixel/i);
  const night = name.match(/(\d+)m Night Vision/i);
  const lens = name.match(/(\d+(?:\.\d+)?)mm Lens/i);
  if (mp) specs.push({ label: "Resolution", value: `${mp[1]} megapixels` });
  if (night) specs.push({ label: "Stated night-vision range", value: `${night[1]} m` });
  if (lens) specs.push({ label: "Lens", value: `${lens[1]} mm` });
  if (/\bPoE\b/i.test(name)) specs.push({ label: "Power / network", value: "PoE stated in listing" });
  if (/\bWi-?Fi|Wireless-[NAC]/i.test(name)) specs.push({ label: "Connection", value: "WiFi stated in listing" });
  return specs;
};

export const securityProducts: Product[] = securityRows.map(([brand, slug, name, model, category, price, quote]) => {
  const t = templates[category] ?? templates["security-accessories"];
  if (!t) throw new Error(`Missing security template for ${category}`);
  const labels: ProductLabel[] = [...(t.labels ?? [])];
  if (quote) labels.unshift("Available by quotation");
  if (!quote && price > 300000) labels.push("Best for business");
  const priceText = quote ? "available by quotation" : `listed at ₦${price.toLocaleString("en-NG")}`;
  return {
    slug, name, brand, model,
    sku: `WS-SEC-${brand.replace(/[^A-Za-z]/g, "").slice(0, 4).toUpperCase()}-${model.replace(/[^A-Za-z0-9]/g, "").slice(0, 14).toUpperCase()}`,
    category,
    ...((category.includes("camera") || ["dome-cameras", "bullet-cameras", "ptz-cameras", "hidden-cameras"].includes(category)) && category !== "camera-mounts" ? { alsoIn: ["cctv-cameras", "ip-cameras"] } : {}),
    price, ...(quote ? { quoteOnly: true } : {}),
    warranty: "Manufacturer warranty terms are confirmed for this model before payment.", delivery: DELIVERY, countries: ["NG"],
    benefit: t.benefit, problemSolved: t.problem, whoFor: t.who, bestFor: t.best, notIdealFor: t.notFor,
    beforeYouBuy: [...t.before, CONFIRM], users: "Depends on the connected system", coverage: "Depends on positioning and the site layout", powerBackup: "Add suitable backup power where continuous operation is required",
    supportedNetworks: [], compatibleWith: [], voltage: "Confirm from the exact model before installation",
    requiredAccessories: [], recommendedAccessories: [], installation: t.installation,
    labels, useCase: `${brand} ${t.kind} for ${t.best[0]?.toLowerCase() ?? "security use"}.`,
    specs: [{ label: "Brand", value: brand }, { label: "Model", value: model }, { label: "Product type", value: t.kind }, ...specsFromName(name)],
    inBox: ["Product and accessories supplied with the confirmed model"], alternatives: [],
    faqs: [
      { q: `How much is the ${name} in Nigeria?`, a: `The ${name} is ${priceText} at WiFi Store. Current availability and the final price are confirmed on WhatsApp before payment.` },
      { q: `What is the ${brand} ${model} used for?`, a: `${t.benefit} It is best suited to ${t.best.join(" and ").toLowerCase()}.` },
      { q: `Does the ${brand} ${model} need professional installation?`, a: t.installation === "required" ? "Yes. Professional installation is required for safe positioning, compatibility checks and correct setup." : t.installation === "recommended" ? "Professional setup is recommended so compatibility, positioning and operation can be checked." : "Most customers can set it up without specialist installation, after confirming compatibility." },
      { q: `What should I check before buying the ${brand} ${model}?`, a: [...t.before, CONFIRM].join(" ") },
    ],
    relatedGuides: [], tags: [...t.tags, price > 300000 ? "business" : "home"], icon: t.icon, accent: price > 300000 ? 2 : 1,
  };
});
