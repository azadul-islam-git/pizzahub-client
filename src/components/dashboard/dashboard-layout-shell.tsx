"use client";

import { useState } from "react";

import DashboardSidebar from "./dashboard-sidebar";
import DashboardHeader from "./dashboard-header";
import DashboardMobileSidebar from "./dashboard-mobile-sidebar";

type DashboardRole = "vendor" | "customer" | "admin";

interface DashboardLayoutShellProps {
  children: React.ReactNode;
  role: DashboardRole;
  userName: string;
  userImage?: string | null;
}

const roleLabels: Record<DashboardRole, string> = {
  vendor: "Vendor Dashboard",
  customer: "Customer Dashboard",
  admin: "Admin Dashboard",
};

const roleDescriptions: Record<DashboardRole, string> = {
  vendor: "Manage your restaurant and keep everything running smoothly.",
  customer: "Track your orders and enjoy your PizzaHub experience.",
  admin: "Manage and monitor the PizzaHub platform.",
};

export default function DashboardLayoutShell({
  children,
  role,
  userName,
  userImage,
}: DashboardLayoutShellProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#FFF9F3]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-70 shrink-0 lg:block">
        <DashboardSidebar role={role} />
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={roleLabels[role]}
          description={roleDescriptions[role]}
          userName={userName}
          userImage={userImage}
          role={role}
          onMenuClick={() => setIsMobileSidebarOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar */}
      <DashboardMobileSidebar
        role={role}
        open={isMobileSidebarOpen}
        setOpen={setIsMobileSidebarOpen}
      />
    </div>
  );
}
