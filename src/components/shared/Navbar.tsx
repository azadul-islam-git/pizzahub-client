"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Logo from "@/components/shared/logo";

const Navbar = () => {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="border-b border-white/15 bg-[#C8312B] text-[#FFF7ED] shadow-lg shadow-[#7F1722]/15">
      <nav className="mx-auto flex h-19 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Logo className="h-8 w-auto" preload />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-3 md:flex">
          {navLinks.map((link) => (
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
          ))}

          <div className="mx-1 h-7 w-px bg-white/20" />

          {/* Sign In*/}
          <Link
            href="/sign-in"
            className="group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-full border border-white/30 px-6 font-semibold text-[#FFF7ED] transition-[border-color,transform] duration-300 hover:border-[#FFF6E5] focus-visible:border-[#FFF6E5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF6E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#C8312B] active:scale-95 motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-y-full rounded-full bg-[#FFF6E5] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
            />
            <span className="relative z-10 transition-colors duration-300 group-hover:text-[#C8312B] group-focus-visible:text-[#C8312B] motion-reduce:transition-none">
              Sign In
            </span>
          </Link>

          {/* Sign Up */}
          <Link
            href="/sign-up"
            className="group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F97316] px-6 font-bold text-white shadow-md shadow-black/10 transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-[#F97316]/40 focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF6E5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#C8312B] active:translate-y-0 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-[500%] motion-reduce:hidden"
            />
            <span className="relative z-10">Sign Up</span>
            <ArrowUpRight
              size={16}
              className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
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
              {navLinks.map((link) => (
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
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  )}
                </SheetClose>
              ))}

              <div className="my-2 border-t border-white/10" />

              {/* Sign in and Sign up */}
              <SheetClose
                nativeButton={false}
                render={<Link href="/sign-in" />}
                className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-white/20 bg-transparent font-semibold text-white shadow-none transition-all duration-200 hover:border-[#FFF6E5] hover:bg-[#FFF6E5] hover:text-[#C8312B] active:scale-[0.98] active:bg-[#FFF6E5] active:text-[#C8312B] motion-reduce:transition-none"
              >
                Sign In
              </SheetClose>

              <SheetClose
                nativeButton={false}
                render={<Link href="/sign-up" />}
                className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] font-bold text-white transition-all duration-200 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-[#F97316]/40 active:scale-[0.98] active:bg-[#EA580C] motion-reduce:transition-none"
              >
                Create Account
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Navbar;
