import type { Product } from './catalog-metadata';
import { applyTargetedProductContent, targetedProductContent } from './targeted-product-content';
import { applyMifiPortCorrection, mifiPortCorrections } from './targeted-mifi-corrections';

export const priorityProductSources: Record<string, string[]> = {
  'fortinet-fortigate-90g-next-generation-firewall-ngfw': ['https://www.fortinet.com/resources/data-sheets/fortigate-90g-series'],
  'synology-4-bay-diskstation-ds923-diskless': ['https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/23-year/DS923+/enu/Synology_DS923+_Data_Sheet_enu.pdf'],
};

/** Small impression-led batch; never change a price, SKU, URL or unverified photo. */
export function applyPriorityProductContent(p: Product): Product {
  if (targetedProductContent[p.slug]) return applyTargetedProductContent(p);
  if (mifiPortCorrections[p.slug]) return applyMifiPortCorrection(p);
  if (p.slug === 'fortinet-fortigate-90g-next-generation-firewall-ngfw') return {
    ...p, model: 'FortiGate 90G',
    benefit: 'Fortinet FortiGate 90G combines next-generation firewall functions and SD-WAN for a managed branch or distributed enterprise network.',
    overview: 'Fortinet positions the 90G series for secure networking at distributed enterprise sites. It is a network-security appliance rather than a SIM router or a WiFi access point. Select it from the actual security workload and WAN design, not a generic user-count or headline firewall-throughput claim. Confirm the exact ordered appliance and service entitlements separately.',
    whoFor: 'IT-managed branches and organisations combining WAN connectivity with firewall policy.',
    problemSolved: 'Manage branch traffic and security policy through a dedicated firewall and SD-WAN appliance.',
    useCase: 'A professionally configured branch gateway within a documented security and WAN design.',
    specs: [{ label: 'Model', value: 'FortiGate 90G' }, { label: 'Device type', value: 'Next-generation firewall (NGFW)' }, { label: 'WAN capability', value: 'SD-WAN (manufacturer 90G series documentation)' }],
    beforeYouBuy: ['Confirm that the order is the FortiGate 90G appliance and identify all required service entitlements in the quote.', 'Size from the relevant inspected-traffic workload, VPN use and policy requirements; a headline firewall rate is not a guarantee for every workload.', 'Appoint someone to configure, maintain and back up firewall policy before commissioning.'],
    faqs: [{ q: 'Is FortiGate 90G a WiFi router?', a: 'It is a next-generation firewall and SD-WAN appliance. Do not assume built-in wireless coverage; plan the access points and switching separately.' }, { q: 'Are security subscriptions included with this 90G?', a: 'Included entitlements are not verified by this listing. Ask for an itemised appliance and service quotation before payment.' }, { q: 'Which speed should I use to size a FortiGate 90G?', a: 'Use the manufacturer metric matching your workload, including security inspection and VPN requirements. Different test metrics are not interchangeable, and this store has not independently benchmarked the appliance.' }],
  };
  if (p.slug === 'synology-4-bay-diskstation-ds923-diskless') return {
    ...p,
    benefit: 'Synology DS923+ is a four-bay diskless NAS with two 1GbE ports and optional 10GbE connectivity for shared files and backups.',
    overview: 'DS923+ provides a central place for file sharing, synchronisation and backups, with surveillance applications available in the Synology ecosystem. The manufacturer specifies four drive bays and two 1GbE ports; optional 10GbE is an upgrade, not the supplied network connection. This listing is diskless, so plan compatible drives, backup storage and any upgrade separately.',
    whoFor: 'Small offices and home workspaces needing central files and a planned backup workflow.',
    problemSolved: 'Consolidate shared files and scheduled backups without mistaking the NAS enclosure for included storage.',
    useCase: 'Shared office folders, computer backups and a separately planned surveillance-storage workflow.',
    specs: [{ label: 'Model', value: 'DS923+' }, { label: 'Drive bays', value: '4 SATA drive bays' }, { label: 'Ethernet', value: '2 × 1GbE' }, { label: 'Network upgrade', value: 'Optional 10GbE connectivity; upgrade not implied included' }, { label: 'Listed configuration', value: 'Diskless enclosure' }],
    beforeYouBuy: ['Select drives from the manufacturer’s current compatibility information; no drive is implied included with this diskless listing.', 'Plan a separate backup copy: storage redundancy does not replace an off-site or independent backup.', 'Verify any 10GbE upgrade, switch and computer requirements before expecting faster-than-1GbE transfers.'],
    faqs: [{ q: 'Does this DS923+ include hard drives?', a: 'The listed configuration is diskless. Choose verified compatible drives and confirm the exact supplied package before payment.' }, { q: 'Does DS923+ include 10GbE networking?', a: 'The manufacturer lists two 1GbE ports and optional 10GbE connectivity. Do not assume the upgrade is supplied; confirm the required hardware separately.' }, { q: 'Can I use DS923+ for camera recordings?', a: 'Synology lists surveillance capability, but camera compatibility, software entitlements and storage sizing must be checked for the proposed installation.' }, { q: 'Is a NAS enough as my only backup?', a: 'No. Keep an independent backup copy and test recovery. A NAS can still be affected by accidental deletion, theft, electrical faults or a compromised account.' }],
  };
  return p;
}