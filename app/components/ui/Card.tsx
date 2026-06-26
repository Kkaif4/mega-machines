"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  isHighlighted?: boolean;
  className?: string;
  children: React.ReactNode;
}

export default function Card({
  isHighlighted = false,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`relative flex flex-col bg-zinc-900/90 border rounded-xl overflow-hidden transition-[border-color,box-shadow] duration-500 group shadow-xl will-change-transform transform-gpu ${
        isHighlighted
          ? "border-brand-orange shadow-[0_0_25px_rgba(255,102,0,0.5)] ring-2 ring-brand-orange/40 animate-pulse"
          : "border-zinc-800/80 hover:border-brand-orange/50"
      } ${className}`}
      {...props}
    >
      {/* Top Graphic Border Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent group-hover:via-brand-orange transition-all duration-500" />
      {children}
    </motion.div>
  );
}
