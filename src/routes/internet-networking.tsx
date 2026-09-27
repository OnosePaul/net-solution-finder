import { createFileRoute } from "@tanstack/react-router";
import { DepartmentPage, departmentHead } from "@/components/department-page";

export const Route = createFileRoute("/internet-networking")({
  head: () => departmentHead("networking"),
  component: () => <DepartmentPage id="networking" />,
});
