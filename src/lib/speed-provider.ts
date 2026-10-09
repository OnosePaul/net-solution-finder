// Shared (browser + server) speed-test helpers. No secrets here.
export const SPEED_PROVIDERS = ["MTN", "Airtel", "Glo", "T2 / 9mobile", "Starlink", "Spectranet", "Smile", "ipNX", "FiberOne", "Other"] as const;
export const SPEED_CONNECTIONS = ["Unknown", "Wi-Fi", "Mobile data", "Ethernet"] as const;

export function inferProvider(org: string | null | undefined): string {
  if (!org) return "Unknown";
  const names: [RegExp, string][] = [
    [/\bmtn\b|mtn nigeria/i, "MTN"],
    [/airtel|bharti|celtel nigeria|zain nigeria/i, "Airtel"],
    [/globacom/i, "Glo"],
    [/emerging markets telecommunication|9mobile|etisalat nigeria|t2 nigeria/i, "T2 / 9mobile"],
    [/starlink|spacex/i, "Starlink"],
    [/spectranet/i, "Spectranet"],
    [/smile communications/i, "Smile"],
    [/ipnx/i, "ipNX"],
    [/fiberone|fibreone|broadbased communications/i, "FiberOne"],
  ];
  return names.find(([re]) => re.test(org))?.[1] ?? "Other";
}

export function normalizeLocation(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  if (text.length < 2 || text.length > 120 || /[\u0000-\u001f\u007f]/.test(text)) return null;
  return text;
}

export function isSpeedTestHost(host: string | null | undefined) {
  return !!host && /^fast\./i.test(host);
}
