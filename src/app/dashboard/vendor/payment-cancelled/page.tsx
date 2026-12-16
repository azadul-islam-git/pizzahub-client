import Link from "next/link";
import { CircleX, ArrowRight, CreditCard } from "lucide-react";

export default function PaymentCancelledPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#F0E5DA] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-orange-50">
          <CircleX size={42} className="text-[#C94B27]" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-bold text-[#351011]">
          Payment Cancelled
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#927D74]">
          Your Premium upgrade was not completed. No payment was confirmed. You
          can return to your subscription page and try again whenever
          you&apos;re ready.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-orange-50 p-4 text-sm font-medium text-[#8B3925]">
          <CreditCard size={19} />
          Your subscription plan has not been changed.
        </div>

        <Link
          href="/dashboard/vendor/subscription"
          className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#A92F26] to-[#D34B29] text-sm font-bold text-white transition hover:brightness-110"
        >
          Return to Subscription
          <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
