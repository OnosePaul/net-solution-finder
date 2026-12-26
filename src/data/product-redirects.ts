/**
 * Product addresses that were merged into another listing of the same brand and model.
 * Each old address answers with a permanent (301) redirect to the page that was kept.
 * Add a pair only when both listings are the same sellable product: a Pro, pack, revision,
 * port-count or licence variant is a different product and keeps its own page.
 */
/** Invented addresses renamed to the real brand and model: the same page under a new address. */
const renamed: [from: string, to: string][] = [
  ["hexanet-4g-router-a12", "tp-link-archer-mr600"],
  ["roam-pocket-mifi-m3", "huawei-e5576-320"],
  ["nodewave-mesh-3pack", "tp-link-deco-x20-3-pack"],
  ["roam-extender-ac1200", "tp-link-re315"],
  ["voltkeep-router-mini-ups", "wgp-mini-ups-103"],
  ["nodewave-ceiling-ap-6", "ubiquiti-u6-lite"],
  ["nodewave-outdoor-bridge-5", "ubiquiti-nanostation-loco5ac-pair"],
  ["nodewave-poe-switch-8", "tp-link-tl-sg1008p"],
  ["fixpoint-starlink-pipe-mount", "starlink-pipe-adapter"],
  ["linkline-cat6-5m", "cat6-utp-patch-cable-5m"],
  ["linkline-cat6-outdoor-305", "outdoor-cat6-utp-cable-305m"],
  ["brightyard-solar-flood-200w", "solar-floodlight-200w-sf-200"],
  ["clearsight-ip-dome-4mp", "hikvision-ds-2cd1143g2-i"],
  ["clearsight-wifi-bullet-3mp", "ezviz-c3tn"],
  ["clearsight-4g-solar-cam", "ezviz-eb8-4g"],
  ["clearsight-nvr-8-poe", "hikvision-ds-7608ni-q1-8p"],
  ["purple-drive-2tb", "wd-purple-2tb-wd23purz"],
  ["idgate-fingerprint-f20", "zkteco-mb20"],
  ["doorview-video-doorbell", "ezviz-db2c"],
  ["sunvolt-hybrid-inverter-3-5kva", "felicity-ivem3524"],
  ["sunvolt-inverter-2-5kva", "must-pv1800-vpm-3kw"],
  ["sunvolt-lithium-24v-100ah", "felicity-lpbf24100"],
  ["sunvolt-mono-450w", "ja-solar-jam72s30-550w"],
  ["powerpod-station-500", "ecoflow-river-2-pro"],
  ["guardline-surge-protector", "chint-nu6-ii"],
];

const pairs: [from: string, to: string][] = [
  ...renamed,
  // Same model listed twice
  ["tenda-rx3-ax1800-dual-band-gigabit-wifi6-router", "tenda-rx3"],
  ["ubiquiti-networks-u6-mesh-access-point", "ubiquiti-u6-mesh"],
  ["tp-link-re450-1750-wi-fi-range-extender", "tp-link-re450"],
  ["tp-link-sg105-5-port-gigabit-switch", "tp-link-sg105"],
  ["tp-link-cpe510-pharos-outdoor-5ghz-13dbi-wifi-poe-access-point-300mbps-n", "tp-link-cpe510"],
  ["tp-link-mc220l-media-converter-gigabit-ethernet-to-1000base-sx-lx-lh-fib", "tp-link-mc220l"],
  ["tenda-ac6-v5-0-ac1200-smart-dual-band-wifi-router", "tenda-ac6"],
  ["tenda-ac8-ac1200-dual-band-gigabit-wireless-router", "tenda-ac8"],
  ["tenda-ac21-ac2100-dual-band-gigabit-wireless-router", "tenda-ac21"],
  ["tenda-ac23-ac2100-dual-band-gigabit-router", "tenda-ac23"],
  ["ubiquiti-u6-lr-unifi-long-range-wifi6-access-point-dual-band-2-4-ghz-5-g", "ubiquiti-u6-lr"],
  ["netgear-r7000-nighthawk-ac1900-smart-wi-fi-router", "netgear-nighthawk-ac1900-smart-wifi-router-r7000"],
  ["asustor-as5104t-4-bay-nas-diskless", "asustor-as5104t-4-bay-nas-enclosure"],
  ["netgear-jgs516-prosafe-16-port-gigabit-switch", "netgear-jgs516-prosafe-16-port-gigabit-rackmount-switch"],
  ["netgear-wax214-ax1800-dual-band-access-point", "netgear-wax214-wifi-6-poe-access-point"],
  ["d-link-dgs-1210-28p-24-port-gigabit-smart-managed-switch", "d-link-dgs-1210-28p-24-port-poe-gigabit-smart-managed-switch"],
  ["d-link-dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch", "d-link-dgs-1210-28p-24-port-poe-gigabit-smart-managed-switch"],
  ["asus-rt-n12-wireless-superspeed-n-router", "asus-rt-n12-vp-b1-wireless-n-router"],
  ["linksys-ea7500-ac1900-wifi-router", "linksys-ea7500-max-stream-dual-band-ac1900-wi-fi-5-router"],
  ["linksys-ea6350-ac1200-dual-band-smart-wi-fi-gigabit-router", "linksys-max-stream-ea6350-ac1200-dual-band-wi-fi-router"],
  ["cisco-4451-x-integrated-services-router", "cisco-4451-x-integrated-service-router-w-4-gigabit-ethernet-3-nim-2-sm-8"],
  ["cisco-business-cbs350-48p-managed-switch-48-port-ge-poe-4x1g-sfp-limited", "cisco-business-cbs350-48p-48-port-gigabit-poe-managed-switch"],
  ["cisco-catalyst-9200-48-port-poe-network-essentials", "cisco-c9200-48p-e-catalyst-9200-series-48-poe-port-switch"],
  ["tp-link-tl-wr841n-wireless-n-router", "tp-link-tl-wr841n-300mbps-wireless-n-router"],
  ["cisco-asa-5508-x-network-security-firewall-appliance-8port", "cisco-asa-5508-x-networksecurity-firewall-appliance"],
  ["netgear-d7800-nighthawk-x4s-ac2600-simultaneous-dual-band", "netgear-d7800-nighthawk-x4s-ac2600-simultaneous-dual-band-router"],
  // Older addresses of pages that were renamed
  ["tp-link-archer-ax23-ax1800-dual-band-wi-fi-6-router", "tp-link-archer-ax23"],
  ["nighthawk-12-stream-dual-band-wifi-6-router-6gbps", "netgear-nighthawk-12-stream-dual-band-wifi-6-router-6gbps"],
  ["nighthawk-12-stream-wifi-6e-router-raxe500-axe11000-tri-band-wir", "netgear-nighthawk-12-stream-wifi-6e-router-raxe500-axe11000-tri-band-wir"],
  ["ubiquiti-ucg-ultra", "ubiquiti-cloud-gateway-ultra"],
  ["zte-f670l", "zte-f670l-v9"],
];

export const productRedirects: ReadonlyMap<string, string> = new Map(pairs);

/** The page an old product address now points to, if it was merged. */
export const productRedirectTarget = (slug: string) => productRedirects.get(slug);

/** Old addresses merged into this page: staff edits saved under them still apply to it. */
export const mergedIntoProduct = (slug: string) => pairs.filter(([, to]) => to === slug).map(([from]) => from);

const formerAddress = new Map(renamed.map(([from, to]) => [to, from]));
/** The address a renamed page had before, so wording chosen per page stays exactly as it was. */
export const stableProductKey = (slug: string) => formerAddress.get(slug) ?? slug;
