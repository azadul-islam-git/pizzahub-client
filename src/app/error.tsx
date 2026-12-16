"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  useEffect(() => {
    // Log the error for debugging.
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#FFF7ED] px-5 py-16">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FCE7D5] text-[#B83227]">
          <AlertTriangle size={38} />
        </div>

        <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#F97316]">
          Something went wrong
        </p>

        <h1 className="mt-3 font-heading text-3xl font-bold text-[#711D1D] sm:text-4xl">
          Our kitchen hit a little snag!
        </h1>

        <p className="mt-4 text-sm leading-7 text-[#806D63]">
          An unexpected error occurred while loading this page. Please try again
          or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            onClick={reset}
            className="h-12 rounded-full bg-[#B83227] px-7 font-bold text-white hover:bg-[#92251F]"
          >
            <RefreshCw size={17} />
            Try Again
          </Button>

          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E8D8CB] bg-white px-7 font-bold text-[#711D1D] hover:bg-[#FFF0DF]"
          >
            <Home size={17} />
            Back to Home
          </Link>
        </div>

        {error.digest && (
          <p className="mt-8 text-xs text-[#A58D80]">
            Error reference: {error.digest}
          </p>
        )}
      </div>
    </main>
  );
};

export default ErrorPage;
