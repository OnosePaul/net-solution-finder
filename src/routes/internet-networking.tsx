import { createFileRoute } from "@tanstack/react-router";
import { DepartmentPage, departmentHead } from "@/components/department-page";
import { departmentQuery } from '@/lib/catalogue-queries';

export const Route = createFileRoute("/internet-networking")({
  loader: async ({ context }) => { await context.queryClient.ensureQueryData(departmentQuery('networking')); },
  errorComponent: () => <div role="alert" className="container-page py-10">Products could not be loaded. Please refresh.</div>,
  notFoundComponent: () => <div className="container-page py-10">Department not found.</div>,
  head: () => departmentHead("networking"),
  component: () => <DepartmentPage id="networking" />,
});
