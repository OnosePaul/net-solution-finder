import {
  Antenna,
  BatteryCharging,
  BatteryFull,
  Cable,
  Cctv,
  Fingerprint,
  HardDrive,
  Network,
  RadioTower,
  Router,
  Smartphone,
  Sun,
  Wifi,
  WifiHigh,
  Zap,
} from "lucide-react";
import type { Product } from "@/data/catalog";
import { cn } from "@/lib/utils";

const icons = {
  router: Router,
  mifi: Smartphone,
  mesh: WifiHigh,
  extender: Wifi,
  switch: Network,
  ap: RadioTower,
  power: BatteryCharging,
  cable: Cable,
  mount: Antenna,
  camera: Cctv,
  recorder: HardDrive,
  biometric: Fingerprint,
  inverter: Zap,
  battery: BatteryFull,
  solar: Sun,
};

export function DeviceTile({
  product,
  className,
  size = "md",
}: {
  product: Pick<Product, "icon" | "accent" | "name">;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = icons[product.icon];
  const tile = product.accent === 1 ? "tile-1" : product.accent === 2 ? "tile-2" : "tile-3";
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl",
        tile,
        className,
      )}
      role="img"
      aria-label={product.name}
    >
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_20%,white,transparent_45%)]" />
      <Icon
        strokeWidth={1.25}
        className={cn(
          "relative text-ink-foreground/90",
          size === "sm" ? "size-8" : size === "lg" ? "size-20" : "size-12",
        )}
      />
    </div>
  );
}
