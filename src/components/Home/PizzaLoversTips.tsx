"use client";

import { motion } from "motion/react";
import {
  Pizza,
  Flame,
  Timer,
  ChefHat,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const tips = [
  {
    number: "02",
    title: "Don't Rush the First Bite",
    description:
      "Give your freshly baked pizza a couple of minutes to settle. It makes every slice easier to enjoy.",
    icon: Timer,
    tag: "ENJOY EVERY BITE",
  },
  {
    number: "03",
    title: "Make Every Slice Count",
    description:
      "Pair your favorite pizza with a refreshing drink or a side dish for a more satisfying meal.",
    icon: ChefHat,
    tag: "THE PERFECT PAIRING",
  },
  {
    number: "04",
    title: "Bring Leftovers Back to Life",
    description:
      "Reheat leftover slices in a covered skillet over low heat for a crisp base and warm toppings.",
    icon: Flame,
    tag: "A LITTLE KITCHEN MAGIC",
  },
  {
    number: "05",
    title: "Choose the Right Crust",
    description:
      "Your crust sets the tone for every slice. Pick a style that matches your favorite toppings and the way you love your pizza.",
    icon: Pizza,
    tag: "CRUST MATTERS",
  },
];

const PizzaLoversTips = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF7ED] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-28 top-0 size-80 rounded-full bg-[#F97316]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-28 size-80 rounded-full bg-[#A51F2D]/5 blur-3xl" />

      <div className="relative mx-auto max-w-350">
        {/* Header */}
        <motion.div
          initial={{ y: 25 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-[#F97316]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#F97316]" />
              <span className="text-xs font-bold tracking-[0.15em] text-[#A51F2D]">
                A LITTLE FOOD FOR THOUGHT
              </span>
            </div>

            <h2 className="font-heading text-4xl leading-tight font-bold text-[#321A1A] sm:text-5xl lg:text-6xl">
              Pizza Lovers&apos;
              <span className="block text-[#A51F2D]">Little Secrets.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-[#765B50] sm:text-lg">
            Great pizza is more than just a meal. Discover a few little tips
            that make every pizza moment even better.
          </p>
        </motion.div>

        {/* Tips layout */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured tip */}
          <motion.div
            initial={{ x: -30 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="group relative flex min-h-102.5 flex-col justify-between overflow-hidden rounded-[32px] bg-[#5A1717] p-8 text-white sm:p-10 lg:col-span-5"
          >
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border border-[#FDBA4A]/20" />
            <div className="pointer-events-none absolute -right-8 -top-8 size-48 rounded-full border border-[#FDBA4A]/20" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-[#F97316]/15 blur-3xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FDBA4A]/30 bg-[#F97316]/10 px-4 py-2 text-xs font-bold tracking-widest text-[#FDBA4A]">
                <Sparkles size={14} />
                THE GOLDEN RULE
              </span>

              <p className="mt-9 font-heading text-7xl font-bold text-[#FDBA4A]/25 sm:text-8xl">
                01
              </p>

              <h3 className="mt-3 max-w-sm font-heading text-3xl leading-tight font-bold sm:text-4xl">
                Less can be
                <span className="text-[#FDBA4A]"> more delicious.</span>
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#F5D8CB] sm:text-base">
                Don&apos;t overload your pizza with too many toppings. A
                balanced combination helps each ingredient bring its own flavor
                to every bite.
              </p>
            </div>

            <div className="relative mt-10 flex items-center justify-between border-t border-white/15 pt-6">
              <span className="text-xs font-semibold tracking-widest text-[#FDBA4A]">
                PIZZA WISDOM No. 01
              </span>

              <div className="flex size-12 items-center justify-center rounded-full bg-[#F97316] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                <Pizza size={24} />
              </div>
            </div>
          </motion.div>

          {/* Tip cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {tips.map((tip, index) => {
              const Icon = tip.icon;

              return (
                <motion.div
                  key={tip.number}
                  initial={{ y: 30 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group relative flex min-h-48.75 flex-col overflow-hidden rounded-3xl border border-[#A51F2D]/10 bg-white p-6 shadow-[0_8px_25px_rgba(80,30,20,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F97316]/40 hover:shadow-[0_15px_35px_rgba(80,30,20,0.09)] sm:p-7"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-[#FFF0DF] text-[#F97316] transition-transform duration-300 group-hover:rotate-6">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>

                    <span className="font-heading text-3xl font-bold text-[#A51F2D]/15">
                      {tip.number}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold tracking-[0.15em] text-[#F97316]">
                    {tip.tag}
                  </span>

                  <h3 className="mt-2 font-heading text-xl font-bold text-[#321A1A]">
                    {tip.title}
                  </h3>

                  <p className="mt-2 pr-8 text-sm leading-7 text-[#765B50]">
                    {tip.description}
                  </p>

                  <ArrowUpRight
                    size={19}
                    className="absolute bottom-6 right-6 text-[#A51F2D]/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F97316]"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing line */}
        <motion.div
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="font-heading text-xl font-semibold italic text-[#A51F2D] sm:text-2xl">
            Good food. Great company. Unforgettable pizza moments.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PizzaLoversTips;
