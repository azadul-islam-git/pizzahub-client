"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pizza, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface MenuItem {
  _id: string;
  name: string;
  category: string;
  imageUrl: string;
}

interface Category {
  name: string;
  description: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const categories: Category[] = [
  {
    name: "Classic Pizzas",
    description: "Timeless flavors everyone loves.",
  },
  {
    name: "Vegetarian Pizzas",
    description: "Fresh vegetables, delicious cheese.",
  },
  {
    name: "Meat Lovers",
    description: "Loaded with delicious meaty toppings.",
  },
  {
    name: "Specialty / Gourmet Pizzas",
    description: "Unique flavors worth discovering.",
  },
  {
    name: "Sides & Appetizers",
    description: "Perfect companions for your pizza.",
  },
  {
    name: "Beverages & Desserts",
    description: "Complete your meal with a treat.",
  },
];

const PizzaCategories = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMenuItems = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/menu-items`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load menu items.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Unable to load categories.");
        }

        setMenuItems(result.menuItems || []);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;

        console.error("Pizza categories error:", error);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMenuItems();

    return () => controller.abort();
  }, []);

  return (
    <section className="overflow-hidden bg-[#FFF9F1] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#C94B27]">
            Find Your Favorite
          </p>

          <h2 className="font-(--font-fraunces) text-3xl text-[#3B2020] sm:text-4xl lg:text-5xl">
            Explore Our Categories
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#907B70] sm:text-base">
            From timeless classics to exciting new flavors, discover something
            delicious for every craving.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-72 animate-pulse rounded-2xl bg-[#F0E2D3]"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const categoryItems = menuItems.filter(
                (item) => item.category === category.name,
              );

              const image = categoryItems.find(
                (item) => item.imageUrl,
              )?.imageUrl;

              const categoryLink = `/menu?category=${encodeURIComponent(
                category.name,
              )}`;

              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                >
                  <Link
                    href={categoryLink}
                    aria-disabled={categoryItems.length === 0}
                    tabIndex={categoryItems.length === 0 ? -1 : 0}
                    onClick={(event) => {
                      if (categoryItems.length === 0) {
                        event.preventDefault();
                      }
                    }}
                    className={`group relative block h-72 overflow-hidden rounded-2xl bg-[#351011] ${
                      categoryItems.length === 0 ? "cursor-not-allowed" : ""
                    }`}
                  >
                    {/* Category Image */}
                    {image ? (
                      <Image
                        src={image}
                        alt={category.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#F6C9A7]">
                        <Pizza size={75} strokeWidth={1.2} />
                      </div>
                    )}

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-[#250909]/95 via-[#351011]/35 to-transparent" />

                    {/* Category Content */}
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                          {categoryItems.length}{" "}
                          {categoryItems.length === 1 ? "Item" : "Items"}
                        </span>

                        {categoryItems.length > 0 && (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#711D1D] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                            <ArrowUpRight size={19} />
                          </span>
                        )}
                      </div>

                      <h3 className="font-(--font-fraunces) text-2xl text-white">
                        {category.name}
                      </h3>

                      <p className="mt-2 text-sm text-white/75">
                        {category.description}
                      </p>

                      {categoryItems.length === 0 && (
                        <p className="mt-2 text-xs font-semibold text-[#FFD4B8]">
                          Coming soon
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default PizzaCategories;
