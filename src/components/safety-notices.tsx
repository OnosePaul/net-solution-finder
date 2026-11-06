import { TriangleAlert } from "lucide-react";
import { departmentById, type DepartmentId } from "@/data/catalog-metadata";

export function SafetyNotices({ dept, className = "" }: { dept: DepartmentId; className?: string }) {
  const notices = departmentById(dept).notices;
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
