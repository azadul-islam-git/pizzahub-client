"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

import {
  Users,
  Store,
  UserRound,
  Pizza,
  Clock3,
  Receipt,
  ArrowUpRight,
  ShieldCheck,
  ClipboardList,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    title: "Total Users",
    key: "totalUsers",
    description: "All registered accounts",
    icon: Users,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Total Vendors",
    key: "totalVendors",
    description: "Restaurant owners",
    icon: Store,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    title: "Total Customers",
    key: "totalCustomers",
    description: "Registered customers",
    icon: UserRound,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    title: "Total Menu Items",
    key: "totalMenuItems",
    description: "All submitted items",
    icon: Pizza,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    title: "Pending Menu Items",
    key: "pendingMenuItems",
    description: "Waiting for approval",
    icon: Clock3,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
  {
    title: "Transactions",
    key: "totalTransactions",
    description: "Platform transactions",
    icon: Receipt,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
] as const;

type Statistics = {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalMenuItems: number;
  pendingMenuItems: number;
  totalTransactions: number;
};

const quickActions = [
  {
    title: "Manage Users",
    description: "View and manage vendor and customer accounts.",
    href: "/dashboard/admin/manage-users",
    icon: Users,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Review Menu Items",
    description: "Review submitted items and manage their approval.",
    href: "/dashboard/admin/manage-menu-items",
    icon: Pizza,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  {
    title: "View Transactions",
    description: "Monitor vendor subscription transactions.",
    href: "/dashboard/admin/transactions",
    icon: Receipt,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
];

export default function AdminDashboardPage() {
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Please sign in to access dashboard statistics.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/admin/dashboard-stats`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          },
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to retrieve dashboard statistics.",
          );
        }

        setStatistics(result.statistics);
      } catch (error) {
        console.error("Admin dashboard statistics error:", error);

        toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong while loading dashboard statistics.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#471014] via-[#711D1D] to-[#A92F26] p-6 text-white shadow-lg shadow-red-950/10 sm:p-9">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-orange-100 backdrop-blur-sm">
            <ShieldCheck size={14} />
            Administration Center
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Welcome to PizzaHub Admin!
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
            Manage your platform, oversee restaurant activity, review menu
            submissions, and keep everything running smoothly.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dashboard/admin/manage-menu-items"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#8E261F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md"
            >
              <Pizza size={17} />
              Review Menu Items
            </Link>

            <Link
              href="/dashboard/admin/manage-users"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
            >
              Manage Users
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-16 hidden size-80 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:flex">
          <div className="flex size-56 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <ShieldCheck
              size={110}
              strokeWidth={0.8}
              className="text-white/20"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-20 right-20 size-48 rounded-full bg-orange-400/10 blur-3xl" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
            <Sparkles size={16} />
            Platform Insights
          </div>

          <h3 className="font-heading text-xl font-bold text-[#351011]">
            Platform Overview
          </h3>

          <p className="mt-1 text-sm text-[#927D74]">
            A quick look at your PizzaHub platform activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            const value = statistics?.[stat.key];

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#6B2118]/5"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex size-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                  >
                    <Icon size={21} className={stat.iconColor} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#C8B8AD] transition-colors group-hover:text-[#C94B27]"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#927D74]">
                    {stat.title}
                  </p>

                  <h4 className="mt-1 font-heading text-3xl font-bold text-[#351011]">
                    {loading ? (
                      <span className="inline-block h-9 w-16 animate-pulse rounded-lg bg-[#F0E5DA]" />
                    ) : (
                      (value ?? "—")
                    )}
                  </h4>

                  <p className="mt-2 text-xs text-[#A6958B]">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Management */}
      <section>
        <div className="mb-5">
          <h3 className="font-heading text-xl font-bold text-[#351011]">
            Quick Management
          </h3>

          <p className="mt-1 text-sm text-[#927D74]">
            Access your main administration tools.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group flex items-center gap-4 rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg"
              >
                <div
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${action.iconBg} transition-transform group-hover:scale-110`}
                >
                  <Icon size={23} className={action.iconColor} />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-heading font-bold text-[#351011]">
                    {action.title}
                  </h4>

                  <p className="mt-1 text-xs leading-5 text-[#927D74]">
                    {action.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-[#C8B8AD] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C94B27]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Admin Notice */}
      <section className="flex gap-4 rounded-2xl border border-orange-100 bg-orange-50/70 p-5 sm:p-6">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#C94B27] shadow-sm">
          <ClipboardList size={22} />
        </div>

        <div>
          <h4 className="font-heading font-bold text-[#6B2118]">
            Keep Your Platform Healthy
          </h4>

          <p className="mt-1 text-sm leading-6 text-[#927D74]">
            Review pending menu submissions regularly and monitor platform users
            and transactions to maintain a reliable PizzaHub experience.
          </p>
        </div>
      </section>

      <p className="text-center text-xs text-[#A18D82]">
        {loading
          ? "Loading platform statistics..."
          : "Platform statistics are updated whenever you open the dashboard."}
      </p>
    </div>
  );
}
