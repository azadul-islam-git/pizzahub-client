"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import Link from "next/link";
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  Pizza,
  ArrowRight,
  Utensils,
  MapPin,
  Sparkles,
} from "lucide-react";

interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  acceptedOrders: number;
  rejectedOrders: number;
}

export default function CustomerDashboardPage() {
  const [statistics, setStatistics] = useState<DashboardStats>({
    totalOrders: 0,
    pendingOrders: 0,
    acceptedOrders: 0,
    rejectedOrders: 0,
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication failed. Please sign in again.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/customer/dashboard`,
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
        console.error("Dashboard statistics error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  const stats = [
    {
      title: "Total Orders",
      value: statistics.totalOrders,
      description: "All your orders",
      icon: ShoppingBag,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
    {
      title: "Pending Orders",
      value: statistics.pendingOrders,
      description: "Waiting for confirmation",
      icon: Clock3,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      title: "Accepted Orders",
      value: statistics.acceptedOrders,
      description: "Confirmed by restaurants",
      icon: CheckCircle2,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      title: "Rejected Orders",
      value: statistics.rejectedOrders,
      description: "Orders not accepted",
      icon: XCircle,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#711D1D] via-[#982D25] to-[#C94B27] p-6 text-white shadow-lg shadow-red-950/10 sm:p-9">
        <div className="relative z-10 max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-orange-100 backdrop-blur-sm">
            <Sparkles size={14} />
            Your PizzaHub space
          </div>

          <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
            Good food, great moments!
          </h2>

          <p className="mt-3 max-w-md text-sm leading-7 text-white/75 sm:text-base">
            Your next favorite pizza is just around the corner. Explore local
            restaurants, discover delicious menus, and keep track of your orders
            right here.
          </p>

          <Link
            href="/menu"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#8E261F] transition hover:bg-orange-50"
          >
            <Pizza size={17} />
            Explore Pizza Menu
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-12 hidden size-80 items-center justify-center rounded-full border border-white/10 bg-white/5 lg:flex">
          <div className="flex size-56 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <Pizza size={115} strokeWidth={0.8} className="text-white/20" />
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-20 right-20 size-48 rounded-full bg-orange-400/10 blur-3xl" />
      </section>

      {/* Order Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="font-heading text-xl font-bold text-[#351011]">
            Your Order Overview
          </h2>

          <p className="mt-1 text-sm text-[#927D74]">
            Keep an eye on your PizzaHub activity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

                  <ArrowRight
                    size={17}
                    className="text-[#C8B8AD] transition-colors group-hover:text-[#C94B27]"
                  />
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#927D74]">
                    {stat.title}
                  </p>

                  <h3 className="mt-1 font-heading text-3xl font-bold text-[#351011]">
                    {isLoading ? "—" : stat.value}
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

      {/* Quick Actions */}
      <section>
        <div className="mb-5">
          <h2 className="font-heading text-xl font-bold text-[#351011]">
            Explore PizzaHub
          </h2>

          <p className="mt-1 text-sm text-[#927D74]">
            Everything you need for your next delicious experience.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Browse Menu */}
          <Link
            href="/menu"
            className="group flex items-center gap-5 rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-6"
          >
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-[#C94B27] transition-transform group-hover:scale-110">
              <Utensils size={27} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-lg font-bold text-[#351011]">
                Browse Menu
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#927D74]">
                Discover delicious pizzas and local restaurants.
              </p>
            </div>

            <ArrowRight
              size={20}
              className="shrink-0 text-[#C8B8AD] transition-all group-hover:translate-x-1 group-hover:text-[#C94B27]"
            />
          </Link>

          {/* My Orders */}
          <Link
            href="/dashboard/customer/my-orders"
            className="group flex items-center gap-5 rounded-2xl border border-[#F0E5DA] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg sm:p-6"
          >
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 transition-transform group-hover:scale-110">
              <ShoppingBag size={27} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-lg font-bold text-[#351011]">
                My Orders
              </h3>

              <p className="mt-1 text-sm leading-6 text-[#927D74]">
                Track your orders and check their latest status.
              </p>
            </div>

            <ArrowRight
              size={20}
              className="shrink-0 text-[#C8B8AD] transition-all group-hover:translate-x-1 group-hover:text-[#C94B27]"
            />
          </Link>
        </div>
      </section>

      {/* Bottom Information */}
      <section className="relative overflow-hidden rounded-2xl border border-[#F0E5DA] bg-white p-6 sm:p-8">
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-[#C94B27]">
            <MapPin size={24} />
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-[#351011]">
              Discover pizza shops around you
            </h3>

            <p className="mt-1 max-w-xl text-sm leading-6 text-[#927D74]">
              Explore available menu items by location and find something
              delicious near your area.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#C94B27] transition hover:text-[#87221D] sm:ml-auto"
          >
            Explore Menu
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <p className="text-center text-xs text-[#A18D82]">
        Your PizzaHub dashboard is up to date. Enjoy exploring!
      </p>
    </div>
  );
}
