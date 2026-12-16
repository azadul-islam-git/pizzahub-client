"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Pizza, Crown } from "lucide-react";
import { motion } from "motion/react";

import { authClient } from "@/lib/auth-client";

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
  vendorName: string;
  isPremium: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function FeaturedMenuItems() {
  const router = useRouter();

  const { data: session, isPending: sessionLoading } = authClient.useSession();

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchFeaturedItems = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/featured-menu-items`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to load featured menu items.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Could not retrieve featured items.",
          );
        }

        setMenuItems(result.menuItems || []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedItems();

    return () => controller.abort();
  }, []);

  const handleViewDetails = (id: string) => {
    if (sessionLoading) return;

    if (!session?.user) {
      router.push("/sign-in");
      return;
    }

    router.push(`/menu/${id}`);
  };

  return (
    <section className="bg-[#FFF9F1] py-20">
      <div className="mx-auto max-w-350 px-5">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#C94B27]">
              Handpicked for pizza lovers
            </p>

            <h2 className="font-(--font-fraunces) text-3xl text-[#3B2020] sm:text-4xl">
              Featured Menu Items
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#806C63]">
              Discover delicious creations from restaurants bringing something
              special to every slice.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#A92F26] transition hover:text-[#C94B27]"
          >
            Explore Full Menu
            <ArrowRight size={17} />
          </Link>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-[#F0E2D3] bg-white"
              >
                <div className="aspect-4/3 animate-pulse bg-[#F2E8DD]" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-[#F2E8DD]" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-[#F2E8DD]" />
                  <div className="h-10 w-full animate-pulse rounded-lg bg-[#F2E8DD]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-12 text-center">
            <p className="font-semibold text-red-800">
              Unable to load featured items
            </p>

            <p className="mt-2 text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && menuItems.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E8D5C4] bg-white px-5 py-14 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#FFF0E4] text-[#C94B27]">
              <Pizza size={30} />
            </div>

            <h3 className="mt-5 font-(--font-fraunces) text-2xl text-[#3B2020]">
              Deliciousness is on its way!
            </h3>

            <p className="mt-2 text-sm text-[#907B70]">
              Our featured menu will be available here soon.
            </p>
          </div>
        )}

        {/* Featured Cards */}
        {!loading && !error && menuItems.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 "
          >
            {menuItems.map((item, index) => (
              <motion.article
                layout
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-[#F0E2D3] bg-white shadow-[0_8px_25px_rgba(90,40,20,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(90,40,20,0.10)]"
              >
                {/* Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#F5E9DC]">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#C94B27]">
                      <Pizza size={55} />
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#982D25] shadow-sm">
                    {item.category}
                  </span>

                  {/* Premium Badge */}
                  {item.isPremium && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#8A4B08] px-3 py-1.5 text-xs font-bold text-white shadow-md">
                      <Crown size={13} />
                      Premium
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="min-h-14.5 font-heading text-xl font-bold leading-snug text-[#3B2020] transition group-hover:text-[#C94B27]">
                    {item.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#907B70]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[#907B70]">
                    <MapPin size={15} className="shrink-0 text-[#C94B27]" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="mt-3 border-t border-[#F3EAE2] pt-4">
                    <p className="truncate text-xs text-[#A18B7E]">
                      By {item.vendorName}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-xl font-extrabold text-[#982D25]">
                        ৳{item.price.toLocaleString("en-BD")}
                      </p>

                      <button
                        onClick={() => handleViewDetails(item._id)}
                        disabled={sessionLoading}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#711D1D] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#C94B27] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        View Details
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
