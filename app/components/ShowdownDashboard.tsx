"use client";

import { useState, useMemo } from "react";
import { useUnit } from "@/app/context/UnitContext";
import { MachineSchema } from "@/app/types/machine";
import { motion } from "framer-motion";
import { Scale, Milestone, BarChart3, HelpCircle } from "lucide-react";
import { useIsScrolling } from "@/app/hooks/useIsScrolling";

type ChartMetric = "weight" | "height";

interface ChartItem {
  id: string;
  name: string;
  isLandmark: boolean;
  metricVal: number; // base metric value (tonnes or meters)
  imperialVal: number; // base imperial value (tons or feet)
  unitMetric: string;
  unitImperial: string;
  colorClass: string;
  description: string;
}

export default function ShowdownDashboard({
  machines = [],
  currentMachineId,
}: {
  machines?: MachineSchema[];
  currentMachineId?: string;
}) {
  const { unitSystem } = useUnit();
  const [activeMetric, setActiveMetric] = useState<ChartMetric>("weight");
  const isScrolling = useIsScrolling();

  // Dynamic list of items to chart including the landmarks
  const chartItems = useMemo<ChartItem[]>(() => {
    // Landmarks values:
    // Statue of Liberty: 225 tonnes, 93m height (ground to torch)
    // Eiffel Tower: 10,100 tonnes weight, 330m height
    const landmarksWeight: ChartItem[] = [
      {
        id: "statue-of-liberty-w",
        name: "Statue of Liberty (Landmark)",
        isLandmark: true,
        metricVal: 225,
        imperialVal: 248,
        unitMetric: "tonnes",
        unitImperial: "tons",
        colorClass: "bg-emerald-500/80 border-emerald-400/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]",
        description: "Copper-clad monument in New York Harbor.",
      },
      {
        id: "eiffel-tower-w",
        name: "Eiffel Tower (Landmark)",
        isLandmark: true,
        metricVal: 10100,
        imperialVal: 11133,
        unitMetric: "tonnes",
        unitImperial: "tons",
        colorClass: "bg-amber-600/80 border-amber-500/50 shadow-[0_0_10px_rgba(217,119,6,0.2)]",
        description: "Iron lattice tower in Paris, France.",
      },
    ];

    const landmarksHeight: ChartItem[] = [
      {
        id: "statue-of-liberty-h",
        name: "Statue of Liberty (Landmark)",
        isLandmark: true,
        metricVal: 93,
        imperialVal: 305,
        unitMetric: "meters",
        unitImperial: "feet",
        colorClass: "bg-emerald-500/80 border-emerald-400/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]",
        description: "Copper-clad monument in New York Harbor.",
      },
      {
        id: "eiffel-tower-h",
        name: "Eiffel Tower (Landmark)",
        isLandmark: true,
        metricVal: 330,
        imperialVal: 1083,
        unitMetric: "meters",
        unitImperial: "feet",
        colorClass: "bg-amber-600/80 border-amber-500/50 shadow-[0_0_10px_rgba(217,119,6,0.2)]",
        description: "Iron lattice tower in Paris, France.",
      },
    ];

    if (activeMetric === "weight") {
      const machineItems: ChartItem[] = machines.map((m) => {
        const metric = m.primaryMetrics.find((s) => s.label.toLowerCase() === "weight");
        const weightVal = metric ? metric.value : 0;
        const isCurrent = m.id === currentMachineId;
        return {
          id: m.id,
          name: m.name,
          isLandmark: false,
          metricVal: weightVal,
          imperialVal: Math.round(weightVal * 1.10231),
          unitMetric: "tonnes",
          unitImperial: "tons",
          colorClass: isCurrent
            ? "bg-brand-orange border-brand-orange shadow-[0_0_20px_rgba(255,102,0,0.6)] animate-pulse"
            : "bg-brand-orange/80 border-brand-orange/50 shadow-[0_0_10px_rgba(255,102,0,0.25)]",
          description: m.type,
        };
      });

      return [...machineItems, ...landmarksWeight].sort((a, b) => a.metricVal - b.metricVal);
    } else {
      const machineItems: ChartItem[] = machines.map((m) => {
        const metric = m.primaryMetrics.find((s) => s.label.toLowerCase() === "height");
        const heightVal = metric ? metric.value : 0;
        const isCurrent = m.id === currentMachineId;
        return {
          id: m.id,
          name: m.name,
          isLandmark: false,
          metricVal: heightVal,
          imperialVal: Number((heightVal * 3.28084).toFixed(1)),
          unitMetric: "meters",
          unitImperial: "feet",
          colorClass: isCurrent
            ? "bg-brand-orange border-brand-orange shadow-[0_0_20px_rgba(255,102,0,0.6)] animate-pulse"
            : "bg-brand-orange/80 border-brand-orange/50 shadow-[0_0_10px_rgba(255,102,0,0.25)]",
          description: m.type,
        };
      });

      return [...machineItems, ...landmarksHeight].sort((a, b) => a.metricVal - b.metricVal);
    }
  }, [activeMetric, machines, currentMachineId]);

  // Max value to compute percentages
  const maxVal = useMemo(() => {
    return Math.max(...chartItems.map((item) => (unitSystem === "metric" ? item.metricVal : item.imperialVal)));
  }, [chartItems, unitSystem]);

  return (
    <div className={`bg-zinc-950/95 border border-zinc-800/80 rounded-xl p-5 md:p-8 shadow-2xl relative transition-all duration-200 ${isScrolling ? "pointer-events-none select-none" : ""}`}>
      {/* Subtle industrial framing */}
      <div className="absolute top-0 left-6 h-0.5 w-24 bg-brand-orange" />
      <div className="absolute top-0 right-6 h-0.5 w-12 bg-zinc-800" />

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-black tracking-wider text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-brand-orange" />
            SHOWDOWN DASHBOARD
          </h2>
          <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-semibold">
            Megastructures & landmarks vs massive machines
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-black/50 p-1 rounded-lg border border-zinc-800/50 self-start md:self-auto">
          <button
            onClick={() => setActiveMetric("weight")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 cursor-pointer ${
              activeMetric === "weight"
                ? "bg-zinc-800 text-brand-orange border border-zinc-700/50 active-border-glow shadow-md"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            Operating Weight
          </button>
          <button
            onClick={() => setActiveMetric("height")}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 cursor-pointer ${
              activeMetric === "height"
                ? "bg-zinc-800 text-brand-orange border border-zinc-700/50 active-border-glow shadow-md"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Milestone className="w-3.5 h-3.5" />
            Max Height / Reach
          </button>
        </div>
      </div>

      {/* Comparative chart block */}
      <div className="space-y-5 relative">
        {/* Grid lines in background */}
        <div className="absolute inset-0 flex flex-col justify-between py-1 pointer-events-none select-none z-0">
          <div className="w-full border-b border-zinc-900/30" />
          <div className="w-full border-b border-zinc-900/30" />
          <div className="w-full border-b border-zinc-900/30" />
          <div className="w-full border-b border-zinc-900/30" />
          <div className="w-full border-b border-zinc-900/30" />
        </div>

        {/* Chart Rows */}
        <div className="relative z-10 space-y-4">
          {chartItems.map((item) => {
            const val = unitSystem === "metric" ? item.metricVal : item.imperialVal;
            const unit = unitSystem === "metric" ? item.unitMetric : item.unitImperial;
            const pct = Math.max(2, (val / maxVal) * 100); // minimum 2% for visibility
            const isCurrent = item.id === currentMachineId;

            return (
              <div key={item.id} className={`group/row flex flex-col gap-1 ${isCurrent ? "scale-[1.02] border border-brand-orange/20 p-2 rounded-lg bg-brand-orange/5" : ""}`}>
                {/* Labels Header */}
                <div className="flex justify-between items-baseline text-xs font-medium px-1">
                  <span
                    className={`font-semibold tracking-wide transition-colors duration-300 ${
                      item.isLandmark
                        ? "text-zinc-400 group-hover/row:text-zinc-200"
                        : isCurrent
                          ? "text-brand-orange font-black text-sm"
                          : "text-zinc-200 font-heading group-hover/row:text-brand-orange"
                    }`}
                  >
                    {item.name}{" "}
                    {isCurrent && <span className="text-[10px] bg-brand-orange text-black font-black px-1.5 py-0.5 rounded uppercase tracking-wider ml-1.5 animate-pulse">Selected</span>}
                    <span className="text-[10px] text-zinc-600 font-normal italic ml-1">
                      ({item.description})
                    </span>
                  </span>
                  <span
                    className={`font-bold transition-colors duration-300 font-heading ${
                      isCurrent
                        ? "text-brand-orange text-sm font-black"
                        : item.isLandmark
                          ? "text-zinc-400"
                          : "text-brand-orange"
                    }`}
                  >
                    {val.toLocaleString()} <span className="text-[10px] text-zinc-500 font-normal lowercase">{unit}</span>
                  </span>
                </div>

                {/* Progress bar line wrapper */}
                <div className="h-7 w-full bg-zinc-900/50 rounded border border-zinc-900 overflow-hidden flex items-center relative p-0.5">
                  {/* Grid tick marks */}
                  <div className="absolute right-[25%] top-0 bottom-0 border-l border-zinc-800/30" />
                  <div className="absolute right-[50%] top-0 bottom-0 border-l border-zinc-800/30" />
                  <div className="absolute right-[75%] top-0 bottom-0 border-l border-zinc-800/30" />

                  {/* Animated Bar using framer-motion */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ type: "spring", stiffness: 45, damping: 15 }}
                    className={`h-full rounded-sm border ${item.colorClass} will-change-transform flex items-center px-3 relative`}
                  >
                    {/* Glowing highlight animation inside the progress bar */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover/row:animate-[shimmer_1.5s_infinite] pointer-events-none" />
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary insights footer */}
      <div className="mt-8 pt-6 border-t border-zinc-900 flex items-start gap-3 bg-zinc-950/30 p-4 rounded-lg border border-zinc-900">
        <HelpCircle className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
        <div className="text-xs text-zinc-500 leading-relaxed">
          <span className="font-bold text-zinc-400 block mb-1">
            HOW TO INTERPRET THE SCALES:
          </span>
          {activeMetric === "weight" ? (
            <p>
              Operating Weight calculations measure the operational mass of the machines fully loaded. Notice how the
              gigantic <strong className="text-zinc-300">Bagger 293 (14,200 tonnes)</strong> outclasses even the iconic{" "}
              <strong className="text-zinc-300">Eiffel Tower (10,100 tonnes)</strong> in sheer weight, highlighting the
              staggering volume of structural steel in its bucket-wheel frame.
            </p>
          ) : (
            <p>
              Maximum Height / Reach measures the vertical height of the machine. The crawler crane{" "}
              <strong className="text-zinc-300">Liebherr LR 13000 (245m)</strong> stands taller than a 50-story skyscraper,
              allowing it to reach nearly to the top of the <strong className="text-zinc-300">Eiffel Tower (330m)</strong>,
              while the <strong className="text-zinc-300">Bagger 293 (96m)</strong> towers completely above the entire{" "}
              <strong className="text-zinc-300">Statue of Liberty (93m)</strong>.
            </p>
          )}
        </div>
      </div>

      {/* Shimmer keyframes styling */}
      <style jsx global>{`
        @keyframes shimmer {
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  );
}
