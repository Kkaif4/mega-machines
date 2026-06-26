"use client";

import { useUnit } from "@/app/context/UnitContext";
import { Coins, Ruler } from "lucide-react";

export default function UnitToggle() {
  const { unitSystem, currency, setUnitSystem, setCurrency } = useUnit();

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-zinc-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-zinc-800/80 shadow-xl select-none scale-90 md:scale-100 transition-all duration-300">
      {/* Unit Toggle Button */}
      <button
        onClick={() => setUnitSystem(unitSystem === "metric" ? "imperial" : "metric")}
        className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full transition-all duration-300 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-brand-orange hover:border-brand-orange/40 hover:shadow-[0_0_8px_rgba(0,240,255,0.15)] cursor-pointer"
        title="Toggle Measurement Units"
      >
        <Ruler className="w-3 h-3 text-brand-orange animate-pulse" />
        <span>{unitSystem}</span>
      </button>

      {/* Currency Toggle Button */}
      <button
        onClick={() => setCurrency(currency === "USD" ? "INR" : "USD")}
        className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-full transition-all duration-300 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-brand-orange hover:border-brand-orange/40 hover:shadow-[0_0_8px_rgba(0,240,255,0.15)] cursor-pointer"
        title="Toggle Currency"
      >
        <Coins className="w-3 h-3 text-brand-orange animate-pulse" />
        <span>{currency}</span>
      </button>
    </div>
  );
}
