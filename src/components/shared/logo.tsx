import Image from "next/image";
import { cn } from "cn";
import logo from "../../../public/logo.png";
import Link from "next/link";

type LogoProps = {
  className?: string;
  preload?: boolean;
};

export default function Logo({ className, preload = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="PizzaHub homepage"
      className="rounded-xl bg-[#FFF7ED] px-3 py-1.5"
    >
      <Image
        src={logo}
        alt="PizzaHub"
        preload={preload}
        className={cn("h-8 w-auto", className)}
      />
    </Link>
  );
}
