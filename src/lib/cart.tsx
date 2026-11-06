import { useOverridesVersion } from "@/lib/overrides";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { effectivePrice, productBySlug } from "@/data/catalog";

export type CartLine = { slug: string; qty: number; installation?: boolean };

type CartValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  installationTotal: number;
  total: number;
  add: (slug: string, qty?: number, installation?: boolean) => void;
  setQty: (slug: string, qty: number) => void;
  toggleInstallation: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const INSTALLATION_FEE = 35000;
const STORAGE_KEY = "wifistore.cart.v1";

// Keep one context across hot reloads so the provider and hook never get out of sync.
const g = globalThis as { __wsCartContext?: React.Context<CartValue | null> };
const CartContext = (g.__wsCartContext ??= createContext<CartValue | null>(null));

export function CartProvider({ children }: { children: ReactNode }) {
  const overridesVersion = useOverridesVersion();
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const add = useCallback((slug: string, qty = 1, installation = false) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug);
      if (existing) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: l.qty + qty, installation: l.installation || installation } : l,
        );
      }
      return [...prev, { slug, qty, installation }];
    });
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      qty <= 0 ? prev.filter((l) => l.slug !== slug) : prev.map((l) => (l.slug === slug ? { ...l, qty } : l)),
    );
  }, []);

  const toggleInstallation = useCallback((slug: string) => {
    setLines((prev) => prev.map((l) => (l.slug === slug ? { ...l, installation: !l.installation } : l)));
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartValue>(() => {
    let subtotal = 0;
    let installationTotal = 0;
    let count = 0;
    for (const line of lines) {
      const product = productBySlug(line.slug);
      if (!product) continue;
      subtotal += effectivePrice(product) * line.qty;
      if (line.installation) installationTotal += INSTALLATION_FEE;
      count += line.qty;
    }
    return {
      lines,
      count,
      subtotal,
      installationTotal,
      total: subtotal + installationTotal,
      add,
      setQty,
      toggleInstallation,
      remove,
      clear,
    };
  }, [lines, overridesVersion, add, setQty, toggleInstallation, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export { INSTALLATION_FEE };
