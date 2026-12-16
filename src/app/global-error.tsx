"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#FFF7ED] px-5">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-bold text-[#711D1D]">
            Something went wrong!
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#806D63]">
            PizzaHub encountered an unexpected error. Please try again.
          </p>

          <button
            onClick={() => reset()}
            className="mt-7 rounded-full bg-[#B83227] px-7 py-3 font-bold text-white transition hover:bg-[#92251F]"
          >
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
