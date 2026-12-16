import BrowseMenuPage from "@/components/menu/browse-menu";
import { Suspense } from "react";

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#FFF9F1] px-5 py-20">
          <div className="mx-auto max-w-7xl animate-pulse">
            <div className="h-9 w-64 rounded-lg bg-[#F2E8DD]" />
            <div className="mt-4 h-5 w-80 max-w-full rounded bg-[#F2E8DD]" />

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-[#F0E2D3] bg-white"
                >
                  <div className="aspect-4/3 bg-[#F2E8DD]" />
                  <div className="space-y-3 p-5">
                    <div className="h-5 w-3/4 rounded bg-[#F2E8DD]" />
                    <div className="h-4 w-1/2 rounded bg-[#F2E8DD]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      }
    >
      <BrowseMenuPage />
    </Suspense>
  );
}
