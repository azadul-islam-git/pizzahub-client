"use client";

import type { Dispatch, SetStateAction } from "react";

import DashboardSidebar from "./dashboard-sidebar";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type DashboardRole = "vendor" | "customer" | "admin";

interface DashboardMobileSidebarProps {
  role: DashboardRole;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function DashboardMobileSidebar({
  role,
  open,
  setOpen,
}: DashboardMobileSidebarProps) {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="left"
        className="w-72.5 max-w-[85vw] border-0 bg-[#351011] p-0 text-white"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>PizzaHub Dashboard Navigation</SheetTitle>
          <SheetDescription>
            Navigate through your dashboard pages.
          </SheetDescription>
        </SheetHeader>

        <DashboardSidebar role={role} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
