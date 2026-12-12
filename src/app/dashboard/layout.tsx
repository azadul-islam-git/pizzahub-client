import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import DashboardLayoutShell from "@/components/dashboard/dashboard-layout-shell";

type DashboardRole = "vendor" | "customer" | "admin";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Require authentication
  if (!session) {
    redirect("/sign-in");
  }

  const role = session.user.role;

  // Validate dashboard role
  if (role !== "vendor" && role !== "customer" && role !== "admin") {
    redirect("/");
  }

  return (
    <DashboardLayoutShell
      role={role as DashboardRole}
      userName={session.user.name}
      userImage={session.user.image}
    >
      {children}
    </DashboardLayoutShell>
  );
};

export default DashboardLayout;
