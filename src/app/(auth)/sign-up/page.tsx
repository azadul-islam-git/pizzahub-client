"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  UserRound,
  Store,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ImagePlus,
  ArrowRight,
  Check,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type AccountRole = "customer" | "vendor";

const SignUpPage = () => {
  const router = useRouter();

  const [role, setRole] = useState<AccountRole>("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const passwordRules = [
    {
      label: "At least 6 characters",
      valid: password.length >= 6,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password),
    },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const image = String(formData.get("image") || "").trim();

    if (!name) {
      toast.error("Please enter your full name.");
      return;
    }

    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }

    if (!passwordRules.every((rule) => rule.valid)) {
      toast.error("Please meet all password requirements.");
      return;
    }

    try {
      setIsLoading(true);

      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
        image: image || undefined,
        role,
      });

      if (error) {
        toast.error(
          error.message || "Unable to create your account. Please try again.",
        );
        return;
      }

      toast.success("Your account has been created successfully!");

      setTimeout(() => {
        router.replace("/");
      }, 1000);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setIsGoogleLoading(true);

      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
        additionalData: {
          role,
        },
      });

      if (error) {
        toast.error(
          error.message || "Google registration failed. Please try again.",
        );
        setIsGoogleLoading(false);
      }
    } catch {
      toast.error("Unable to continue with Google. Please try again.");
      setIsGoogleLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF7ED]">
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="w-full max-w-122.5"
        >
          {/* Form heading */}
          <div className="mb-8">
            <h2 className="font-heading text-4xl font-bold tracking-tight text-[#321A1A] sm:text-5xl">
              Create your <span className="text-[#A51F2D]">account.</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#765B50]">
              Already have an account?{" "}
              <Link
                href="/sign-in"
                className="font-bold text-[#A51F2D] transition-colors hover:text-[#F97316]"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-[#321A1A]"
              >
                Full Name
              </label>

              <div className="flex h-13 items-center gap-3 rounded-xl border border-[#E8D8CB] bg-white px-4 transition-all focus-within:border-[#F97316] focus-within:ring-4 focus-within:ring-[#F97316]/10">
                <UserRound size={19} className="shrink-0 text-[#A51F2D]/60" />

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  className="h-full w-full bg-transparent text-sm text-[#321A1A] outline-none placeholder:text-[#B5A197]"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-[#321A1A]"
              >
                Email Address
              </label>

              <div className="flex h-13 items-center gap-3 rounded-xl border border-[#E8D8CB] bg-white px-4 transition-all focus-within:border-[#F97316] focus-within:ring-4 focus-within:ring-[#F97316]/10">
                <Mail size={19} className="shrink-0 text-[#A51F2D]/60" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="h-full w-full bg-transparent text-sm text-[#321A1A] outline-none placeholder:text-[#B5A197]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-bold text-[#321A1A]"
              >
                Password
              </label>

              <div className="flex h-13 items-center gap-3 rounded-xl border border-[#E8D8CB] bg-white px-4 transition-all focus-within:border-[#F97316] focus-within:ring-4 focus-within:ring-[#F97316]/10">
                <LockKeyhole size={19} className="shrink-0 text-[#A51F2D]/60" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-full w-full bg-transparent text-sm text-[#321A1A] outline-none placeholder:text-[#B5A197]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 text-[#92796E] transition-colors hover:text-[#A51F2D]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {/* Password requirements */}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {passwordRules.map((rule) => (
                  <div
                    key={rule.label}
                    className={`flex items-center gap-2 text-xs transition-colors ${
                      rule.valid ? "text-emerald-700" : "text-[#92796E]"
                    }`}
                  >
                    <Check size={14} />
                    {rule.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Optional profile image URL */}
            <div>
              <label
                htmlFor="image"
                className="mb-2 flex items-center gap-2 text-sm font-bold text-[#321A1A]"
              >
                Profile Image
                <span className="text-xs font-medium text-[#A58D80]">
                  (Optional)
                </span>
              </label>

              <div className="flex h-13 items-center gap-3 rounded-xl border border-[#E8D8CB] bg-white px-4 transition-all focus-within:border-[#F97316] focus-within:ring-4 focus-within:ring-[#F97316]/10">
                <ImagePlus size={19} className="shrink-0 text-[#A51F2D]/60" />

                <input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="Paste your image URL (optional)"
                  className="h-full w-full bg-transparent text-sm text-[#321A1A] outline-none placeholder:text-[#B5A197]"
                />
              </div>
            </div>

            {/* Account role */}
            <div>
              <label className="mb-3 block text-sm font-bold text-[#321A1A]">
                Choose Your Account Type
              </label>

              <div className="grid grid-cols-2 gap-3">
                {/* Customer */}
                <button
                  type="button"
                  onClick={() => setRole("customer")}
                  className={`relative rounded-2xl border p-4 text-left transition-all duration-200 ${
                    role === "customer"
                      ? "border-[#F97316] bg-[#FFF0DF] ring-2 ring-[#F97316]/10"
                      : "border-[#E8D8CB] bg-white hover:border-[#F97316]/50"
                  }`}
                >
                  {role === "customer" && (
                    <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-[#F97316] text-white">
                      <Check size={12} />
                    </span>
                  )}

                  <UserRound
                    size={25}
                    className={
                      role === "customer" ? "text-[#F97316]" : "text-[#92796E]"
                    }
                  />

                  <p className="mt-3 text-sm font-bold text-[#321A1A]">
                    Customer
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#92796E]">
                    Discover and order pizzas
                  </p>
                </button>

                {/* Vendor */}
                <button
                  type="button"
                  onClick={() => setRole("vendor")}
                  className={`relative rounded-2xl border p-4 text-left transition-all duration-200 ${
                    role === "vendor"
                      ? "border-[#F97316] bg-[#FFF0DF] ring-2 ring-[#F97316]/10"
                      : "border-[#E8D8CB] bg-white hover:border-[#F97316]/50"
                  }`}
                >
                  {role === "vendor" && (
                    <span className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-[#F97316] text-white">
                      <Check size={12} />
                    </span>
                  )}

                  <Store
                    size={25}
                    className={
                      role === "vendor" ? "text-[#F97316]" : "text-[#92796E]"
                    }
                  />

                  <p className="mt-3 text-sm font-bold text-[#321A1A]">
                    Vendor
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#92796E]">
                    Manage your restaurant
                  </p>
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading || isGoogleLoading}
              className="group relative h-14 w-full gap-3 overflow-hidden rounded-xl bg-[#F97316] px-6 text-base font-bold text-white shadow-lg shadow-[#F97316]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-xl hover:shadow-[#F97316]/30 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
            >
              <span className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />

              <span className="relative z-10">
                {isLoading ? "Creating Account..." : "Create My Account"}
              </span>

              {!isLoading && (
                <ArrowRight
                  size={20}
                  className="relative z-10 transition-all duration-300 group-hover:translate-x-2 group-hover:scale-110"
                />
              )}
            </Button>
          </form>

          {/* Google registration */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#E8D8CB]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#A58D80]">
              Or
            </span>
            <div className="h-px flex-1 bg-[#E8D8CB]" />
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isLoading || isGoogleLoading}
            onClick={handleGoogleSignUp}
            className="h-13 w-full gap-3 rounded-xl border-[#E8D8CB] bg-white text-sm font-bold text-[#321A1A] transition-all duration-200 hover:border-[#F97316]/50 hover:bg-[#FFF0DF] disabled:pointer-events-none disabled:opacity-60"
          >
            <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
              />
              <path
                fill="#4285F4"
                d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.18l7.65 5.94c4.46-4.12 7.1-10.19 7.1-17.59Z"
              />
              <path
                fill="#FBBC05"
                d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.48 0 11.93-2.13 15.9-5.86l-7.65-5.94c-2.12 1.45-4.83 2.3-8.25 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
              />
            </svg>

            {isGoogleLoading
              ? "Connecting to Google..."
              : "Continue with Google"}
          </Button>

          {/* Footer note */}
          <p className="mt-7 text-center text-xs leading-6 text-[#A58D80]">
            By creating an account, you agree to PizzaHub&apos;s{" "}
            <span className="font-semibold text-[#A51F2D]">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="font-semibold text-[#A51F2D]">Privacy Policy</span>
            .
          </p>
        </motion.div>
      </section>
    </main>
  );
};

export default SignUpPage;
