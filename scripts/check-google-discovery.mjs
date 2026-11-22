// Google discovers ordinary product URLs through sitemaps, not IndexNow.
const origin = "https://wifistore.ng";
const [robots, sitemap] = await Promise.all(
  ["/robots.txt", "/sitemap.xml"].map(async path => {
    const response = await fetch(origin + path);
    if (!response.ok) throw new Error(`${path} returned HTTP ${response.status}`);
    return response.text();
  }),
);
if (!robots.toLowerCase().includes("sitemap: https://wifistore.ng/sitemap.xml"))
  throw new Error("robots.txt must advertise the canonical sitemap");
if (!sitemap.includes("<urlset") || !sitemap.includes("<loc>https://wifistore.ng/product/"))
  throw new Error("Sitemap must contain product URLs");
console.log("Google discovery signals present: sitemap advertised and product URLs included.");
