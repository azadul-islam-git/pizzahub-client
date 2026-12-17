import { requireDashboardRole } from "@/lib/dashboard-guard";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireDashboardRole("admin");

  return <>{children}</>;
}
