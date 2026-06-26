"use client";

import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyle =
    "inline-flex items-center justify-center gap-1.5 font-bold uppercase tracking-wider text-center transition-all duration-300 rounded-lg text-xs select-none cursor-pointer";

  const variants = {
    primary:
      "bg-brand-orange text-black hover:bg-white hover:shadow-[0_0_15px_rgba(255,102,0,0.5)] px-6 py-3",
    secondary:
      "bg-zinc-850 text-zinc-200 hover:bg-zinc-850/80 hover:text-white border border-zinc-700/40 px-4 py-2",
    outline:
      "bg-zinc-950/80 hover:bg-brand-orange hover:text-black border border-zinc-800 hover:border-brand-orange text-zinc-400 hover:shadow-[0_0_15px_rgba(255,102,0,0.3)] px-5 py-2.5",
  };

  const combinedClass = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}
