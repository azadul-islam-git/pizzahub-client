"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, Award, Smile } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative isolate min-h-180 overflow-hidden bg-[#4A1010] text-white lg:min-h-162.5">
      {/* Pizza background image */}
      <motion.div
        className="absolute inset-0 -z-20"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <Image
          src="/images/hero.png"
          alt="Freshly baked pizza with melted cheese and delicious toppings"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 65vw"
          className="object-cover object-center lg:object-right"
        />
      </motion.div>

      {/* Dark overlay for readable text */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#4A1010]/95 via-[#681717]/80 via-40% to-[#8B2515]/10" />

      {/* Additional bottom shadow */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#5A1712]/45 via-transparent to-[#8B2515]/10" />

      {/* Main content */}
      <div className="relative mx-auto flex min-h-180 max-w-[1600px] flex-col justify-center px-6 pb-28 pt-20 sm:px-10 lg:min-h-162.5 lg:px-12 lg:pb-24">
        <motion.div
          className="max-w-170"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.18,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {/* Eyebrow */}
          <motion.div
            className="mb-2 flex items-center gap-3"
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6 },
              },
            }}
          >
            <span className="font-heading text-3xl font-medium italic text-[#F9A51A] sm:text-4xl">
              Hot & Fresh
            </span>

            <svg
              width="48"
              height="42"
              viewBox="0 0 48 42"
              fill="none"
              className="-mt-5"
            >
              <path
                d="M8 28L20 5"
                stroke="#F97316"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M25 32L43 23"
                stroke="#F97316"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="font-heading text-5xl leading-[1.04] font-bold tracking-tight text-[#FFF7ED] sm:text-6xl md:text-7xl lg:text-[84px]"
            variants={{
              hidden: { opacity: 0, y: 35 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.75, ease: "easeOut" },
              },
            }}
          >
            Pizza Delivered
            <br />
            <span className="text-[#F9A51A]">to Your Door</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="mt-5 max-w-122.5 text-base leading-7 text-[#F5E4D8] sm:text-lg"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6 },
              },
            }}
          >
            Indulge in the perfect blend of cheese, sauce and fresh toppings.
            Order now and enjoy mouthwatering pizza at home!
          </motion.p>

          {/* CTA */}
          <motion.div
            className="mt-7"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.6 },
              },
            }}
          >
            <Link
              href="/menu"
              className="group inline-flex h-14 items-center gap-4 rounded-full border border-[#FFAD25]/50 bg-[#F97316] px-8 text-base font-bold text-white shadow-[0_8px_30px_rgba(249,115,22,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EA580C] hover:shadow-[0_12px_35px_rgba(249,115,22,0.4)]"
            >
              Explore Pizza Menu
              <ArrowRight
                size={21}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Feature highlights */}
          <motion.div
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-5 sm:gap-x-7"
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.7 },
              },
            }}
          >
            <div className="flex items-center gap-3">
              <Truck size={38} className="shrink-0 text-[#F9A51A]" />
              <div>
                <p className="text-sm font-bold text-white">Fast Delivery</p>
                <p className="text-xs text-[#E8CFC0]">Hot pizza, fast!</p>
              </div>
            </div>

            <div className="hidden h-12 w-px bg-[#F97316]/50 sm:block" />

            <div className="flex items-center gap-3">
              <Award size={38} className="shrink-0 text-[#F9A51A]" />
              <div>
                <p className="text-sm font-bold text-white">Premium Quality</p>
                <p className="text-xs text-[#E8CFC0]">Only the best!</p>
              </div>
            </div>

            <div className="hidden h-12 w-px bg-[#F97316]/50 sm:block" />

            <div className="flex items-center gap-3">
              <Smile size={38} className="shrink-0 text-[#F9A51A]" />
              <div>
                <p className="text-sm font-bold text-white">
                  Customer Happiness
                </p>
                <p className="text-xs text-[#E8CFC0]">Our priority!</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative cream wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="block h-13.75 w-full sm:h-18.75"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 35 C150 -5 240 95 430 65 C620 35 720 55 880 72 C1080 100 1230 15 1440 10 L1440 90 L0 90 Z"
            fill="#FFF7ED"
          />
        </svg>
      </div>
    </section>
  );
};

export default Banner;
