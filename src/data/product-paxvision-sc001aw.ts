import type { Product } from "./catalog";

// Specifications are based on seller-supplied packaging; claimed 8MP output is not independently verified.
export const paxvisionSc001aw: Product = {
  slug: "paxvision-sc001aw-8mp-wifi-smart-camera",
  name: "Paxvision SC001AW 8MP WiFi Smart Camera — V380 Pro",
  brand: "Paxvision", model: "SC001AW", sku: "WS-PAX-SC001AW",
  category: "wifi-cameras", price: 25000,
  image: "/products/paxvision-sc001aw-v2.webp",
  warranty: "Confirm warranty terms before payment",
  delivery: "Delivery estimate confirmed at checkout", countries: ["NG"],
  benefit: "2.4GHz Wi-Fi security camera with V380 Pro remote viewing and advertised 8MP resolution.",
  overview: "The Paxvision SC001AW is a Wi-Fi smart camera for checking a room or indoor area from a compatible phone using the V380 Pro app. Its retail packaging advertises 8MP, day/night viewing, motion detection, two-way audio, TF/microSD storage, cloud storage and H.265 compression. These are packaging claims; actual recorded resolution and paid cloud-plan terms should be confirmed before purchase.",
  problemSolved: "Check a room remotely and review footage without needing a traditional wired recorder.",
  whoFor: "Homes, small shops and offices that need basic Wi-Fi camera monitoring.",
  bestFor: ["Indoor room monitoring", "Remote viewing from a smartphone", "Basic motion alerts and two-way communication"],
  notIdealFor: ["5GHz-only Wi-Fi networks", "Outdoor use without confirmed weatherproofing", "Installations requiring verified 8MP recorded footage"],
  beforeYouBuy: [
    "Connect using a 2.4GHz Wi-Fi network; 5GHz Wi-Fi is not stated on the packaging.",
    "The box claims 8MP, but actual recorded resolution has not been independently tested.",
    "The box specifies DC 12V power; confirm the power adapter is included.",
    "Cloud storage may require a separate subscription; TF/microSD card inclusion and capacity are unconfirmed.",
    "Confirm app availability and privacy settings before connecting the camera to your network.",
    "For QR-code pairing, generate the code in V380 Pro, show it to the camera from approximately 15–30cm away, and wait for the network-connected and camera-ready voice prompts."
  ],
  users: "Multiple viewers and sharing limits are not confirmed",
  coverage: "Camera field of view and wireless range depend on placement and Wi-Fi signal",
  powerBackup: "No built-in battery or backup power confirmed",
  supportedNetworks: ["2.4GHz IEEE 802.11b/g/n Wi-Fi"],
  compatibleWith: ["V380 Pro mobile app (stated on packaging)", "2.4GHz Wi-Fi router"],
  voltage: "DC 12V",
  requiredAccessories: ["DC 12V power source", "2.4GHz Wi-Fi connection", "Compatible smartphone with V380 Pro app"],
  recommendedAccessories: ["Compatible microSD/TF card if local recording is required"],
  installation: "recommended",
  // Manual V3.2, page 9: QR pairing and voice confirmations.

  labels: ["Supports remote monitoring"],
  useCase: "Wi-Fi monitoring for rooms, homes and small premises.",
  specs: [
    { label: "Model", value: "SC001AW" },
    { label: "Brand on packaging", value: "Paxvision" },
    { label: "Advertised camera resolution", value: "8MP (packaging claim; verify actual recording output)" },
    { label: "Power", value: "DC 12V" },
    { label: "Wi-Fi", value: "2.4GHz 802.11b/g/n" },
    { label: "App", value: "V380 Pro" },
    { label: "Video compression", value: "H.265 (packaging claim)" },
    { label: "Features", value: "Day/night mode, motion detection, two-way audio (packaging claims)" },
    { label: "Storage", value: "TF/microSD and cloud options advertised; availability and fees unconfirmed" }
  ],
  inBox: ["Paxvision SC001AW camera", "Power adapter, mounting kit and memory card contents to be confirmed"],
  alternatives: [],
  faqs: [
    { q: "Does this camera work with 5GHz Wi-Fi?", a: "The packaging lists only 2.4GHz 802.11b/g/n Wi-Fi. Use a compatible 2.4GHz network." },
    { q: "Which phone app does it use?", a: "The packaging identifies V380 Pro for remote viewing." },
    { q: "How do I pair the camera using V380 Pro?", a: "During setup, let V380 Pro generate the pairing QR code. Hold the phone about 15–30cm from the camera lens so it can scan the code. Wait for the network configuration and successful connection voice prompts before completing setup. Follow the app instructions for the initial steps." },
    { q: "Is the SC001AW really 8MP?", a: "8MP is printed on the box, but actual recorded resolution has not been independently verified." },
    { q: "Can it record to a memory card?", a: "TF/microSD storage is advertised on the box. Check card compatibility and whether a card is included before ordering." },
    { q: "Does cloud recording cost extra?", a: "Cloud storage is advertised, but subscription availability and pricing have not been confirmed." }
  ],
  relatedGuides: [],
  tags: ["paxvision", "sc001aw", "wifi-camera", "v380-pro", "8mp", "security-camera", "2.4ghz", "motion-detection"],
  icon: "camera", accent: 2
};
