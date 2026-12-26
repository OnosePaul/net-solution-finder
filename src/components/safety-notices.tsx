import { TriangleAlert } from "lucide-react";
import { departmentById, SOLAR_DISCLAIMER, type DepartmentId } from "@/data/catalog-metadata";

/** `solar` set: the solar note shows only when true (a product or category that is, or is not, solar). */
export function SafetyNotices({ dept, className = "", solar }: { dept: DepartmentId; className?: string; solar?: boolean }) {
  const base = departmentById(dept).notices;
  const notices = solar === undefined ? base : [...base.filter((n) => n !== SOLAR_DISCLAIMER), ...(solar ? [SOLAR_DISCLAIMER] : [])];
  if (!notices.length) return null;
  return (
    <div role="note" className={`space-y-1.5 rounded-lg border border-warning/50 bg-warning/10 p-4 text-sm ${className}`}>
      {notices.map((n) => (
        <p key={n} className="flex gap-2">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-warning" /> {n}
        </p>
      ))}
    </div>
  );
}
