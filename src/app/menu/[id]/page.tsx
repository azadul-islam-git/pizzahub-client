"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  MapPin,
  Store,
  ShoppingBag,
  Clock,
  Utensils,
  AlertCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

interface MenuItem {
  _id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
  vendorId: string;
  vendorEmail: string;
  status: string;
  isAvailable: boolean;
}

const getTodayDateString = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const MenuDetailsPage = () => {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const router = useRouter();

  const { data: session, isPending: sessionLoading } = authClient.useSession();

  const [menuItem, setMenuItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (sessionLoading) return;

    // Menu details are only for signed-in users. Guests are sent to the sign-in page
    // and brought straight back to this item after they authenticate.
    if (!session?.user) {
      router.replace(`/sign-in?callbackURL=${encodeURIComponent(`/menu/${id}`)}`);
      return;
    }

    const fetchMenuItem = async () => {
      try {
        setLoading(true);
        setError("");

        const { data: tokenData, error: tokenError } = await authClient.token();

        if (tokenError || !tokenData?.token) {
          throw new Error("Unable to authenticate your request.");
        }

        const response = await fetch(`${API_BASE_URL}/api/menu-items/${id}`, {
          headers: {
            Authorization: `Bearer ${tokenData.token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to retrieve this menu item.",
          );
        }

        setMenuItem(result.menuItem);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItem();
  }, [id, session, sessionLoading, router]);

  const userRole = session?.user?.role?.toLowerCase();
  const userId = session?.user?.id;

  const isOwnItem = menuItem?.vendorId === userId;
  const canOrder = userRole === "customer" && !isOwnItem;

  const handleOrder = () => {
    setShowOrderForm(true);
  };

  const handleSubmitOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitting) return;

    if (!deliveryDate) {
      toast.error("Please select a delivery date.");
      return;
    }

    if (!deliveryAddress.trim()) {
      toast.error("Please enter your delivery address.");
      return;
    }

    const selectedDate = new Date(`${deliveryDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(selectedDate.getTime()) || selectedDate < today) {
      toast.error("Please select a valid delivery date.");
      return;
    }

    try {
      setSubmitting(true);

      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        toast.error("Authentication failed. Please sign in again.");
        return;
      }

      const response = await fetch(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({
          menuItemId: id,
          deliveryDate,
          deliveryAddress,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to place your order.");
        return;
      }

      toast.success("Your order has been placed successfully!");

      setShowOrderForm(false);
      setDeliveryDate("");
      setDeliveryAddress("");
      setMessage("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || sessionLoading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2] px-4">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#F5D8C5] border-t-[#B83227]" />
          <p className="mt-4 font-medium text-[#711D1D]">
            Preparing something delicious...
          </p>
        </div>
      </main>
    );
  }

  if (error || !menuItem) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#FFF9F2] px-4">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCE8E4] text-[#B83227]">
            <AlertCircle size={30} />
          </div>

          <h1 className="mt-5 font-(--font-fraunces) text-2xl text-[#711D1D]">
            Oops! Something went wrong
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#806D63]">
            {error || "We couldn't find this menu item."}
          </p>

          {!session?.user ? (
            <Link
              href="/sign-in"
              className="mt-6 inline-flex rounded-full bg-[#B83227] px-7 py-3 font-semibold text-white transition hover:bg-[#92251F]"
            >
              Sign In
            </Link>
          ) : (
            <Link
              href="/menu"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B83227] px-7 py-3 font-semibold text-white transition hover:bg-[#92251F]"
            >
              <ArrowLeft size={17} />
              Back to Menu
            </Link>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9F2] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Navigation */}
        <Link
          href="/menu"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#8B4A3D] transition hover:text-[#B83227]"
        >
          <ArrowLeft size={18} />
          Back to Menu
        </Link>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid items-start overflow-hidden rounded-[2rem] border border-[#F1E3D5] bg-white shadow-[0_20px_60px_rgba(113,29,29,0.08)] lg:grid-cols-2"
        >
          {/* Product Image */}
          <div className="relative h-80 bg-[#F8EBDD] sm:h-120 lg:h-155">
            {menuItem.imageUrl ? (
              <Image
                src={menuItem.imageUrl}
                alt={menuItem.name}
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full min-h-80 items-center justify-center text-[#B83227]">
                <Utensils size={64} />
              </div>
            )}

            <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#B83227] shadow-sm">
              {menuItem.category}
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#C65A32]">
              <span className="h-2 w-2 rounded-full bg-[#D97736]" />
              Freshly prepared for you
            </div>

            <h1 className="font-(--font-fraunces) text-3xl leading-tight text-[#711D1D] sm:text-4xl lg:text-5xl">
              {menuItem.name}
            </h1>

            <p className="mt-5 text-3xl font-bold text-[#B83227]">
              ৳{menuItem.price}
            </p>

            <div className="my-8 h-px bg-[#F1E3D5]" />

            <div>
              <h2 className="font-(--font-fraunces) text-xl text-[#711D1D]">
                About this pizza
              </h2>

              <p className="mt-3 text-sm leading-8 text-[#806D63] sm:text-base">
                {menuItem.description}
              </p>
            </div>

            {/* Restaurant Information */}
            <div className="mt-8 space-y-5 rounded-2xl bg-[#FFF8F0] p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-3 text-[#B83227] shadow-sm">
                  <MapPin size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B7B]">
                    Restaurant Location
                  </p>
                  <p className="mt-1 font-semibold text-[#711D1D]">
                    {menuItem.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-3 text-[#B83227] shadow-sm">
                  <Store size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B7B]">
                    Restaurant Contact
                  </p>
                  <p className="mt-1 break-all font-semibold text-[#711D1D]">
                    {menuItem.vendorEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-3 text-[#B83227] shadow-sm">
                  <Clock size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B7B]">
                    Availability
                  </p>
                  <p className="mt-1 font-semibold text-emerald-700">
                    Available to order
                  </p>
                </div>
              </div>
            </div>

            {/* Order Action */}
            <div className="mt-8">
              {canOrder ? (
                <>
                  <button
                    onClick={handleOrder}
                    className="flex w-full items-center justify-center gap-3 rounded-full bg-[#B83227] px-7 py-4 font-bold text-white shadow-lg shadow-[#B83227]/20 transition hover:-translate-y-1 hover:bg-[#92251F] hover:shadow-xl"
                  >
                    <ShoppingBag size={20} />
                    Order This Pizza
                  </button>

                  <Dialog
                    open={showOrderForm}
                    onOpenChange={(open) => {
                      if (!submitting) {
                        setShowOrderForm(open);
                      }
                    }}
                  >
                    <DialogContent className="max-h-[90vh] overflow-y-auto border-[#F1E3D5] bg-[#FFF9F2] sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="font-(--font-fraunces) text-2xl text-[#711D1D]">
                          Complete Your Order
                        </DialogTitle>

                        <DialogDescription className="text-sm leading-6 text-[#806D63]">
                          Just a few more details before your pizza is on its
                          way!
                        </DialogDescription>
                      </DialogHeader>

                      <form
                        onSubmit={handleSubmitOrder}
                        className="space-y-5 pt-3"
                      >
                        {/* Delivery Date */}
                        <div>
                          <label
                            htmlFor="deliveryDate"
                            className="mb-2 block text-sm font-semibold text-[#711D1D]"
                          >
                            Delivery Date *
                          </label>

                          <input
                            id="deliveryDate"
                            type="date"
                            required
                            min={getTodayDateString()}
                            value={deliveryDate}
                            onChange={(e) => setDeliveryDate(e.target.value)}
                            className="w-full rounded-xl border border-[#EAD9C9] bg-white px-4 py-3 text-sm text-[#711D1D] outline-none transition focus:border-[#B83227] focus:ring-2 focus:ring-[#B83227]/10"
                          />
                        </div>

                        {/* Delivery Address */}
                        <div>
                          <label
                            htmlFor="deliveryAddress"
                            className="mb-2 block text-sm font-semibold text-[#711D1D]"
                          >
                            Delivery Address *
                          </label>

                          <textarea
                            id="deliveryAddress"
                            required
                            rows={3}
                            placeholder="Enter your complete delivery address..."
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                            className="w-full resize-none rounded-xl border border-[#EAD9C9] bg-white px-4 py-3 text-sm text-[#711D1D] outline-none transition placeholder:text-[#B5A397] focus:border-[#B83227] focus:ring-2 focus:ring-[#B83227]/10"
                          />
                        </div>

                        {/* Special Instructions */}
                        <div>
                          <label
                            htmlFor="message"
                            className="mb-2 block text-sm font-semibold text-[#711D1D]"
                          >
                            Special Instructions
                            <span className="ml-2 font-normal text-[#A58B7B]">
                              (Optional)
                            </span>
                          </label>

                          <textarea
                            id="message"
                            rows={3}
                            placeholder="Any special requests for your order?"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full resize-none rounded-xl border border-[#EAD9C9] bg-white px-4 py-3 text-sm text-[#711D1D] outline-none transition placeholder:text-[#B5A397] focus:border-[#B83227] focus:ring-2 focus:ring-[#B83227]/10"
                          />
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                          <button
                            type="submit"
                            disabled={submitting}
                            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B83227] px-6 py-3.5 font-bold text-white transition hover:bg-[#92251F] disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {submitting ? "Placing Order..." : "Confirm Order"}
                          </button>

                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() => setShowOrderForm(false)}
                            className="rounded-full border border-[#EAD9C9] bg-white px-6 py-3.5 font-semibold text-[#806D63] transition hover:bg-[#F8EBDD] disabled:opacity-60"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </DialogContent>
                  </Dialog>
                </>
              ) : (
                <div className="rounded-2xl border border-[#F1E3D5] bg-[#FFF8F0] p-4 text-center text-sm leading-6 text-[#806D63]">
                  {isOwnItem
                    ? "You cannot order your own menu item."
                    : userRole === "vendor"
                      ? "Vendor accounts cannot place customer orders."
                      : userRole === "admin"
                        ? "Admin accounts cannot place customer orders."
                        : "Only customer accounts can place orders."}
                </div>
              )}

              <p className="mt-4 text-center text-xs leading-6 text-[#A58B7B]">
                Fresh food, prepared with care and delivered to your doorstep.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default MenuDetailsPage;
