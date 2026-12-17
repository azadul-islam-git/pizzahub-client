"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  ShieldCheck,
  Mail,
  UserRound,
  CalendarDays,
  Shield,
  Loader2,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

interface AdminProfile {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  role: string;
  createdAt?: string;
}

export default function AdminProfileSettingsPage() {
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminProfile = async () => {
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication failed. Please sign in again.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/admin/profile`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          },
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load admin profile.");
        }

        setAdmin(result.profile);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Something went wrong.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdminProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-red-600" />
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <ShieldCheck className="mb-4 h-12 w-12 text-gray-400" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Profile unavailable
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          We couldn&apos;t retrieve your admin information.
        </p>
      </div>
    );
  }

  const profileDetails = [
    {
      label: "Full Name",
      value: admin.name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: admin.email,
      icon: Mail,
    },
    {
      label: "Account Role",
      value: "Administrator",
      icon: Shield,
    },
    {
      label: "Account Created",
      value: admin.createdAt
        ? new Date(admin.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "Not available",
      icon: CalendarDays,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8">
      {/* Page Heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-red-600">
          <ShieldCheck size={18} />
          Admin Account
        </div>

        <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
          Profile Settings
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          View your administrator account information.
        </p>
      </div>

      {/* Profile Overview */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="h-32 bg-linear-to-r from-red-700 via-red-600 to-orange-500" />

        <div className="px-6 pb-7">
          <div className="-mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-orange-100 shadow-md dark:border-gray-900 dark:bg-gray-800">
              {admin.image ? (
                <Image
                  src={admin.image}
                  alt={admin.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              ) : (
                <span className="text-4xl font-bold text-red-600">
                  {admin.name?.charAt(0).toUpperCase() || "A"}
                </span>
              )}
            </div>

            <div className="pb-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {admin.name}
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {admin.email}
              </p>
            </div>

            <div className="mt-2 sm:ml-auto sm:mt-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-400">
                <ShieldCheck size={15} />
                Administrator
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Account Information */}
      <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-8">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Account Information
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Your registered administrator details.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {profileDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-800/50"
              >
                <div className="mb-3 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Icon size={17} className="text-red-600" />
                  {item.label}
                </div>

                <p className="wrap-break-word font-semibold text-gray-900 dark:text-white">
                  {item.value || "Not available"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Security Notice */}
      <div className="flex gap-3 rounded-xl border border-orange-200 bg-orange-50 p-5 dark:border-orange-900/50 dark:bg-orange-950/20">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Administrator Account
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            This page displays your administrator account information. Profile
            details are view-only and cannot be changed from this page.
          </p>
        </div>
      </div>
    </main>
  );
}
