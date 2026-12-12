"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  LayoutDashboard,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Logo from "@/components/shared/logo";

type UserRole = "customer" | "vendor" | "admin";

const publicLinks = [
  { name: "Home", href: "/" },
  { name: "Browse Menu", href: "/menu" },
];

const getDashboardPath = (role: UserRole) => {
  return `/dashboard/${role}`;
};

const getDashboardLabel = (role: string) => {
  switch (role) {
    case "vendor":
      return "Vendor Dashboard";
    case "customer":
      return "Customer Dashboard";
    case "admin":
      return "Admin Dashboard";
    default:
      return "Dashboard";
  }
};

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();

  // Reactive Better Auth session
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role as UserRole | undefined;

  const dashboardPath = role ? getDashboardPath(role) : "/";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Unable to sign out.");
        return;
      }

      toast.success("You have signed out successfully.");
      router.replace("/");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const renderNavLink = (link: { name: string; href: string }) => (
    <Link
      key={link.href}
      href={link.href}
      className={`relative px-2 py-3 text-sm font-semibold transition-colors duration-200 ${
        isActive(link.href) ? "text-[#FDBA74]" : "text-[#FDE7D5]"
      }`}
    >
      {link.name}

      {isActive(link.href) && (
        <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[#F97316]" />
      )}
    </Link>
  );

  const renderMobileLink = (link: { name: string; href: string }) => (
    <SheetClose
      key={link.href}
      nativeButton={false}
      render={<Link href={link.href} />}
      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-white/10 ${
        isActive(link.href) ? "text-[#FDBA74]" : "text-[#FDE7D5]"
      }`}
    >
      {link.name}

      {isActive(link.href) && (
        <span className="size-1.5 rounded-full bg-[#F97316]" />
      )}
    </SheetClose>
  );

  return (
    <header className="border-b border-white/15 bg-[#C8312B] text-[#FFF7ED] shadow-lg shadow-[#7F1722]/15">
      <nav className="mx-auto flex h-19 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Logo className="h-8 w-auto" preload />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-3 md:flex">
          {publicLinks.map(renderNavLink)}

          {isPending ? (
            <div className="mx-3 h-8 w-24 animate-pulse rounded-full bg-white/10" />
          ) : user && role ? (
            <>
              <Link
                href="/dashboard"
                className={`px-3 py-3 text-sm font-semibold transition-colors duration-200 ${
                  pathname.startsWith("/dashboard")
                    ? "text-[#FDBA74]"
                    : "text-[#FDE7D5] hover:text-white"
                }`}
              >
                {getDashboardLabel(role)}
              </Link>
              <div className="mx-1 h-7 w-px bg-white/20" />

              {/* Profile Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-3 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF6E5]">
                  <div className="flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#FFF0DF] text-sm font-bold text-[#A51F2D]">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name || "User profile"}
                        width={32}
                        height={32}
                        className="size-full object-cover"
                      />
                    ) : (
                      user.name?.charAt(0).toUpperCase() || "U"
                    )}
                  </div>

                  <span className="max-w-28 truncate text-sm font-semibold text-white">
                    {user.name}
                  </span>

                  <ChevronDown size={15} />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-60 border-[#E8D8CB] bg-[#FFF7ED] p-2 text-[#321A1A]"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-3 py-2">
                      <p className="truncate text-sm font-bold">{user.name}</p>

                      <p className="truncate text-xs font-normal text-[#92796E]">
                        {user.email}
                      </p>

                      <p className="mt-1 text-xs font-semibold capitalize text-[#A51F2D]">
                        {role} account
                      </p>
                    </DropdownMenuLabel>

                    <DropdownMenuItem
                      onClick={() =>
                        router.push(`${dashboardPath}/profile-settings`)
                      }
                      className="cursor-pointer gap-2 rounded-lg focus:bg-[#FFF0DF] focus:text-[#A51F2D]"
                    >
                      <Settings size={16} />
                      Profile Settings
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="bg-[#E8D8CB]" />

                  <DropdownMenuGroup>
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer gap-2 rounded-lg text-red-600 focus:bg-red-50 focus:text-red-700"
                    >
                      <LogOut size={16} />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <div className="mx-1 h-7 w-px bg-white/20" />

              {/* Sign In */}
              <Link
                href="/sign-in"
                className="group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-full border border-white/30 px-6 font-semibold text-[#FFF7ED] transition-[border-color,transform] duration-300 hover:border-[#FFF6E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF6E5] active:scale-95"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-[#FFF6E5] transition-transform duration-300 group-hover:translate-y-0" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#C8312B]">
                  Sign In
                </span>
              </Link>

              {/* Sign Up */}
              <Link
                href="/sign-up"
                className="group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F97316] px-6 font-bold text-white shadow-md shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-[#F97316]/40 active:scale-95"
              >
                <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/30 transition-transform duration-700 group-hover:translate-x-[500%]" />
                <span className="relative z-10">Sign Up</span>
                <ArrowUpRight
                  size={16}
                  className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="group size-10 rounded-full border-white/20 bg-white/10 text-white shadow-none hover:bg-white/20 hover:text-white md:hidden"
              />
            }
          >
            <Menu size={21} className="group-data-popup-open:hidden" />
            <X size={21} className="hidden group-data-popup-open:block" />
          </SheetTrigger>

          <SheetContent
            side="right"
            showCloseButton={false}
            className="w-full gap-0 border-white/10 bg-[#C8312B] text-[#FFF7ED] sm:max-w-sm"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-white/10 px-5 py-4">
              <SheetTitle className="font-heading text-lg font-bold text-[#FFF7ED]">
                Menu
              </SheetTitle>

              <SheetClose
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Close navigation menu"
                    className="rounded-full text-[#FFF7ED] hover:bg-white/15 hover:text-white"
                  />
                }
              >
                <X size={21} />
              </SheetClose>
            </SheetHeader>

            <nav className="flex flex-1 flex-col gap-2 overflow-y-auto px-5 py-4">
              {publicLinks.map(renderMobileLink)}

              {isPending ? (
                <div className="my-3 h-10 animate-pulse rounded-xl bg-white/10" />
              ) : user && role ? (
                <>
                  <div className="my-2 border-t border-white/10" />

                  {/* Mobile Profile */}
                  <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
                    <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FFF0DF] text-base font-bold text-[#A51F2D]">
                      {user.image ? (
                        <Image
                          src={user.image}
                          alt={user.name || "User profile"}
                          width={44}
                          height={44}
                          className="size-full object-cover"
                        />
                      ) : (
                        user.name?.charAt(0).toUpperCase() || "U"
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-[#FDE7D5]">
                        {user.email}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold capitalize text-[#FDBA74]">
                        {role} account
                      </p>
                    </div>
                  </div>

                  <SheetClose
                    nativeButton={false}
                    render={<Link href="/dashboard" />}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#FDE7D5] transition-colors hover:bg-white/10"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </SheetClose>

                  <SheetClose
                    nativeButton={false}
                    render={<Link href={`${dashboardPath}/profile-settings`} />}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#FDE7D5] transition-colors hover:bg-white/10"
                  >
                    <Settings size={17} />
                    Profile Settings
                  </SheetClose>

                  <div className="my-2 border-t border-white/10" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex h-11 w-full items-center gap-3 rounded-xl px-4 text-sm font-semibold text-red-100 transition-colors hover:bg-white/10"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <div className="my-2 border-t border-white/10" />

                  <SheetClose
                    nativeButton={false}
                    render={<Link href="/sign-in" />}
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-white/20 font-semibold text-white transition-all duration-200 hover:border-[#FFF6E5] hover:bg-[#FFF6E5] hover:text-[#C8312B]"
                  >
                    Sign In
                  </SheetClose>

                  <SheetClose
                    nativeButton={false}
                    render={<Link href="/sign-up" />}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] font-bold text-white transition-all duration-200 hover:bg-[#EA580C]"
                  >
                    Create Account
                    <ArrowUpRight size={16} />
                  </SheetClose>
                </>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Navbar;
