import React from "react";

interface BadgeProps {
  variant?: "orange" | "dark" | "active" | "historical" | "development";
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant = "dark", children, className = "" }: BadgeProps) {
  const baseStyle =
    "px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider rounded select-none shadow-md inline-flex items-center gap-1.5";

  const variants = {
    orange: "bg-brand-orange text-black",
    dark: "bg-black/90 text-zinc-300 border border-zinc-700/50",
    active: "bg-black/80 text-emerald-400 border border-zinc-800",
    historical: "bg-black/80 text-amber-500 border border-zinc-800",
    development: "bg-black/80 text-blue-400 border border-zinc-800",
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {variant === "active" && (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      )}
      {variant === "historical" && (
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
      )}
      {variant === "development" && (
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
      )}
      {children}
    </span>
  );
}
