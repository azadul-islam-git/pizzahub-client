"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

import {
  Check,
  Crown,
  Pizza,
  Sparkles,
  Zap,
  ShieldCheck,
  Star,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

const plans = [
  {
    name: "Free",
    subtitle: "Everything you need to get started.",
    price: "৳0",
    period: "Forever",
    icon: Pizza,
    featured: false,
    features: [
      "Up to 3 active menu items",
      "Basic vendor dashboard",
      "Order management",
    ],
  },
  {
    name: "Premium",
    subtitle: "More room to grow your restaurant.",
    price: "$10",
    period: "One-time payment",
    icon: Crown,
    featured: true,
    features: [
      "Unlimited active menu items",
      "Premium vendor badge",
      "Featured menu placement",
      "Basic vendor dashboard",
      "Order management",
    ],
  },
];

export default function VendorSubscriptionPage() {
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [subscriptionPlan, setSubscriptionPlan] = useState<"free" | "premium">(
    "free",
  );

  const [isLoadingPlan, setIsLoadingPlan] = useState(true);

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Authentication failed.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/subscription`,
          {
            headers: {
              Authorization: `Bearer ${tokenData.token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load subscription.");
        }

        setSubscriptionPlan(
          data.subscriptionPlan === "premium" ? "premium" : "free",
        );
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load subscription.",
        );
      } finally {
        setIsLoadingPlan(false);
      }
    };

    fetchSubscription();
  }, []);

  const handleUpgrade = async () => {
    try {
      setIsUpgrading(true);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in again to continue.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/vendor/create-checkout-session`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to create checkout session.");
      }

      if (!data.checkoutUrl) {
        throw new Error("Checkout URL was not returned.");
      }

      window.location.href = data.checkoutUrl;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );

      setIsUpgrading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#C94B27]">
          <Crown size={17} />
          Plans & Benefits
        </div>

        <h2 className="font-heading text-3xl font-bold text-[#351011]">
          Choose Your Growth Plan
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#927D74]">
          Grow your restaurant with the right PizzaHub plan. Start free and
          unlock more opportunities as your business grows.
        </p>
      </section>

      {/* Current Plan */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-[#711D1D] via-[#982D25] to-[#C94B27] p-6 text-white shadow-lg shadow-red-950/10 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-16 size-64 rounded-full border border-white/10 bg-white/5" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-orange-100">
              <ShieldCheck size={14} />
              Current Subscription
            </div>

            <h3 className="mt-4 font-heading text-3xl font-bold">
              {isLoadingPlan
                ? "Loading Your Plan..."
                : subscriptionPlan === "premium"
                  ? "Premium Plan"
                  : "Free Plan"}
            </h3>

            <p className="mt-2 max-w-lg text-sm leading-6 text-white/75">
              {isLoadingPlan
                ? "Please wait while we retrieve your subscription information."
                : subscriptionPlan === "premium"
                  ? "You're enjoying PizzaHub Premium with unlimited active menu items and all Premium benefits."
                  : "You're currently using the Free plan, with access to up to 3 active menu items. Upgrade anytime to unlock more benefits."}
            </p>

            {!isLoadingPlan && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-orange-100">
                {subscriptionPlan === "premium" ? (
                  <>
                    <Crown size={14} />
                    PREMIUM MEMBER
                  </>
                ) : (
                  <>
                    <ShieldCheck size={14} />
                    FREE MEMBER
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex size-20 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-white/10">
            <Crown size={42} className="text-orange-200" />
          </div>
        </div>
      </section>

      {/* Plans */}
      <section>
        <div className="mb-6 text-center">
          <h3 className="font-heading text-2xl font-bold text-[#351011]">
            Explore Our Plans
          </h3>
          <p className="mt-2 text-sm text-[#927D74]">
            Find the features that fit your restaurant.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <article
                key={plan.name}
                className={`relative flex flex-col overflow-hidden rounded-3xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                  plan.featured
                    ? "border-[#DFA36D] shadow-[#C94B27]/10"
                    : "border-[#F0E5DA]"
                }`}
              >
                {plan.featured && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-linear-to-r from-[#A92F26] to-[#D65A2D] px-4 py-2 text-xs font-bold text-white">
                    <Sparkles size={13} className="mr-1 inline" />
                    BEST FOR GROWTH
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <div
                    className={`flex size-12 items-center justify-center rounded-2xl ${
                      plan.featured
                        ? "bg-orange-100 text-[#C94B27]"
                        : "bg-[#F5EEE8] text-[#80584A]"
                    }`}
                  >
                    <Icon size={25} />
                  </div>

                  <div>
                    <h4 className="font-heading text-xl font-bold text-[#351011]">
                      {plan.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#A18D82]">
                      {plan.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-7 border-b border-[#F2E9E1] pb-6">
                  <p className="font-heading text-3xl font-bold text-[#351011]">
                    {plan.price}
                  </p>
                  <p className="mt-1 text-sm text-[#A18D82]">{plan.period}</p>
                </div>

                <div className="flex-1 py-6">
                  <p className="mb-5 text-sm font-bold text-[#51342D]">
                    What&apos;s included
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#73584D]"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.featured ? (
                  <button
                    type="button"
                    onClick={handleUpgrade}
                    disabled={isUpgrading}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#A92F26] to-[#D34B29] text-sm font-bold text-white shadow-md shadow-red-950/10 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    <Zap size={17} />
                    {isUpgrading
                      ? "Redirecting to Stripe..."
                      : "Upgrade to Premium"}
                    {!isUpgrading && <ArrowRight size={16} />}
                  </button>
                ) : (
                  <div className="flex h-12 items-center justify-center rounded-xl border border-[#EADFD5] bg-[#FFFAF5] text-sm font-semibold text-[#927D74]">
                    Starter Plan
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Premium Highlight */}
      <section className="flex flex-col gap-4 rounded-2xl border border-orange-100 bg-orange-50/70 p-6 sm:flex-row sm:items-center">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#C94B27] shadow-sm">
          <Star size={24} />
        </div>

        <div>
          <h3 className="font-heading text-lg font-bold text-[#6B2118]">
            Ready to reach more pizza lovers?
          </h3>
          <p className="mt-1 text-sm leading-6 text-[#927D74]">
            Premium gives your restaurant unlimited active menu items, a Premium
            badge, and featured menu placement.
          </p>
        </div>
      </section>
    </div>
  );
}
