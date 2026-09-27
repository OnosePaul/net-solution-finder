import { ShieldAlert } from "lucide-react";
import { departmentForGroup, type CategoryGroup } from "@/data/catalog";

export function SafetyNotices({ group, className = "" }: { group: CategoryGroup; className?: string }) {
  const notices = departmentForGroup(group).notices;
  if (!notices.length) return null;
  return (
    <div className={`rounded-xl border bg-warning/10 p-4 text-sm ${className}`} role="note">
      <ul className="space-y-1.5">
        {notices.map((n) => (
          <li key={n} className="flex items-start gap-2">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warning" /> {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
