"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  PlusCircle,
  Pizza,
  ShoppingBag,
  ClipboardList,
  CreditCard,
  Users,
  Receipt,
  Settings,
  ChevronRight,
} from "lucide-react";

import Logo from "@/components/shared/logo";

type DashboardRole = "vendor" | "customer" | "admin";

interface DashboardSidebarProps {
  role: DashboardRole;
  onNavigate?: () => void;
}

const navigationItems = {
  vendor: [
    {
      label: "Overview",
      href: "/dashboard/vendor",
      icon: LayoutDashboard,
    },
    {
      label: "Add Menu Item",
      href: "/dashboard/vendor/add-menu-item",
      icon: PlusCircle,
    },
    {
      label: "My Menu Items",
      href: "/dashboard/vendor/my-menu-items",
      icon: Pizza,
    },
    {
      label: "Customer Orders",
      href: "/dashboard/vendor/customer-orders",
      icon: ClipboardList,
    },
    {
      label: "Subscription",
      href: "/dashboard/vendor/subscription",
      icon: CreditCard,
    },
    {
      label: "Profile Settings",
      href: "/dashboard/vendor/profile-settings",
      icon: Settings,
    },
  ],

  customer: [
    {
      label: "Overview",
      href: "/dashboard/customer",
      icon: LayoutDashboard,
    },
    {
      label: "My Orders",
      href: "/dashboard/customer/my-orders",
      icon: ShoppingBag,
    },
    {
      label: "Profile Settings",
      href: "/dashboard/customer/profile-settings",
      icon: Settings,
    },
  ],

  admin: [
    {
      label: "Overview",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Manage Users",
      href: "/dashboard/admin/manage-users",
      icon: Users,
    },
    {
      label: "Manage Menu Items",
      href: "/dashboard/admin/manage-menu-items",
      icon: Pizza,
    },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: Receipt,
    },
  ],
};

const roleLabels = {
  vendor: "Restaurant Owner",
  customer: "Food Lover",
  admin: "Administrator",
};

export default function DashboardSidebar({
  role,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  const items = navigationItems[role];

  return (
    <aside className="flex h-full w-full flex-col bg-[#351011] text-white">
      {/* Brand */}
      <div className="border-b border-white/10 px-6 py-7">
        <div onClick={onNavigate}>
          <Logo />
        </div>

        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-orange-300">
            {roleLabels[role]}
          </p>
          <p className="mt-1 text-sm text-white/50">Your PizzaHub workspace</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-7">
        <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
          Workspace
        </p>

        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#F97316] text-white shadow-lg shadow-orange-950/20"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dashboard-sidebar-active"
                    className="absolute inset-0 rounded-xl bg-[#F97316]"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <Icon
                  size={19}
                  className={`relative z-10 shrink-0 ${
                    isActive
                      ? "text-white"
                      : "text-white/55 group-hover:text-orange-300"
                  }`}
                />

                <span className="relative z-10 flex-1">{item.label}</span>

                <ChevronRight
                  size={16}
                  className={`relative z-10 transition-transform ${
                    isActive
                      ? "translate-x-0 text-white"
                      : "-translate-x-1 text-transparent group-hover:translate-x-0 group-hover:text-white/50"
                  }`}
                />
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <Settings size={18} />
          <span>Back to Website</span>
        </Link>
      </div>
    </aside>
  );
}
