import {
  Antenna, BatteryCharging, BatteryFull, Bell, Cable, Cctv, DoorOpen, Fingerprint, HardDrive, KeyRound, Lamp,
  Monitor, Network, RadioTower, Router, Server, ShieldCheck, Siren, Smartphone, Sun, ToggleRight, Waypoints,
  Wifi, WifiHigh, Wrench, Zap, Radar,
} from "lucide-react";
import type { IconKey, Product } from "@/data/catalog";
import { cn } from "@/lib/utils";

const icons: Record<IconKey, typeof Router> = {
  router: Router, mifi: Smartphone, mesh: WifiHigh, extender: Wifi, switch: Network, ap: RadioTower,
  firewall: ShieldCheck, fibre: Waypoints, rack: Server, cable: Cable, tool: Wrench, mount: Antenna,
  camera: Cctv, recorder: HardDrive, drive: HardDrive, doorbell: Bell, lock: KeyRound, biometric: Fingerprint,
  alarm: Siren, sensor: Radar, monitor: Monitor, inverter: Zap, battery: BatteryFull, solar: Sun,
  power: BatteryCharging, light: Lamp, breaker: ToggleRight,
};
export const DoorIcon = DoorOpen;

export function DeviceTile({
  product, className, size = "md", priority = false,
}: { product: Pick<Product, "icon" | "accent" | "name"> & { image?: string }; className?: string; size?: "sm" | "md" | "lg"; priority?: boolean }) {
  if (product.image) {
    return (
      <div className={cn("flex items-center justify-center overflow-hidden rounded-lg bg-card p-3", className)}>
        <img src={product.image} alt={product.name} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" width={640} height={640} className="max-h-full max-w-full object-contain" />
      </div>
    );
  }
  const Icon = icons[product.icon];
  const tile = product.accent === 1 ? "tile-1" : product.accent === 2 ? "tile-2" : "tile-3";
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden rounded-lg", tile, className)} role="img" aria-label={product.name}>
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(transparent_95%,currentColor_95%),linear-gradient(90deg,transparent_95%,currentColor_95%)] [background-size:24px_24px] text-ink-foreground" />
      <Icon strokeWidth={1.25} className={cn("relative text-ink-foreground", size === "sm" ? "size-7" : size === "lg" ? "size-20" : "size-12")} />
    </div>
  );
}
