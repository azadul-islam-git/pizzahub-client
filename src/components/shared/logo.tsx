import Image from "next/image";
import { cn } from "cn";
import logo from "../../../public/logo.png";
import Link from "next/link";

type LogoProps = {
  className?: string;
  preload?: boolean;
  /**
   * "pill" renders the logo on a cream badge (navbar, footer).
   * "inline" renders a bare, text-sized logo with no badge padding.
   */
  variant?: "pill" | "inline";
};

export default function Logo({
  className,
  preload = false,
  variant = "pill",
}: LogoProps) {
  const inline = variant === "inline";

  return (
    <Link
      href="/"
      aria-label="PizzaHub homepage"
      className={cn(
        "inline-flex items-center rounded-xl bg-[#FFF7ED] px-3 py-1.5",
        inline && "rounded-none bg-transparent p-0",
      )}
    >
      <Image
        src={logo}
        alt="PizzaHub"
        preload={preload}
        className={cn("h-8 w-auto", inline && "h-4", className)}
      />
    </Link>
  );
}
