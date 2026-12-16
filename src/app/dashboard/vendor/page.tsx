"use client";

import { useEffect, useState } from "react";
import {
  Pizza,
  CheckCircle2,
  Clock3,
  ShoppingBag,
  Crown,
  ArrowUpRight,
  Plus,
  TrendingUp,
  XCircle,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import Link from "next/link";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

type MenuItem = {
  status: string;
  isAvailable: boolean;
};

type VendorOrder = {
  _id: string;
  status: "Pending" | "Accepted" | "Rejected";
};

export default function VendorDashboardPage() {
  const { data: session, isPending } = authClient.useSession();

  const [totalItems, setTotalItems] = useState(0);
  const [activeItems, setActiveItems] = useState(0);

  const [pendingOrders, setPendingOrders] = useState(0);
  const [acceptedOrders, setAcceptedOrders] = useState(0);
  const [rejectedOrders, setRejectedOrders] = useState(0);

  const [isLoading, setIsLoading] = useState(true);

  const user = session?.user;

  useEffect(() => {
    if (isPending) return;

    const fetchDashboardData = async () => {
      try {
        if (!API_BASE_URL) {
          throw new Error("API URL is not configured.");
        }

        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Unable to authenticate your request.");
        }

        const headers = {
          Authorization: `Bearer ${tokenData.token}`,
        };

        const [menuResponse, ordersResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/vendor/menu-items`, { headers }),
          fetch(`${API_BASE_URL}/api/vendor/orders`, { headers }),
        ]);

        const menuResult = await menuResponse.json();
        const ordersResult = await ordersResponse.json();

        if (!menuResponse.ok || menuResult.success === false) {
          throw new Error(menuResult.message || "Failed to load menu items.");
        }

        if (!ordersResponse.ok || !ordersResult.success) {
          throw new Error(
            ordersResult.message || "Failed to load vendor orders.",
          );
        }

        const items: MenuItem[] = menuResult.menuItems || [];

        const orders: VendorOrder[] = ordersResult.orders || [];

        setTotalItems(items.length);

        setActiveItems(
          items.filter(
            (item) => item.status === "Approved" && item.isAvailable === true,
          ).length,
        );

        setPendingOrders(
          orders.filter((order) => order.status === "Pending").length,
        );

        setAcceptedOrders(
          orders.filter((order) => order.status === "Accepted").length,
        );

        setRejectedOrders(
          orders.filter((order) => order.status === "Rejected").length,
        );
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to load dashboard statistics.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [isPending, user]);

  const firstName = user?.name?.trim().split(" ")[0] || "Pizza Partner";

  const subscriptionPlan = user?.subscriptionPlan || "free";

  const formattedPlan =
    subscriptionPlan.charAt(0).toUpperCase() + subscriptionPlan.slice(1);

  const isStatsLoading = isPending || (!!user && isLoading);

  const stats = [
    {
      title: "Total Menu Items",
      value: totalItems,
      description: "All your menu items",
      icon: Pizza,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
    {
      title: "Active Menu Items",
      value: activeItems,
      description: "Approved and available items",
      icon: CheckCircle2,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      description: "Waiting for your response",
      icon: Clock3,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      title: "Accepted Orders",
      value: acceptedOrders,
      description: "Orders you've accepted",
      icon: ShoppingBag,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Rejected Orders",
      value: rejectedOrders,
      description: "Orders you've rejected",
      icon: XCircle,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  const orderChartData = [
    {
      name: "Pending",
      value: pendingOrders,
      color: "#F59E0B",
    },
    {
      name: "Accepted",
      value: acceptedOrders,
      color: "#3B82F6",
    },
    {
      name: "Rejected",
      value: rejectedOrders,
      color: "#EF4444",
    },
  ];

  const totalVendorOrders = pendingOrders + acceptedOrders + rejectedOrders;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#711D1D] via-[#982D25] to-[#C94B27] p-6 text-white shadow-lg shadow-red-950/10 sm:p-9">
        <div className="relative z-10 max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-orange-100 backdrop-blur-sm">
            <TrendingUp size={14} />
            Your restaurant workspace
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Welcome back, <br className="sm:hidden" />
            {firstName}!
          </h2>

          <p className="mt-3 max-w-md text-sm leading-7 text-white/75 sm:text-base">
            Your restaurant journey starts here. Manage your menu, keep track of
            customer orders, and grow your business with PizzaHub.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dashboard/vendor/add-menu-item"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#8E261F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md"
            >
              <Plus size={17} />
              Add Menu Item
            </Link>

            <Link
              href="/dashboard/vendor/my-menu-items"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/20"
            >
              Manage Menu
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-10 -top-12 hidden size-72 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:flex">
          <div className="flex size-52 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <Pizza size={110} strokeWidth={0.8} className="text-white/20" />
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-20 right-24 size-48 rounded-full bg-orange-400/10 blur-3xl" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#351011]">
              Your Overview
            </h2>
            <p className="mt-1 text-sm text-[#927D74]">
              A quick look at your restaurant activity.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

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

                  <h3 className="mt-1 font-heading text-3xl font-bold text-[#351011]">
                    {isStatsLoading ? "..." : stat.value}
                  </h3>

                  <p className="mt-2 text-xs text-[#A6958B]">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subscription Plan */}
      <section className="overflow-hidden rounded-2xl border border-[#F0E0D0] bg-white shadow-sm">
        <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <Crown size={24} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B47A37]">
                Your Subscription
              </p>

              <h2 className="mt-1 font-heading text-2xl font-bold text-[#351011]">
                Current Plan:{" "}
                <span className="text-[#C94B27]">{formattedPlan}</span>
              </h2>

              <p className="mt-1 text-sm text-[#927D74]">
                Your current PizzaHub subscription plan.
              </p>
            </div>
          </div>

          <Link
            href="/dashboard/vendor/subscription"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#9E2F25] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7F211B] hover:shadow-md"
          >
            View Subscription
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Restaurant Analytics */}
      <section className="rounded-2xl border border-[#F0E5DA] bg-white p-6 shadow-sm sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
            <TrendingUp size={20} />
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-[#351011]">
              Restaurant Analytics
            </h2>
            <p className="mt-1 text-sm text-[#927D74]">
              Overview of your customer orders.
            </p>
          </div>
        </div>

        {isStatsLoading ? (
          <div className="mt-6 flex h-72 items-center justify-center text-sm text-[#927D74]">
            Loading analytics...
          </div>
        ) : totalVendorOrders === 0 ? (
          <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-[#EADFD5] bg-[#FFFBF6] px-5 text-center">
            <ShoppingBag size={32} className="text-[#D4B9A6]" />

            <h3 className="mt-3 font-semibold text-[#6B3A30]">
              No order data yet
            </h3>

            <p className="mt-1 max-w-sm text-sm leading-6 text-[#A18D82]">
              Your order analytics will appear here once customers start placing
              orders.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid items-center gap-6 lg:grid-cols-2">
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={110}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {orderChartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-[#927D74]">
                  Total Orders
                </p>
                <h3 className="mt-1 font-heading text-4xl font-bold text-[#351011]">
                  {totalVendorOrders}
                </h3>
              </div>

              {orderChartData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl bg-[#FFFBF6] p-4"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="size-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm font-medium text-[#6B3A30]">
                      {item.name} Orders
                    </span>
                  </div>

                  <span className="font-heading text-xl font-bold text-[#351011]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
