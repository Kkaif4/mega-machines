"use client";

import React, { useState, useEffect } from "react";
import { Scale } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ComparisonItem {
  label: string;
  value: number;
  icon: string;
  text: string;
}

const machineComparisons: Record<string, ComparisonItem[]> = {
  "belaz-75710": [
    { label: "African Elephants", value: 75, icon: "🐘", text: "Equivalent to the weight of 75 adult male bush elephants" },
    { label: "Family Cars", value: 300, icon: "🚗", text: "Equivalent to carrying 300 average family cars simultaneously" },
    { label: "Boeing 747s", value: 2, icon: "✈️", text: "Weighs more than two fully loaded Boeing 747 passenger airplanes" },
    { label: "Belaz 75710", value: 1, icon: "🚚", text: "The Belaz 75710 itself at max payload capacity (450 tonnes)" }
  ],
  "caterpillar-6090-fs": [
    { label: "School Buses", value: 70, icon: "🚌", text: "Weighs as much as 70 yellow school buses stacked together" },
    { label: "Blue Whales", value: 6, icon: "🐋", text: "Equivalent to 6 fully grown blue whales, the largest animal on Earth" },
    { label: "Statue of Liberties", value: 4, icon: "🗽", text: "Weighs more than 4 Statue of Liberties (metal structures only)" },
    { label: "Caterpillar 6090 FS", value: 1, icon: "🚜", text: "The Caterpillar 6090 FS itself (980 tonnes operating weight)" }
  ],
  "liebherr-lr-13000": [
    { label: "Statue of Liberties", value: 15, icon: "🗽", text: "Can lift the weight of 15 Statue of Liberties simultaneously" },
    { label: "Blue Whales", value: 20, icon: "🐋", text: "Can hoist 20 fully grown blue whales up into the sky" },
    { label: "Boeing 747s", value: 16, icon: "✈️", text: "Lifting force equal to lifting 16 fully loaded Boeing 747 planes" },
    { label: "Liebherr LR 13000", value: 1, icon: "🏗️", text: "The Liebherr LR 13000 max lift capacity (3,000 tonnes)" }
  ],
  "bagger-293": [
    { label: "Statue of Liberties", value: 63, icon: "🗽", text: "Weighs as much as a fleet of 63 Statue of Liberties" },
    { label: "Blue Whales", value: 94, icon: "🐋", text: "Equivalent to the weight of 94 adult blue whales combined" },
    { label: "Eiffel Towers", value: 1.4, icon: "🗼", text: "Weighs 1.4 times the entire structural weight of the Eiffel Tower" },
    { label: "Bagger 293", value: 1, icon: "🎡", text: "The Bagger 293 itself, the heaviest land vehicle in human history (14,200 tonnes)" }
  ],
  "wartsila-rt-flex96c": [
    { label: "Family Hatchbacks", value: 1500, icon: "🚗", text: "Weighs as much as 1,500 family hatchbacks combined" },
    { label: "Statue of Liberties", value: 10, icon: "🗽", text: "Equivalent to the weight of 10 Statue of Liberty monuments" },
    { label: "Blue Whales", value: 15, icon: "🐋", text: "Weighs as much as 15 adult blue whales" },
    { label: "Wärtsilä RT-flex96C", value: 1, icon: "⚙️", text: "The Wärtsilä engine itself, the largest engine ever built (2,300 tonnes)" }
  ],
  "emma-maersk": [
    { label: "Statue of Liberties", value: 760, icon: "🗽", text: "Weighs more than 760 Statue of Liberties in New York Harbor" },
    { label: "Blue Whales", value: 1140, icon: "🐋", text: "Equivalent to 1,140 adult blue whales floating in the ocean" },
    { label: "Eiffel Towers", value: 17, icon: "🗼", text: "Weighs more than 17 Eiffel Towers lined up in a row" },
    { label: "Emma Mærsk", value: 1, icon: "🚢", text: "Emma Mærsk fully loaded displacement mass (170,900 tonnes)" }
  ]
};

interface SizeComparisonSliderProps {
  machineId: string;
  machineName: string;
}

export default function SizeComparisonSlider({
  machineId,
  machineName,
}: SizeComparisonSliderProps) {
  const [sliderIndex, setSliderIndex] = useState(0);

  const comparisons = machineComparisons[machineId] || [
    { label: "Units", value: 100, icon: "⚖️", text: "Telemetry metrics show colossal proportions." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSliderIndex((prev) => (prev + 1) % comparisons.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [sliderIndex, comparisons.length]);

  const current = comparisons[sliderIndex];

  return (
    <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-xl p-4 relative overflow-hidden group hover:border-brand-orange/40 transition-colors duration-300">
      {/* Top industrial warning line */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent" />
      
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Scale className="w-4 h-4 text-brand-orange animate-pulse" strokeWidth={2.5} />
          <h3 className="text-[10px] font-black uppercase tracking-wider text-zinc-400 font-heading">
            SCALE COMPARISON
          </h3>
        </div>
        <span className="text-[8px] text-zinc-500 font-mono uppercase tracking-wider bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
          AUTO CYCLE
        </span>
      </div>

      <div className="flex items-center gap-4 py-3 min-h-[90px]">
        {/* Dynamic Big Icon with bounce animations */}
        <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-zinc-950 rounded-lg border border-zinc-850">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.label}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.3, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-2xl select-none filter drop-shadow-[0_0_10px_var(--color-brand-orange-glow)]"
            >
              {current.icon}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic description & Value */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-black text-brand-orange uppercase font-heading">
            {current.value.toLocaleString()} {current.label}
          </h4>
          <p className="text-[11px] text-zinc-400 mt-0.5 font-medium leading-relaxed">
            {current.text}
          </p>
        </div>
      </div>

      {/* Steps Indicators */}
      <div className="mt-2 pt-2 border-t border-zinc-850 flex justify-center gap-2">
        {comparisons.map((item, idx) => (
          <button
            key={item.label}
            onClick={() => setSliderIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === sliderIndex ? "w-6 bg-brand-orange" : "w-1.5 bg-zinc-850 hover:bg-zinc-650"
            }`}
            title={item.label}
          />
        ))}
      </div>
    </div>
  );
}
