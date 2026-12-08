"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Search,
  Store,
  ClipboardCheck,
  PackageCheck,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Discover Your Perfect Pizza",
    description:
      "Explore a delicious variety of pizzas. Find exactly what you're craving with easy search and category filters.",
    icon: Search,
    accent: "bg-[#FFF0DF]",
    iconColor: "text-[#F97316]",
  },
  {
    number: "02",
    title: "Explore Local Pizza Shops",
    description:
      "Discover local pizza restaurants, explore their menus, and get to know the vendors behind your favorite flavors.",
    icon: Store,
    accent: "bg-[#FCE8E8]",
    iconColor: "text-[#A51F2D]",
  },
  {
    number: "03",
    title: "Simple Ordering Experience",
    description:
      "Found something you love? View all the details and place your order through a simple, convenient process.",
    icon: ClipboardCheck,
    accent: "bg-[#FFF3D9]",
    iconColor: "text-[#D97706]",
  },
  {
    number: "04",
    title: "Stay in Control",
    description:
      "Keep track of your orders, follow their status, and manage pending orders whenever you need.",
    icon: PackageCheck,
    accent: "bg-[#FCE8E8]",
    iconColor: "text-[#A51F2D]",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF7ED] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -left-32 top-20 size-80 rounded-full bg-[#F97316]/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full bg-[#A51F2D]/5 blur-3xl" />

      <div className="relative mx-auto max-w-350">
        {/* Section Header */}
        <motion.div
          initial={{ y: 25 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#F97316]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#F97316]" />
              <span className="text-xs font-bold tracking-[0.15em] text-[#A51F2D]">
                THE PIZZAHUB DIFFERENCE
              </span>
            </div>

            <h2 className="font-heading text-4xl leading-tight font-bold tracking-tight text-[#321A1A] sm:text-5xl lg:text-6xl">
              Why Choose
              <br />
              <span className="text-[#A51F2D]">PizzaHub?</span>
            </h2>

            <div className="mt-4 h-1.5 w-24 rounded-full bg-[#F97316]" />
          </div>

          <p className="max-w-md text-base leading-8 text-[#765B50] sm:text-lg">
            Great pizza deserves a great experience. We bring your favorite
            flavors, local pizza shops, and convenient ordering together in one
            place.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.number}
                initial={{ y: 35 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group relative flex min-h-75 flex-col overflow-hidden rounded-3xl border border-[#A51F2D]/10 bg-white p-7 shadow-[0_8px_30px_rgba(80,30,20,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#F97316]/40 hover:shadow-[0_20px_45px_rgba(80,30,20,0.10)] sm:p-8"
              >
                {/* Card number */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-heading text-4xl font-bold text-[#A51F2D]/15 transition-colors duration-300 group-hover:text-[#F97316]/30">
                    {benefit.number}
                  </span>

                  <div
                    className={`flex size-14 items-center justify-center rounded-2xl ${benefit.accent} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon
                      size={27}
                      strokeWidth={1.8}
                      className={benefit.iconColor}
                    />
                  </div>
                </div>

                {/* Card content */}
                <h3 className="font-heading text-xl leading-snug font-bold text-[#321A1A] sm:text-2xl">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#765B50]">
                  {benefit.description}
                </p>

                {/* Bottom decoration */}
                <div className="mt-auto flex justify-end pt-6">
                  <div className="flex size-9 items-center justify-center rounded-full bg-[#FFF0DF] text-[#F97316] transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                {/* Hover accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 25 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-12 overflow-hidden rounded-3xl bg-[#5A1717] px-7 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12"
        >
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-10 -top-24 size-64 rounded-full bg-[#F97316]/20 blur-3xl" />

          <div className="relative">
            <p className="mb-2 text-sm font-semibold tracking-widest text-[#FDBA74]">
              YOUR NEXT FAVORITE SLICE AWAITS
            </p>

            <h3 className="font-heading text-2xl font-bold text-[#FFF7ED] sm:text-3xl">
              Ready to find your perfect pizza?
            </h3>
          </div>

          <Link
            href="/menu"
            className="group relative mt-6 inline-flex h-12 items-center justify-center gap-3 rounded-full bg-[#F97316] px-7 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-[#F97316]/20 lg:mt-0"
          >
            Explore Menu
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
