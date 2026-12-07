import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

import Logo from "@/components/shared/logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "Home", href: "/" },
    { name: "Browse Menu", href: "/menu" },
    { name: "Sign In", href: "/sign-in" },
    { name: "Sign Up", href: "/sign-up" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/",
      icon: FaFacebookF,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      icon: FaInstagram,
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/",
      icon: FaYoutube,
    },
  ];

  return (
    <footer className="mt-auto bg-[#7F1722] text-[#FFF7ED]">
      {/* Decorative top border */}
      <div className="h-1 bg-linear-to-r from-[#F97316] via-[#FDBA4A] to-[#F97316]" />

      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="inline-block rounded-xl bg-[#FFF7ED] px-3 py-1">
              <Logo className="h-9 w-auto" />
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#F5DCD3]">
              Great pizza, fresh ingredients, and unforgettable flavors.
              Discover your favorite slice and enjoy delicious moments with
              PizzaHub.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FFF7ED] transition-colors duration-200 hover:border-[#FDBA4A] hover:text-[#FDBA4A]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-[#FFF1DF]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#F5DCD3] transition-colors hover:text-[#FDBA4A]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-[#FFF1DF]">
              Get in Touch
            </h3>

            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <Mail size={19} className="mt-0.5 shrink-0 text-[#FDBA4A]" />
                <div>
                  <p className="mb-1 text-xs text-[#E8BFB3]">Email Us</p>
                  <a
                    href="mailto:hello@pizzahub.com"
                    className="text-sm text-[#FFF7ED] transition-colors hover:text-[#FDBA4A]"
                  >
                    hello@pizzahub.com
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={19} className="mt-0.5 shrink-0 text-[#FDBA4A]" />
                <div>
                  <p className="mb-1 text-xs text-[#E8BFB3]">Call Us</p>
                  <a
                    href="tel:+8801XXXXXXXXX"
                    className="text-sm text-[#FFF7ED] transition-colors hover:text-[#FDBA4A]"
                  >
                    +880 1XXXXXXXXX
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-[#FDBA4A]" />
                <div>
                  <p className="mb-1 text-xs text-[#E8BFB3]">Our Location</p>
                  <p className="text-sm text-[#FFF7ED]">
                    Your restaurant address here
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Brand Message */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-[#FFF1DF]">
              Made for Pizza Lovers
            </h3>

            <div className="rounded-2xl border border-white/10 bg-[#641620] p-5">
              <p className="font-heading text-2xl leading-snug text-[#FDBA4A]">
                Good food.
                <br />
                Great moments.
                <br />
                Better pizza.
              </p>

              <p className="mt-4 text-sm leading-6 text-[#F5DCD3]">
                Your next favorite pizza is just a few clicks away.
              </p>

              <Link
                href="/menu"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#FDBA4A] transition-colors hover:text-white"
              >
                Explore Our Menu
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/15 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-[#E8BFB3]">
            © {currentYear} PizzaHub. All rights reserved.
          </p>

          <p className="text-sm text-[#E8BFB3]">
            Made with <span className="text-[#F97316]">♥</span> for pizza
            lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
