import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-[#F0E5DA] bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-emerald-50">
          <CheckCircle2 size={42} className="text-emerald-600" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-bold text-[#351011]">
          Thank You!
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#927D74]">
          Your $10 payment was successful! Welcome to PizzaHub Premium. You can
          now enjoy unlimited active menu items and all your Premium benefits.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-orange-50 p-4 text-sm font-medium text-[#8B3925]">
          <ShieldCheck size={19} />
          Your payment is securely processed by Stripe.
        </div>

        <Link
          href="/dashboard/vendor/subscription"
          className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#A92F26] to-[#D34B29] text-sm font-bold text-white transition hover:brightness-110"
        >
          View My Premium Plan
          <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
