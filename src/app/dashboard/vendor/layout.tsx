import { requireDashboardRole } from "@/lib/dashboard-guard";

export default async function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireDashboardRole("vendor");

  return <>{children}</>;
}
