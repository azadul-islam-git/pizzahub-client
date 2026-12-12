"use client";

import Image from "next/image";
import { Menu } from "lucide-react";

type DashboardRole = "vendor" | "customer" | "admin";

interface DashboardHeaderProps {
  title: string;
  description: string;
  userName: string;
  userImage?: string | null;
  role: DashboardRole;
  onMenuClick?: () => void;
}

const roleLabels: Record<DashboardRole, string> = {
  vendor: "Restaurant Owner",
  customer: "Food Lover",
  admin: "Administrator",
};

export default function DashboardHeader({
  title,
  description,
  userName,
  userImage,
  role,
  onMenuClick,
}: DashboardHeaderProps) {
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-[#EADFD5] bg-[#FFFDF9]/90 backdrop-blur-xl">
      <div className="flex min-h-20 items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Page Information */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#EADFD5] bg-white text-[#351011] transition-colors hover:bg-orange-50 lg:hidden"
            aria-label="Open dashboard menu"
          >
            <Menu size={21} />
          </button>

          <div className="min-w-0">
            <h1 className="truncate font-heading text-xl font-bold text-[#351011] sm:text-2xl">
              {title}
            </h1>
            <p className="mt-0.5 hidden truncate text-sm text-[#8A7770] sm:block">
              {description}
            </p>
          </div>
        </div>

        {/* User Information */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="max-w-40 truncate text-sm font-semibold text-[#351011]">
              {userName}
            </p>
            <p className="mt-0.5 text-xs text-[#A16B50]">{roleLabels[role]}</p>
          </div>

          <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-orange-200 bg-orange-100 text-sm font-bold text-[#A52A22]">
            {userImage ? (
              <Image
                src={userImage}
                alt={userName}
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              initials || "U"
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
