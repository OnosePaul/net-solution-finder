import { createFileRoute } from "@tanstack/react-router";
import { DepartmentPage, departmentHead } from "@/components/department-page";

export const Route = createFileRoute("/security-surveillance")({
  head: () => departmentHead("security"),
  component: () => <DepartmentPage id="security" />,
});
