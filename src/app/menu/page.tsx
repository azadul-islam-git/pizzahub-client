"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  MapPin,
  Pizza,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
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
  status: string;
  isAvailable: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const BrowseMenuPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending: sessionLoading } = authClient.useSession();

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const selectedCategory = searchParams.get("category") || "All";
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Fetch approved and available menu items
  useEffect(() => {
    const controller = new AbortController();

    const fetchMenuItems = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_BASE_URL}/api/menu-items`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load menu items.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Could not retrieve menu items.");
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

    fetchMenuItems();

    return () => controller.abort();
  }, []);

  // Get unique categories and locations
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(menuItems.map((item) => item.category))),
    ],
    [menuItems],
  );

  const locations = useMemo(
    () => [
      "All",
      ...Array.from(new Set(menuItems.map((item) => item.location))),
    ],
    [menuItems],
  );

  // Search, filter and sort menu items

  const filteredItems = useMemo(() => {
    let result = [...menuItems];

    const search = searchTerm.trim().toLowerCase();

    if (search) {
      result = result.filter((item) =>
        [
          item.name,
          item.description,
          item.category,
          item.location,
          item.vendorEmail,
        ].some((value) => value.toLowerCase().includes(search)),
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (selectedLocation !== "All") {
      result = result.filter((item) => item.location === selectedLocation);
    }

    if (sortOrder === "asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [menuItems, searchTerm, selectedCategory, selectedLocation, sortOrder]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedLocation("All");
    setSortOrder("default");
    router.replace("/menu");
  };

  const handleViewDetails = (id: string) => {
    if (sessionLoading) return;

    if (!session?.user) {
      router.push("/sign-in");
      return;
    }

    router.push(`/menu/${id}`);
  };

  return (
    <main className="min-h-screen bg-[#FFF9F1] pb-20">
      {/* Menu Content */}
      <section className="mx-auto max-w-7xl px-5 pt-12">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-[#C94B27]">
              Made fresh. Delivered with love.
            </p>

            <h2 className="font-(--font-fraunces) text-3xl text-[#3B2020] sm:text-4xl">
              Explore the Goodness
            </h2>

            <p className="mt-2 text-sm text-[#806C63]">
              Discover freshly prepared pizzas from our restaurants.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-[#806C63]">
            <Pizza size={18} className="text-[#C94B27]" />
            {loading
              ? "Finding pizzas..."
              : `${filteredItems.length} pizzas found`}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-9 rounded-2xl border border-[#F0E2D3] bg-white p-4 shadow-[0_8px_30px_rgba(90,40,20,0.04)] sm:p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            {/* Search */}
            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A28A7C]"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search your favorite pizza..."
                className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF8] pl-11 pr-4 text-sm text-[#3B2020] outline-none transition placeholder:text-[#B4A49A] focus:border-[#C94B27] focus:ring-2 focus:ring-[#C94B27]/10"
              />
            </div>

            {/* Category */}
            <select
              value={selectedCategory}
              onChange={(e) => {
                const value = e.target.value;

                if (value === "All") {
                  router.replace("/menu");
                } else {
                  router.replace(`/menu?category=${encodeURIComponent(value)}`);
                }
              }}
              className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF8] px-4 text-sm text-[#5F4840] outline-none focus:border-[#C94B27]"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All Categories" : category}
                </option>
              ))}
            </select>

            {/* Location */}
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF8] px-4 text-sm text-[#5F4840] outline-none focus:border-[#C94B27]"
            >
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location === "All" ? "All Locations" : location}
                </option>
              ))}
            </select>

            {/* Sorting */}
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="h-12 w-full rounded-xl border border-[#EADFD5] bg-[#FFFCF8] px-4 text-sm text-[#5F4840] outline-none focus:border-[#C94B27]"
            >
              <option value="default">Sort: Recommended</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3EAE2] pt-4">
            <div className="flex items-center gap-2 text-xs font-medium text-[#907B70]">
              <SlidersHorizontal size={15} />
              Refine your pizza discovery
            </div>

            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C94B27] transition hover:text-[#711D1D]"
            >
              <X size={15} />
              Clear filters
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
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
              Unable to load the menu
            </p>
            <p className="mt-2 text-sm text-red-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-[#711D1D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#982D25]"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredItems.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E8D5C4] bg-white px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0E4] text-[#C94B27]">
              <Pizza size={30} />
            </div>

            <h3 className="mt-5 font-(--font-fraunces) text-2xl text-[#3B2020]">
              No pizzas found
            </h3>

            <p className="mt-2 text-sm text-[#907B70]">
              Try another search or adjust your filters.
            </p>

            <button
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-[#711D1D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#982D25]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Menu Cards */}
        {!loading && !error && filteredItems.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredItems.map((item, index) => (
              <motion.article
                layout
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group overflow-hidden rounded-2xl border border-[#F0E2D3] bg-white shadow-[0_8px_25px_rgba(90,40,20,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(90,40,20,0.10)]"
              >
                {/* Pizza Image */}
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
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <div className="flex min-h-14.5 items-start justify-between gap-2">
                    <h3 className="font-heading text-xl font-bold leading-snug text-[#3B2020] transition group-hover:text-[#C94B27]">
                      {item.name}
                    </h3>
                  </div>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#907B70]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs text-[#907B70]">
                    <MapPin size={15} className="shrink-0 text-[#C94B27]" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="mt-3 border-t border-[#F3EAE2] pt-4">
                    <p className="truncate text-xs text-[#A18B7E]">
                      By {item.vendorEmail}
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
      </section>
    </main>
  );
};

export default BrowseMenuPage;
