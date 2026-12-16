import Link from "next/link";
import { ArrowLeft, Pizza, Search } from "lucide-react";

import Logo from "@/components/shared/logo";

const NotFound = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFF7ED] px-5 py-16">
      {/* Background Decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#F97316]/10 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#A51F2D]/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        {/* Logo */}
        <div className="mb-12 flex justify-center">
          <Logo />
        </div>

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-[#FCE7D5]">
          <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#E9B99D]" />

          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-xl shadow-[#711D1D]/10">
            <Pizza size={76} strokeWidth={1.3} className="text-[#B83227]" />
          </div>

          <span className="absolute -right-1 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F97316] text-xl font-black text-white shadow-lg">
            ?
          </span>
        </div>

        {/* Error Message */}
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#F97316]">
          Error 404
        </p>

        <h1 className="font-heading text-4xl font-bold tracking-tight text-[#711D1D] sm:text-5xl">
          Oops! This slice
          <span className="mt-2 block text-[#B83227]">is missing.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#806D63] sm:text-base">
          Looks like this page has disappeared from our menu. It may have been
          moved, removed, or the link might be incorrect.
        </p>

        {/* Navigation Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B83227] px-7 font-bold text-white hover:bg-[#92251F]"
          >
            <ArrowLeft size={18} />
            Back to Homepage
          </Link>

          <Link
            href="/menu"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E8D8CB] bg-white px-7 font-bold text-[#711D1D] hover:bg-[#FFF0DF]"
          >
            <Search size={18} />
            Explore Menu
          </Link>
        </div>

        <p className="mt-12 text-xs font-medium text-[#A58D80]">
          Fresh food, fresh experiences. That&apos;s PizzaHub.
        </p>
      </div>
    </main>
  );
};

export default NotFound;
