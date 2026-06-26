"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  OperatingDomain,
  HumanScaleCategory,
  SuperpowerPurpose,
  MachineSchema,
} from "@/app/types/machine";
import MachineCard from "@/app/components/MachineCard";
import FilterPanel from "@/app/components/FilterPanel";
import { Construction, HardHat, ShieldAlert, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

export default function Home() {
  const router = useRouter();
  const [selectedDomains, setSelectedDomains] = useState<OperatingDomain[]>([]);
  const [selectedScaleCategories, setSelectedScaleCategories] = useState<
    HumanScaleCategory[]
  >([]);
  const [selectedSuperpowers, setSelectedSuperpowers] = useState<
    SuperpowerPurpose[]
  >([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedCardId, setHighlightedCardId] = useState<string | null>(
    null,
  );
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  const [machines, setMachines] = useState<MachineSchema[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchMachines() {
      try {
        const res = await fetch("/api/machines");
        if (res.ok) {
          const data = await res.json();
          setMachines(data);
        }
      } catch (err) {
        console.error("Failed to load machines:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMachines();
  }, []);

  // Carousel auto-play logic
  const featuredMachines = useMemo(
    () => machines.filter((m) => m.isFeatured),
    [machines],
  );
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);

  useEffect(() => {
    if (featuredMachines.length === 0) return;
    const timer = setInterval(() => {
      setActiveCarouselIdx((prev) => (prev + 1) % featuredMachines.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featuredMachines]);

  const handleToggleDomain = (domain: OperatingDomain) => {
    setSelectedDomains((prev) =>
      prev.includes(domain)
        ? prev.filter((d) => d !== domain)
        : [...prev, domain],
    );
  };

  const handleToggleScale = (scale: HumanScaleCategory) => {
    setSelectedScaleCategories((prev) =>
      prev.includes(scale) ? prev.filter((s) => s !== scale) : [...prev, scale],
    );
  };

  const handleToggleSuperpower = (superpower: SuperpowerPurpose) => {
    setSelectedSuperpowers((prev) =>
      prev.includes(superpower)
        ? prev.filter((s) => s !== superpower)
        : [...prev, superpower],
    );
  };

  const handleResetFilters = () => {
    setSelectedDomains([]);
    setSelectedScaleCategories([]);
    setSelectedSuperpowers([]);
    setSearchQuery("");
  };

  // Perform multi-dimensional filtration over the active dataset
  const filteredMachines = useMemo(() => {
    return machines.filter((machine) => {
      if (
        selectedDomains.length > 0 &&
        !selectedDomains.includes(machine.domain)
      ) {
        return false;
      }
      if (
        selectedScaleCategories.length > 0 &&
        !selectedScaleCategories.includes(machine.scaleCategory)
      ) {
        return false;
      }
      if (
        selectedSuperpowers.length > 0 &&
        !selectedSuperpowers.includes(machine.superpower)
      ) {
        return false;
      }
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const nameMatch = machine.name.toLowerCase().includes(query);
        const modelMatch = machine.model.toLowerCase().includes(query);
        if (!nameMatch && !modelMatch) {
          return false;
        }
      }
      return true;
    });
  }, [
    machines,
    selectedDomains,
    selectedScaleCategories,
    selectedSuperpowers,
    searchQuery,
  ]);

  // Reset pagination on filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [
    selectedDomains,
    selectedScaleCategories,
    selectedSuperpowers,
    searchQuery,
  ]);

  // Scroll back to top on page change
  useEffect(() => {
    const handleScroll = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
      document.body.scrollTo({ top: 0, behavior: "smooth" });
    };
    const timer = setTimeout(handleScroll, 50);
    return () => clearTimeout(timer);
  }, [currentPage]);

  const paginatedMachines = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredMachines.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredMachines, currentPage]);

  const totalPages = Math.ceil(filteredMachines.length / ITEMS_PER_PAGE);

  // Relational link handler to support scrolling & highlights
  const handleRelationalLinkClick = (targetId: string) => {
    router.push(`/machines/${targetId}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-black text-zinc-100 industrial-grid justify-center items-center p-6">
        <div className="flex flex-col items-center max-w-sm text-center space-y-6">
          <div className="relative w-16 h-16 border-2 border-brand-orange border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(255,102,0,0.3)] flex items-center justify-center">
            <img
              src="/icon.svg"
              alt="Mega Machines"
              className="w-8 h-8 animate-pulse select-none pointer-events-none"
            />
          </div>
          <div>
            <h2 className="text-lg font-black tracking-widest text-white uppercase font-heading animate-pulse">
              {isLoading ? "Loading Machines..." : "No machines found"}
            </h2>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-2">
              Syncing telemetry logs & heavy asset database...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-100 industrial-grid pb-20">
      {/* Sleek top warning header strip */}
      <div className="w-full text-white py-1 px-4 text-center text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 select-none z-50">
        <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
        Operational Notice: Maximum engineering load active. View parameters.
        <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
      </div>

      {/* Main Header */}
      <header className="relative w-full max-w-7xl mx-auto px-6 pt-12 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-zinc-900 z-40">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Construction className="w-5 h-5 text-brand-orange animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange font-heading">
              apex of heavy engineering
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-wider text-white leading-tight uppercase max-w-4xl">
            Earth&apos;s Most Brutal Titans:{" "}
            <span className="text-brand-orange">
              Inside the Apex of Global Engineering
            </span>
          </h1>
          <h2 className="text-xs md:text-sm font-bold uppercase tracking-wider text-zinc-400 mt-4 font-heading">
            Where Theoretical Physics Meets Colossal Steel Construction
          </h2>
          <p className="text-xs text-zinc-500 mt-2 max-w-2xl leading-relaxed">
            From deep-sea mineral extraction vessels to heavy-lift stratospheric
            aircraft, humanity&apos;s most ambitious projects require machines
            that defy normal human scale. This platform catalogs the living
            giants currently deployed in active global duty—translating
            mind-boggling industrial metrics into visual, real-world analogies.
          </p>

          {/* Dynamic Live Tracker Metric Block for Google rich snippets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 p-4 bg-zinc-950/60 border border-zinc-900 rounded-lg max-w-3xl backdrop-blur-sm shadow-[0_0_15px_rgba(0,240,255,0.05)]">
            <div>
              <div className="text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                Total Fleet Mass
              </div>
              <div className="text-sm font-black text-brand-orange font-heading mt-0.5">
                45,000+ Tonnes
              </div>
              <div className="text-[9px] text-zinc-600 uppercase mt-0.5">
                Heavier than 4 Eiffel Towers
              </div>
            </div>
            <div>
              <div className="text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                Combined Power
              </div>
              <div className="text-sm font-black text-brand-orange font-heading mt-0.5">
                500,000+ HP
              </div>
              <div className="text-[9px] text-zinc-600 uppercase mt-0.5">
                Maximum active output
              </div>
            </div>
            <div>
              <div className="text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                Operating Domains
              </div>
              <div className="text-sm font-black text-brand-orange font-heading mt-0.5">
                4 Domains
              </div>
              <div className="text-[9px] text-zinc-600 uppercase mt-0.5">
                Land, Ocean, Air & Space
              </div>
            </div>
            <div>
              <div className="text-[9px] uppercase text-zinc-500 font-bold tracking-wider">
                Active Telemetry
              </div>
              <div className="text-sm font-black text-green-400 font-heading mt-0.5">
                ONLINE
              </div>
              <div className="text-[9px] text-zinc-600 uppercase mt-0.5">
                Live database sync
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Immersive Hero Section & Telemetry Ticker */}
      <section className="w-full max-w-7xl mx-auto px-6 mt-8 relative rounded-2xl overflow-hidden bg-zinc-950/80 border border-zinc-800/80 min-h-[360px] flex flex-col justify-between z-30">
        {/* Grid Background overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[size:20px_20px] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] z-0" />

        {/* Image Slideshow Background */}
        {featuredMachines.length > 0 && featuredMachines[activeCarouselIdx] && (
          <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCarouselIdx}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 w-full h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
                {featuredMachines[activeCarouselIdx].imageUrl ? (
                  featuredMachines[activeCarouselIdx].imageUrl.startsWith(
                    "data:",
                  ) ||
                  featuredMachines[activeCarouselIdx].imageUrl.startsWith(
                    "/api/",
                  ) ? (
                    <img
                      src={featuredMachines[activeCarouselIdx].imageUrl}
                      alt={featuredMachines[activeCarouselIdx].name}
                      className="absolute inset-0 w-full h-full object-cover opacity-35 select-none pointer-events-none transform-gpu"
                    />
                  ) : (
                    <Image
                      src={featuredMachines[activeCarouselIdx].imageUrl}
                      alt={featuredMachines[activeCarouselIdx].name}
                      fill
                      priority
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      className="object-cover opacity-35 select-none pointer-events-none transform-gpu"
                    />
                  )
                ) : (
                  <div className="absolute inset-0 bg-zinc-950/90 flex items-center justify-center border border-zinc-900/50">
                    <div className="text-zinc-700 text-xs font-bold uppercase tracking-widest flex flex-col items-center gap-2">
                      <Construction className="w-8 h-8 opacity-20" />
                      <span>TELEMETRY AWAITING IMAGE ASSET</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 p-8 md:p-12 flex-1 flex flex-col justify-center max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-orange font-heading">
              FEATURED COMMAND FLEET
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-black text-white tracking-wider uppercase font-heading">
            {featuredMachines[activeCarouselIdx]?.name ?? "LOADING..."}
          </h2>

          <p className="text-zinc-400 text-xs md:text-sm mt-3 leading-relaxed font-medium">
            {featuredMachines[activeCarouselIdx]?.company?.historyHighlight ??
              ""}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() =>
                featuredMachines[activeCarouselIdx] &&
                handleRelationalLinkClick(
                  featuredMachines[activeCarouselIdx].id,
                )
              }
              className="px-6 py-3 bg-brand-orange text-black font-black uppercase tracking-wider text-xs rounded-lg hover:bg-white hover:shadow-[0_0_15px_rgba(255,102,0,0.5)] transition-all duration-300 cursor-pointer"
            >
              INSPECT BEHEMOTH
            </button>
            {featuredMachines[activeCarouselIdx] && (
              <Link
                href={`/machines/${featuredMachines[activeCarouselIdx].id}`}
                className="px-6 py-3 bg-zinc-900/90 text-zinc-300 border border-zinc-800 font-black uppercase tracking-wider text-xs rounded-lg hover:bg-zinc-800 hover:text-white transition-all duration-300"
              >
                FULL REPORT →
              </Link>
            )}
          </div>
        </div>

        {/* Telemetry Ticker */}
        <div className="w-full bg-black/60 border-t border-zinc-900 overflow-hidden py-3 relative z-20">
          <div className="animate-marquee whitespace-nowrap flex gap-10 text-[10px] font-black uppercase tracking-widest text-zinc-400 select-none">
            {Array(4)
              .fill(null)
              .map((_, i) => (
                <span key={i} className="flex items-center gap-10">
                  <span>⚡ FLEET TELEMETRY ACTIVE</span>
                  <span className="text-brand-orange">●</span>
                  <span>{machines.length} COLOSSAL BEHEMOTHS</span>
                  <span className="text-brand-orange">●</span>
                  <span>₹2,799.8 CRORE ($339.5M) COMBINED VALUE</span>
                  <span className="text-brand-orange">●</span>
                  <span>189,480 TONNES FLEET MASS</span>
                  <span className="text-brand-orange">●</span>
                  <span>MAX REACH 245 METERS</span>
                  <span className="text-brand-orange">●</span>
                  <span>109,000 MAX HORSEPOWER</span>
                  <span className="text-brand-orange">●</span>
                </span>
              ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="w-full max-w-7xl mx-auto px-6 py-12 space-y-16 relative z-30">
        {/* Layout containing Filter Panel & Machine List */}
        <div className="flex flex-col lg:flex-row gap-8">
          <FilterPanel
            selectedDomains={selectedDomains}
            onToggleDomain={handleToggleDomain}
            selectedScaleCategories={selectedScaleCategories}
            onToggleScale={handleToggleScale}
            selectedSuperpowers={selectedSuperpowers}
            onToggleSuperpower={handleToggleSuperpower}
            onResetFilters={handleResetFilters}
            totalFilteredCount={filteredMachines.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <div className="flex-1 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <HardHat className="w-5 h-5 text-brand-orange" />
                <h2 className="text-xl font-bold uppercase tracking-wider text-white">
                  Operational Fleet
                </h2>
              </div>

              {/* Domain Quick-swap Tabs */}
              <div className="flex bg-zinc-900/40 p-1 rounded-lg border border-zinc-800/80 overflow-x-auto scrollbar-none max-w-full sm:max-w-xs md:max-w-sm">
                <button
                  onClick={() => setSelectedDomains([])}
                  className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    selectedDomains.length === 0
                      ? "bg-zinc-800 text-brand-orange border border-zinc-700/50"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  ALL
                </button>
                {(["LAND", "WATER", "STATIONARY"] as OperatingDomain[]).map(
                  (domain) => (
                    <button
                      key={domain}
                      onClick={() => setSelectedDomains([domain])}
                      className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded transition-all duration-300 whitespace-nowrap cursor-pointer ${
                        selectedDomains.length === 1 &&
                        selectedDomains[0] === domain
                          ? "bg-zinc-800 text-brand-orange border border-zinc-700/50"
                          : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {domain}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className="h-px bg-zinc-900 w-full" />

            {/* Top Search Input */}
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search colossal titans by name or model..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 pl-11 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange/40 transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 p-1 rounded-full hover:bg-zinc-900 transition-all cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {paginatedMachines.length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-fadeIn">
                  {paginatedMachines.map((machine, index) => (
                    <MachineCard
                      key={machine.id}
                      machine={machine}
                      machines={machines}
                      priority={index < 2}
                      onRelationalLinkClick={handleRelationalLinkClick}
                      isHighlighted={highlightedCardId === machine.id}
                    />
                  ))}
                </div>

                {/* Pagination Navigation */}
                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between border-t border-zinc-900 pt-6 mt-8 gap-4">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 rounded hover:bg-zinc-800 hover:text-white disabled:opacity-40 disabled:hover:bg-zinc-900 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      ← Previous Page
                    </button>

                    <div className="flex gap-2 items-center flex-wrap justify-center">
                      {Array.from({ length: totalPages }).map((_, i) => {
                        const pageNum = i + 1;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setCurrentPage(pageNum)}
                            className={`w-8 h-8 flex items-center justify-center text-xs font-bold rounded transition-all cursor-pointer ${
                              currentPage === pageNum
                                ? "bg-brand-orange text-black border border-brand-orange shadow-[0_0_10px_rgba(255,102,0,0.3)]"
                                : "bg-zinc-950 border border-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300 rounded hover:bg-zinc-800 hover:text-white disabled:opacity-40 disabled:hover:bg-zinc-900 disabled:cursor-not-allowed transition-all cursor-pointer"
                    >
                      Next Page →
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-zinc-950/80 border border-zinc-850 rounded-xl p-12 text-center text-zinc-500 font-medium text-sm font-heading uppercase tracking-wider">
                No titans match your filters. Reset to see full fleet.
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-900 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 uppercase tracking-widest font-semibold z-30">
        <div>
          © {new Date().getFullYear()} Monster Machines Inc. All rights
          reserved.
        </div>
        <div className="flex items-center gap-4">
          <a
            href="/docs/IDEA.md"
            target="_blank"
            className="hover:text-brand-orange transition-colors"
          >
            Project Specs
          </a>
          <span className="text-zinc-800">|</span>
          <a
            href="/docs/non-functional.md"
            target="_blank"
            className="hover:text-brand-orange transition-colors"
          >
            NFR Rules
          </a>
        </div>
      </footer>

      {/* Marquee Animation styling */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-25%, 0, 0); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }
      `,
        }}
      />
    </div>
  );
}
