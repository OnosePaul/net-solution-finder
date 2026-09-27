/**
 * Africa-wide country structure. Only countries with verified inventory,
 * delivery and installation are marked `live`; products are never shown as
 * available anywhere else.
 */
export type CountryCode = "NG" | "GH" | "KE" | "ZA" | "UG" | "TZ" | "RW" | "ZM" | "ZW" | "CI" | "SN" | "CM";

export type Country = {
  code: CountryCode;
  name: string;
  currency: string;
  phonePrefix: string;
  timeZone: string;
  live: boolean;
  serviceAreas: string[];
};

export const countries: Country[] = [
  { code: "NG", name: "Nigeria", currency: "NGN", phonePrefix: "+234", timeZone: "Africa/Lagos", live: true, serviceAreas: ["Lagos"] },
  { code: "GH", name: "Ghana", currency: "GHS", phonePrefix: "+233", timeZone: "Africa/Accra", live: false, serviceAreas: [] },
  { code: "KE", name: "Kenya", currency: "KES", phonePrefix: "+254", timeZone: "Africa/Nairobi", live: false, serviceAreas: [] },
  { code: "ZA", name: "South Africa", currency: "ZAR", phonePrefix: "+27", timeZone: "Africa/Johannesburg", live: false, serviceAreas: [] },
  { code: "UG", name: "Uganda", currency: "UGX", phonePrefix: "+256", timeZone: "Africa/Kampala", live: false, serviceAreas: [] },
  { code: "TZ", name: "Tanzania", currency: "TZS", phonePrefix: "+255", timeZone: "Africa/Dar_es_Salaam", live: false, serviceAreas: [] },
  { code: "RW", name: "Rwanda", currency: "RWF", phonePrefix: "+250", timeZone: "Africa/Kigali", live: false, serviceAreas: [] },
  { code: "ZM", name: "Zambia", currency: "ZMW", phonePrefix: "+260", timeZone: "Africa/Lusaka", live: false, serviceAreas: [] },
  { code: "ZW", name: "Zimbabwe", currency: "USD", phonePrefix: "+263", timeZone: "Africa/Harare", live: false, serviceAreas: [] },
  { code: "CI", name: "Côte d’Ivoire", currency: "XOF", phonePrefix: "+225", timeZone: "Africa/Abidjan", live: false, serviceAreas: [] },
  { code: "SN", name: "Senegal", currency: "XOF", phonePrefix: "+221", timeZone: "Africa/Dakar", live: false, serviceAreas: [] },
  { code: "CM", name: "Cameroon", currency: "XAF", phonePrefix: "+237", timeZone: "Africa/Douala", live: false, serviceAreas: [] },
];

export const countryByCode = (c: string) => countries.find((x) => x.code === c) ?? countries[0]!;
