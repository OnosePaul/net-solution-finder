import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { countryByCode, type Country, type CountryCode } from "@/data/countries";

const KEY = "wifistore.country.v1";
const Ctx = createContext<{ country: Country; setCountry: (c: CountryCode) => void } | null>(null);

export function CountryProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<CountryCode>("NG");
  useEffect(() => {
    const saved = localStorage.getItem(KEY);
    if (saved) setCode(saved as CountryCode);
  }, []);
  const setCountry = (c: CountryCode) => {
    setCode(c);
    localStorage.setItem(KEY, c);
  };
  return <Ctx.Provider value={{ country: countryByCode(code), setCountry }}>{children}</Ctx.Provider>;
}

export function useCountry() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCountry must be inside CountryProvider");
  return v;
}
