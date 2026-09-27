import { createFileRoute } from "@tanstack/react-router";
import { DepartmentPage, departmentHead } from "@/components/department-page";

export const Route = createFileRoute("/solar-backup-power")({
  head: () => departmentHead("power"),
  component: () => <DepartmentPage id="power" />,
});
