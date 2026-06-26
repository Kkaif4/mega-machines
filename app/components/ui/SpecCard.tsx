import React from "react";
import { motion } from "framer-motion";

interface SpecCardProps {
  label: string;
  value: string | number | React.ReactNode;
  unit: string;
  analogy: string;
  icon?: React.ReactNode;
  progress?: number;
}

export default function SpecCard({
  label,
  value,
  unit,
  analogy,
  icon,
  progress,
}: SpecCardProps) {
  return (
    <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-5 hover:border-brand-orange/40 hover:shadow-[0_0_15px_rgba(255,102,0,0.08)] transition-all duration-300 flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-center gap-2 mb-2">
          {icon && <div className="text-brand-orange shrink-0">{icon}</div>}
          <h4 className="text-[10px] font-black uppercase tracking-wider text-zinc-400 font-heading truncate">
            {label}
          </h4>
        </div>
        
        <div className="text-2xl md:text-3xl font-black text-white tracking-tight mt-1 flex items-baseline gap-1 font-heading">
          {value}
          <span className="text-xs text-zinc-500 lowercase font-sans font-medium ml-1">
            {unit}
          </span>
        </div>

        {/* Optional Relative Fleet Gauge */}
        {progress !== undefined && progress > 0 && (
          <div className="mt-3 space-y-1">
            <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, progress)}%` }}
                transition={{ duration: 0.8 }}
                className="h-full bg-brand-orange rounded-full"
              />
            </div>
            <div className="flex justify-between text-[8px] text-zinc-600 font-mono">
              <span>0</span>
              <span>FLEET RATIO: {Math.round(progress)}% OF MAX</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-zinc-850">
        <p className="text-xs text-zinc-400 italic leading-relaxed">
          {analogy}
        </p>
      </div>
    </div>
  );
}

