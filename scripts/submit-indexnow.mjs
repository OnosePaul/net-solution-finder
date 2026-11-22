// IndexNow notifies participating search engines of changed URLs; it does not guarantee indexing.
const host = "wifistore.ng";
const key = "c83a5bc61f714265916facec1733bb60";
const keyLocation = `https://${host}/${key}.txt`;
const sitemapUrl = `https://${host}/sitemap.xml`;

const response = await fetch(sitemapUrl);
if (!response.ok) throw new Error(`Sitemap returned HTTP ${response.status}`);
const xml = await response.text();
if (!xml.includes("<urlset")) throw new Error("Invalid sitemap XML");
const urls = [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?\s*<\/url>/g)]
  .map(([, url, lastmod]) => ({ url: url.replaceAll("&amp;", "&"), lastmod }));
const recent = process.env["INDEXNOW_ALL"] === "true" ? urls : urls.filter(({ lastmod }) => {
  if (!lastmod) return false;
  const age = Date.now() - Date.parse(lastmod);
  return Number.isFinite(age) && age >= 0 && age <= 3 * 86400000;
});
const selected = [...new Set(recent.map(({ url }) => url).filter(url => {
  try { return new URL(url).hostname === host && new URL(url).protocol === "https:"; }
  catch { return false; }
}))];
if (!selected.length) {
  console.log("No recently modified sitemap URLs to notify.");
  process.exit(0);
}
for (let i = 0; i < selected.length; i += 10000) {
  const chunk = selected.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList: chunk }),
  });
  if (![200, 202].includes(res.status)) throw new Error(`IndexNow HTTP ${res.status}: ${(await res.text()).slice(0, 500)}`);
  console.log(`IndexNow accepted ${chunk.length} URL(s) (HTTP ${res.status}).`);
}
