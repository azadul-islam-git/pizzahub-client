"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Search,
  Pizza,
  ClipboardList,
  PackageCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Explore the Menu",
    description:
      "Discover delicious pizzas from local restaurants. Browse categories and find something you'll love.",
    icon: Search,
    label: "DISCOVER",
  },
  {
    number: "02",
    title: "Choose Your Favorite",
    description:
      "Explore pizza details, ingredients, prices, and restaurant information before making your choice.",
    icon: Pizza,
    label: "SELECT",
  },
  {
    number: "03",
    title: "Place Your Order",
    description:
      "Choose your delivery date, enter your address, and add any special instructions.",
    icon: ClipboardList,
    label: "ORDER",
  },
  {
    number: "04",
    title: "Track Your Order",
    description:
      "Keep an eye on your order status and stay updated as the restaurant processes your request.",
    icon: PackageCheck,
    label: "ENJOY",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden bg-[#521515] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-[#F97316]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 size-96 rounded-full bg-[#A51F2D]/30 blur-3xl" />

      <div className="relative mx-auto max-w-350">
        {/* Header */}
        <motion.div
          initial={{ y: 25 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FDBA74]/25 bg-[#F97316]/10 px-4 py-2">
            <Sparkles size={15} className="text-[#FDBA74]" />
            <span className="text-xs font-bold tracking-[0.16em] text-[#FDBA74]">
              SIMPLE AS A SLICE
            </span>
          </div>

          <h2 className="font-heading text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            From Craving to
            <span className="block text-[#FDBA4A]">Your Doorstep</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#F5D8CB] sm:text-lg">
            Your pizza journey couldn&apos;t be easier. Just four simple steps
            stand between you and your next favorite pizza.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Connecting line */}
          <div className="absolute left-[12%] right-[12%] top-12 hidden border-t-2 border-dashed border-[#FDBA4A]/30 lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ y: 35 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.15,
                }}
                className="group relative text-center"
              >
                {/* Icon circle */}
                <div className="relative z-10 mx-auto mb-7 flex size-24 items-center justify-center rounded-full border border-[#FDBA4A]/30 bg-[#6B2020] shadow-[0_0_0_9px_rgba(255,255,255,0.03)] transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#FDBA4A] group-hover:bg-[#7C2525] group-hover:shadow-[0_0_0_12px_rgba(249,115,22,0.08)]">
                  <Icon
                    size={36}
                    strokeWidth={1.6}
                    className="text-[#FDBA4A] transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-[#F97316] text-xs font-bold text-white shadow-lg">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mx-auto max-w-72.5">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#FDBA4A]">
                    {step.label}
                  </span>

                  <h3 className="mt-2 font-heading text-xl font-bold text-[#FFF7ED] sm:text-2xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#E8CFC4]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-center gap-5 border-t border-white/10 pt-10 text-center sm:flex-row"
        >
          <p className="text-sm text-[#F5D8CB] sm:text-base">
            Sounds delicious? Your next pizza adventure starts here.
          </p>

          <Link
            href="/menu"
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#F97316] px-7 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-lg hover:shadow-orange-500/20"
          >
            Start Exploring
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

export default HowItWorks;
