import { requireDashboardRole } from "@/lib/dashboard-guard";

export default async function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireDashboardRole("customer");

  return <>{children}</>;
}
