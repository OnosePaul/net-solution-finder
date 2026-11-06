const TITLE = "Internet Speed Test Nigeria — Free MTN, Airtel, Glo, Starlink Test | WiFi Store Fast";
const DESC = "Free internet speed test for Nigeria. Check your real download, upload and ping on MTN, Airtel, Glo, 9mobile, Spectranet, Starlink or fibre, and compare speeds in your area.";
const URL_FAST = "https://fast.wifistore.ng/";

export const SPEED_FAQ: [string, string][] = [
  ["What is a good internet speed in Nigeria?", "For one person browsing and streaming HD video, 10–25 Mbps download is comfortable. Video calls need about 3–5 Mbps upload. A home or small office with several people streaming at once should aim for 50 Mbps or more. Response time (ping) under 50 ms feels fast; over 150 ms makes calls and games lag."],
  ["How do I test my MTN, Airtel, Glo or 9mobile speed?", "Open fast.wifistore.ng on the phone or on a device connected to the router using that SIM, then press Start speed test. The page detects your provider automatically; you can also pick it manually."],
  ["Why is my speed test result lower than my plan?", "Common causes are weak signal indoors, a crowded cell tower at peak hours, distance from the WiFi router, old 4G-only devices, many devices sharing the connection, or a VPN. Test close to the router, then away from it, to see whether the problem is the network or the WiFi."],
  ["What do download, upload and response time mean?", "Download is how fast data reaches you (streaming, browsing). Upload is how fast you send data (video calls, posting files). Response time, also called ping or latency, is how long a round trip to the server takes, in milliseconds."],
  ["Is this speed test free and private?", "Yes. It is free with no sign-up. Sharing your result is optional and only stores speed, provider and area — never your name, phone number or exact address."],
  ["How much data does the test use?", "Up to about 15 MB per test, so it is safe to run on mobile data."],
  ["How can I improve my internet speed?", "Move the router to a central, raised spot; use a 5G or 4G+ router with an external antenna in weak-signal areas; add mesh WiFi for large homes; and keep the router powered during outages with a mini UPS. WiFi Store can advise on the right device."],
];

export function speedHead() {
  return {
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "internet speed test Nigeria, MTN speed test, Airtel speed test, Glo speed test, Starlink speed test Nigeria, wifi speed test, ping test Lagos" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_FAST },
      { property: "og:locale", content: "en_NG" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: URL_FAST }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "WiFi Store Fast — Internet Speed Test Nigeria",
          url: URL_FAST,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any (web browser)",
          description: DESC,
          inLanguage: "en-NG",
          areaServed: { "@type": "Country", name: "Nigeria" },
          offers: { "@type": "Offer", price: "0", priceCurrency: "NGN" },
          publisher: { "@type": "Organization", name: "WiFi Store", url: "https://wifistore.ng" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: SPEED_FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }),
      },
    ],
  };
}

