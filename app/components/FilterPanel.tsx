"use client";

import { useState } from "react";
import { OperatingDomain, HumanScaleCategory, SuperpowerPurpose } from "@/app/types/machine";
import {
  SlidersHorizontal,
  RotateCcw,
  X,
  Info,
  Search,
  Truck,
  Ship,
  Compass,
  Plane,
  Rocket,
  Building2,
  Ruler,
  Award,
  Zap
} from "lucide-react";

interface FilterPanelProps {
  selectedDomains: OperatingDomain[];
  onToggleDomain: (domain: OperatingDomain) => void;
  selectedScaleCategories: HumanScaleCategory[];
  onToggleScale: (scale: HumanScaleCategory) => void;
  selectedSuperpowers: SuperpowerPurpose[];
  onToggleSuperpower: (superpower: SuperpowerPurpose) => void;
  onResetFilters: () => void;
  totalFilteredCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const DOMAIN_LABELS: Record<OperatingDomain, { title: string; desc: string }> = {
  LAND: { title: "Land Titans", desc: "Ground-based trucks, rails, and diggers." },
  WATER: { title: "Ocean Giants", desc: "Vessels that sail the ocean surfaces." },
  UNDERWATER: { title: "Deep Sea", desc: "Submersibles and deep-sea excavation equipment." },
  AIR: { title: "Sky Behemoths", desc: "Heavy planes and cargo transport aircraft." },
  SPACE: { title: "Cosmic Explorers", desc: "Rockets and space station components." },
  STATIONARY: { title: "Fixed Platforms", desc: "Mega engines, oil rigs, and land generators." },
};

const SCALE_LABELS: Record<HumanScaleCategory, { title: string; desc: string }> = {
  HOUSE_SIZED: { title: "House Sized", desc: "Comparable in size to a typical two-story family home." },
  BOEING_747_SCALE: { title: "Boeing 747 Scale", desc: "Wingspan or boom reach matching jumbo jet dimensions." },
  SKYSCRAPER_SCALE: { title: "Skyscraper Scale", desc: "Stands tall enough to rival city office buildings." },
  EIFFEL_TOWER_WEIGHT: { title: "Eiffel Weight", desc: "Exceeds 10,000 tonnes, heavier than famous monuments." },
};

const SUPERPOWER_LABELS: Record<SuperpowerPurpose, { title: string; desc: string }> = {
  EARTH_MOVER: { title: "Earth Mover", desc: "Machines built to scoop, dig, or tunnel the earth." },
  HEAVY_LIFTER: { title: "Heavy Lifter", desc: "Cranes and gantries lifting thousands of tonnes." },
  GLOBAL_TRANSPORTER: { title: "Global Logistics", desc: "Transporting cargo and bulk goods across the planet." },
  SPACE_EXPLORER: { title: "Space Hardware", desc: "Pioneering technology to explore beyond Earth." },
  ENERGY_GENERATOR: { title: "Energy & Thrust", desc: "Engines supplying immense power and propulsion." },
};

const DOMAIN_ICONS: Record<OperatingDomain, any> = {
  LAND: Truck,
  WATER: Ship,
  UNDERWATER: Compass,
  AIR: Plane,
  SPACE: Rocket,
  STATIONARY: Building2,
};

const SCALE_ICONS: Record<HumanScaleCategory, any> = {
  HOUSE_SIZED: Building2,
  BOEING_747_SCALE: Plane,
  SKYSCRAPER_SCALE: Ruler,
  EIFFEL_TOWER_WEIGHT: Award,
};

const SUPERPOWER_ICONS: Record<SuperpowerPurpose, any> = {
  EARTH_MOVER: SlidersHorizontal,
  HEAVY_LIFTER: Zap,
  GLOBAL_TRANSPORTER: Ship,
  SPACE_EXPLORER: Rocket,
  ENERGY_GENERATOR: Zap,
};

export default function FilterPanel({
  selectedDomains,
  onToggleDomain,
  selectedScaleCategories,
  onToggleScale,
  selectedSuperpowers,
  onToggleSuperpower,
  onResetFilters,
  totalFilteredCount,
  searchQuery,
  onSearchChange,
}: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<string | null>(null);

  const activeFiltersCount =
    selectedDomains.length + selectedScaleCategories.length + selectedSuperpowers.length + (searchQuery ? 1 : 0);

  const renderContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-orange" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">
            Fleet Command Filters
          </h2>
        </div>
        {activeFiltersCount > 0 && (
          <button
            onClick={onResetFilters}
            className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-zinc-500 hover:text-brand-orange transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">
          Search Titan
        </label>
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name or model..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 pl-9 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/40 transition-all"
          />
          <Search className="w-4 h-4 text-zinc-600 absolute left-3 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 p-0.5 rounded-full hover:bg-zinc-800"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Section 1: Operating Domain */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
          Operating Domain
        </h3>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(DOMAIN_LABELS) as OperatingDomain[]).map((domain) => {
            const isChecked = selectedDomains.includes(domain);
            const labelData = DOMAIN_LABELS[domain];
            const Icon = DOMAIN_ICONS[domain] || Truck;
            return (
              <button
                key={domain}
                onClick={() => onToggleDomain(domain)}
                title={labelData.desc}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 cursor-pointer select-none ${
                  isChecked
                    ? "bg-brand-orange/15 border-brand-orange text-brand-orange shadow-[0_0_10px_rgba(255,102,0,0.15)]"
                    : "bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{labelData.title.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 2: Superpower Purpose */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
          Superpower Purpose
        </h3>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SUPERPOWER_LABELS) as SuperpowerPurpose[]).map((sup) => {
            const isChecked = selectedSuperpowers.includes(sup);
            const labelData = SUPERPOWER_LABELS[sup];
            const Icon = SUPERPOWER_ICONS[sup] || Zap;
            return (
              <button
                key={sup}
                onClick={() => onToggleSuperpower(sup)}
                title={labelData.desc}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 cursor-pointer select-none ${
                  isChecked
                    ? "bg-brand-orange/15 border-brand-orange text-brand-orange shadow-[0_0_10px_rgba(255,102,0,0.15)]"
                    : "bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{labelData.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 3: Human-Scale Category */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
          Human Scale
        </h3>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(SCALE_LABELS) as HumanScaleCategory[]).map((scale) => {
            const isChecked = selectedScaleCategories.includes(scale);
            const labelData = SCALE_LABELS[scale];
            const Icon = SCALE_ICONS[scale] || Ruler;
            return (
              <button
                key={scale}
                onClick={() => onToggleScale(scale)}
                title={labelData.desc}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg border transition-all duration-300 cursor-pointer select-none ${
                  isChecked
                    ? "bg-brand-orange/15 border-brand-orange text-brand-orange shadow-[0_0_10px_rgba(255,102,0,0.15)]"
                    : "bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{labelData.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Results Stats */}
      <div className="pt-4 border-t border-zinc-850 flex items-center justify-between text-xs">
        <span className="text-zinc-500 font-medium">Matching Fleet:</span>
        <span className="font-bold text-brand-orange font-heading">
          {totalFilteredCount} Machine(s)
        </span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Panel */}
      <aside className="hidden lg:block w-72 shrink-0 bg-zinc-950/80 border border-zinc-850 rounded-xl p-5 shadow-2xl h-fit sticky top-24 self-start">
        {renderContent()}
      </aside>

      {/* Mobile/Tablet Bar & Overlay */}
      <div className="lg:hidden w-full flex items-center justify-between bg-zinc-950/80 border border-zinc-850 p-4 rounded-xl shadow-lg select-none mb-6">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="w-4.5 h-4.5 text-brand-orange animate-pulse" />
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Filter Options
            </h2>
            {activeFiltersCount > 0 ? (
              <span className="text-[10px] text-brand-orange font-medium">
                {activeFiltersCount} filter(s) active
              </span>
            ) : (
              <span className="text-[10px] text-zinc-500">Show all</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {activeFiltersCount > 0 && (
            <button
              onClick={onResetFilters}
              className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider hover:text-white px-2 py-1 rounded"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-1.5 bg-brand-orange text-black font-bold uppercase tracking-wider text-[10px] rounded hover:bg-white transition-colors cursor-pointer"
          >
            Adjust
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex justify-end">
          <div className="w-full max-w-sm h-full bg-zinc-900 border-l border-zinc-800 p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs uppercase font-bold tracking-widest text-zinc-400 font-heading">
                  Configure Filters
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderContent()}
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-3 bg-brand-orange hover:bg-white text-black font-bold uppercase text-xs tracking-wider rounded mt-8 transition-colors cursor-pointer"
            >
              Apply & Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
