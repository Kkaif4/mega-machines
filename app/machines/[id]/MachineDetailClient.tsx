"use client";

import { useState, useMemo, useEffect } from "react";
import { useUnit } from "@/app/context/UnitContext";
import { Machine } from "@/app/types/machine";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/app/components/ui/Button";
import Badge from "@/app/components/ui/Badge";
import GridOverlay from "@/app/components/ui/GridOverlay";
import AnimatedCounter from "@/app/components/ui/AnimatedCounter";
import SizeComparisonSlider from "@/app/components/ui/SizeComparisonSlider";
import SpecCard from "@/app/components/ui/SpecCard";
import ShowdownDashboard from "@/app/components/ShowdownDashboard";
import {
  ArrowLeft,
  Scale,
  Cpu,
  Compass,
  Link as LinkIcon,
  Fuel,
  Users,
  Calendar,
  DollarSign,
  Ruler,
  Gauge,
  ArrowUp,
  Trash2,
  Upload,
  Star,
} from "lucide-react";

// Fleet max constants for comparison bar gauges
const FLEET_MAX = {
  weight: 14200, // Bagger 293
  height: 245, // Liebherr LR 13000
  length: 502, // Overburden Conveyor Bridge F60
  speed: 64, // Belaz 75710
};

const getMetricIcon = (type: string) => {
  if (type.includes("weight")) return <Scale className="w-4 h-4" />;
  if (type.includes("height")) return <ArrowUp className="w-4 h-4" />;
  if (type.includes("speed")) return <Gauge className="w-4 h-4" />;
  return <Ruler className="w-4 h-4" />;
};

export default function MachineDetailClient({
  id,
  initialMachine,
  initialAllMachines,
}: {
  id: string;
  initialMachine?: Machine | null;
  initialAllMachines?: Machine[];
}) {
  const { unitSystem, currency } = useUnit();
  const [machine, setMachine] = useState<Machine | null>(initialMachine || null);
  const [allMachines, setAllMachines] = useState<Machine[]>(initialAllMachines || []);
  const [isLoading, setIsLoading] = useState(!initialMachine);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSettingPrimary, setIsSettingPrimary] = useState(false);
  const [galleryUrls, setGalleryUrls] = useState<string[]>(
    initialMachine?.galleryUrls || (initialMachine?.imageUrl ? [initialMachine.imageUrl] : [])
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isHoveringImage, setIsHoveringImage] = useState(false);
  const isDev = process.env.NODE_ENV === "development";

  // Fetch machine and all machines from API and sync with props
  useEffect(() => {
    if (initialMachine) {
      setMachine(initialMachine);
      setGalleryUrls(initialMachine.galleryUrls || (initialMachine.imageUrl ? [initialMachine.imageUrl] : []));
      setActiveImageIdx(0);
    }
    if (initialAllMachines) {
      setAllMachines(initialAllMachines);
    }

    async function fetchMachineAndAll() {
      try {
        const [resMachine, resAll] = await Promise.all([
          fetch(`/api/machines/${id}`),
          fetch(`/api/machines`),
        ]);
        if (resMachine.ok) {
          const data = await resMachine.json();
          setMachine(data as Machine);
          setGalleryUrls(data.galleryUrls || (data.imageUrl ? [data.imageUrl] : []));
        }
        if (resAll.ok) {
          const dataAll = await resAll.json();
          setAllMachines(dataAll as Machine[]);
        }
      } catch (err) {
        console.error("Failed to load machine data:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMachineAndAll();
  }, [id, initialMachine, initialAllMachines]);

  // Auto-slide gallery logic (5-second interval) with hover pause
  useEffect(() => {
    if (galleryUrls.length <= 1 || isHoveringImage) return;

    const interval = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % galleryUrls.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [galleryUrls, isHoveringImage]);

  // Unit conversion helper (must be above early returns for hooks order)
  const displayMetrics = useMemo(() => {
    if (!machine) return [];
    return machine.primaryMetrics.map((metric) => {
      let val: number | string = metric.value;
      let unit = metric.unit;

      if (unitSystem === "imperial") {
        if (metric.unit === "tonnes") {
          val = Math.round(metric.value * 1.10231);
          unit = "tons";
        } else if (metric.unit === "meters") {
          val = Math.round(metric.value * 3.28084);
          unit = "ft";
        } else if (metric.unit === "km/h") {
          val = Math.round(metric.value * 0.621371);
          unit = "mph";
        } else if (metric.unit === "m³") {
          val = Math.round(metric.value * 1.30795);
          unit = "yd³";
        }
      }

      const displayVal = typeof val === "number" ? val.toLocaleString() : val;

      return {
        label: metric.label,
        value: displayVal,
        unit,
        analogy: metric.analogy,
        rawVal: metric.value,
        convertedVal: val,
        type: metric.label.toLowerCase(),
      };
    });
  }, [machine?.primaryMetrics, unitSystem]);

  const hasHeightAndWeight = useMemo(() => {
    if (!machine) return false;
    const hasWeight = machine.primaryMetrics.some(
      (m) => m.label.toLowerCase() === "weight" && m.value > 0
    );
    const hasHeight = machine.primaryMetrics.some(
      (m) => m.label.toLowerCase() === "height" && m.value > 0
    );
    return hasWeight && hasHeight;
  }, [machine]);

  // Convert pricing
  const priceRange = useMemo(() => {
    if (!machine) return "";
    const pr = machine.pricing;
    if (currency === "INR") {
      const min = pr.inrCrore.min;
      const max = pr.inrCrore.max;
      return min === max
        ? `₹${min} Crore${pr.inrCrore.isEstimated ? " (Est.)" : ""}`
        : `₹${min} - ₹${max} Crore${pr.inrCrore.isEstimated ? " (Est.)" : ""}`;
    } else {
      const min = pr.usdMillion.min;
      const max = pr.usdMillion.max;
      return min === max
        ? `$${min} Million${pr.usdMillion.isEstimated ? " (Est.)" : ""}`
        : `$${min} - $${max} Million${pr.usdMillion.isEstimated ? " (Est.)" : ""}`;
    }
  }, [machine?.pricing, currency]);

  // Resolve relational target names dynamically from allMachines
  const relationalDetails = useMemo(() => {
    if (!machine || allMachines.length === 0) return null;
    if (machine.powersMachineId) {
      const target = allMachines.find((m) => m.id === machine.powersMachineId);
      if (target) {
        return {
          id: target.id,
          name: target.name,
          type: "powers",
        };
      }
    }
    if (machine.poweredByEngineId) {
      const target = allMachines.find((m) => m.id === machine.poweredByEngineId);
      if (target) {
        return {
          id: target.id,
          name: target.name,
          type: "poweredBy",
        };
      }
    }
    return null;
  }, [machine, allMachines]);

  // Loading state while fetching from API
  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-5">
        <div className="relative w-16 h-16 border-2 border-brand-orange border-t-transparent rounded-full animate-spin shadow-[0_0_15px_rgba(255,102,0,0.3)] flex items-center justify-center mb-6">
          <img
            src="/icon.svg"
            alt="Mega Machines"
            className="w-8 h-8 animate-pulse select-none pointer-events-none"
          />
        </div>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest font-heading">
          LOADING TITAN DATA...
        </p>
      </div>
    );
  }

  // If machine doesn't exist, show not found state
  if (!machine) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-5">
        <h1 className="text-3xl font-black text-brand-orange mb-4">
          SYSTEM ERROR: TITAN NOT FOUND
        </h1>
        <p className="text-zinc-400 mb-8 text-center max-w-md">
          The requested heavy machine database ID &apos;{id}&apos; is invalid or
          has been decommissioned.
        </p>
        <Button href="/" variant="primary">
          <ArrowLeft className="w-4 h-4" /> Return to Fleet Command
        </Button>
      </div>
    );
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        const res = await fetch(`/api/machines/${id}/upload`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: base64 }),
        });
        if (res.ok) {
          const data = await res.json();
          setGalleryUrls((prev) => [...prev, data.imageUrl]);
          // Set active to the newly uploaded image
          setActiveImageIdx(galleryUrls.length);
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error("Upload error:", err);
      setIsUploading(false);
    }
  };

  const handleImageDelete = async (imageUrl: string) => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/machines/${id}/upload`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl }),
      });
      if (res.ok) {
        setGalleryUrls((prev) => prev.filter((u) => u !== imageUrl));
        // Reset active index
        setActiveImageIdx(0);
        // Update machine primary imageUrl locally if it was deleted
        if (machine && machine.imageUrl === imageUrl) {
          setMachine((prev) => {
            if (!prev) return null;
            const remaining = galleryUrls.filter((u) => u !== imageUrl);
            return {
              ...prev,
              imageUrl: remaining.length > 0 ? remaining[0] : "",
            };
          });
        }
      }
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSetPrimary = async (imageUrl: string) => {
    setIsSettingPrimary(true);
    try {
      const res = await fetch(`/api/machines/${id}/upload`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl }),
      });
      if (res.ok) {
        setMachine((prev) => prev ? { ...prev, imageUrl } : null);
      }
    } catch (err) {
      console.error("Primary update error:", err);
    } finally {
      setIsSettingPrimary(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-brand-orange selection:text-black pb-16">
      <GridOverlay variant="fixed" />

      {/* Navigation Top Header */}
      <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-4 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2 text-xs font-black tracking-widest text-zinc-400 hover:text-brand-orange transition-colors uppercase"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Fleet Command
        </Link>
      </header>

      {/* Main Page Container */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        {/* Machine Hero & Header Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Machine Identity (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge variant="orange">{machine.type}</Badge>
                <Badge variant="dark">
                  <Compass className="w-3.5 h-3.5 text-zinc-400" />{" "}
                  {machine.domain}
                </Badge>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-white leading-none uppercase">
                {machine.name}
              </h1>
              <p className="text-zinc-500 font-mono text-sm tracking-widest uppercase">
                MODEL ID: {machine.model}
              </p>
            </div>

            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900/50 border border-zinc-800/80 p-4 rounded-xl space-y-1">
                <span className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-orange" />{" "}
                  Manufacture Period
                </span>
                <p className="text-lg font-black text-white">
                  {machine.manufacturingPeriod.startYear} -{" "}
                  {machine.manufacturingPeriod.endYear}
                </p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800/80 p-4 rounded-xl space-y-1">
                <span className="text-[10px] font-bold tracking-wider text-zinc-500 uppercase flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-brand-orange" />{" "}
                  Estimated Value
                </span>
                <p className="text-lg font-black text-white">{priceRange}</p>
              </div>
            </div>

            {/* Company Info Box */}
            <div className="p-5 bg-zinc-900/30 border border-zinc-900 rounded-xl space-y-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold text-zinc-300 tracking-wide uppercase">
                  MANUFACTURER: {machine.company.name}
                </h3>
                <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wide">
                  {machine.company.originCountry} (Est.{" "}
                  {machine.company.foundedYear})
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-medium">
                {machine.company.historyHighlight}
              </p>
            </div>
          </div>

          {/* Machine High-Res Hero Image (7 cols) */}
          {/* Machine High-Res Hero Image (7 cols) */}
          <div className="lg:col-span-7">
            <div
              className="relative aspect-video w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] bg-zinc-950 group"
              onMouseEnter={() => setIsHoveringImage(true)}
              onMouseLeave={() => setIsHoveringImage(false)}
            >
              {galleryUrls.length > 0 ? (
                (() => {
                  const src = galleryUrls[activeImageIdx] || machine.imageUrl;
                  return src.startsWith("data:") || src.startsWith("/api/") ? (
                    <img
                      src={src}
                      alt={machine.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                    />
                  ) : (
                    <Image
                      src={src}
                      alt={machine.name}
                      fill
                      priority
                      placeholder="blur"
                      blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiA5IiB3aWR0aD0iMTYiIGhlaWdodD0iOSI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjkiIGZpbGw9IiMxNjE2MTYiLz48L3N2Zz4="
                      sizes="(max-width: 1024px) 100vw, 800px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                    />
                  );
                })()
              ) : (
                <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center border border-zinc-900/50">
                  <Cpu className="w-16 h-16 text-zinc-800 animate-pulse mb-4" />
                  <div className="text-xs font-black uppercase tracking-widest text-zinc-400 font-heading">
                    TELEMETRY AWAITING ASSET
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-600 mt-1.5 font-mono">
                    STATUS: DIRECTORY EMPTY // NO VISUAL DATA RECORDED
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />

              {/* Deploy Badge Overlay */}
              <div className="absolute bottom-4 right-4">
                <Badge
                  variant={
                    machine.status === "ACTIVE_DUTY"
                      ? "active"
                      : machine.status === "HISTORICAL_TITAN"
                        ? "historical"
                        : "development"
                  }
                  className="bg-black/95 px-3 py-1.5 rounded-lg border border-zinc-800"
                >
                  {machine.status.replace(/_/g, " ")}
                </Badge>
              </div>
            </div>

            {/* Gallery Thumbnails + Dev Asset Control Panel */}
            <div className="mt-4 space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-800">
                {galleryUrls.map((url, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? "border-brand-orange shadow-[0_0_15px_rgba(255,102,0,0.5)]"
                        : "border-zinc-800 hover:border-zinc-600"
                    }`}
                  >
                    {url.startsWith("data:") || url.startsWith("/api/") ? (
                      <img
                        src={url}
                        alt={`Gallery ${idx + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <Image
                        src={url}
                        alt={`Gallery ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}

                {isDev && (
                  <label className="w-20 h-14 rounded-lg border-2 border-dashed border-zinc-800 hover:border-brand-orange hover:bg-brand-orange/5 flex flex-col items-center justify-center cursor-pointer transition-all flex-shrink-0">
                    <Upload className="w-4 h-4 text-zinc-500" />
                    <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-wider mt-1">Add Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={isUploading}
                    />
                  </label>
                )}
              </div>

              {/* Asset Actions (Make Primary / Delete) */}
              {isDev && galleryUrls.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl">
                  <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mr-auto">
                    Asset Command //
                  </span>

                  {galleryUrls[activeImageIdx] === machine.imageUrl ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-orange/10 border border-brand-orange/30 rounded-lg text-[10px] font-bold text-brand-orange">
                      <Star className="w-3.5 h-3.5 fill-brand-orange text-brand-orange" />
                      Primary Telemetry Asset
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSetPrimary(galleryUrls[activeImageIdx])}
                      disabled={isSettingPrimary}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950 border border-zinc-800 hover:border-brand-orange text-zinc-400 hover:text-white rounded-lg text-[10px] font-bold transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Star className="w-3.5 h-3.5" />
                      Set as Primary
                    </button>
                  )}

                  <button
                    onClick={() => handleImageDelete(galleryUrls[activeImageIdx])}
                    disabled={isDeleting}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 hover:border-red-500 text-red-400 hover:text-red-200 rounded-lg text-[10px] font-bold transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Decommission Asset
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Fleet Metrics & Analogy Comparisons Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Physical Spec Sheet (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl font-black text-white tracking-wider uppercase border-b border-zinc-900 pb-3 flex items-center gap-2">
              <Scale className="w-5 h-5 text-brand-orange" /> PHYSICAL SPEC
              SHEET & fleet metrics
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayMetrics.map((metric, idx) => {
                // Determine percentage against fleet max if appropriate
                let pct = 0;
                if (metric.type.includes("weight")) {
                  pct = (metric.rawVal / FLEET_MAX.weight) * 100;
                } else if (metric.type.includes("height")) {
                  pct = (metric.rawVal / FLEET_MAX.height) * 100;
                } else if (
                  metric.type.includes("length") ||
                  metric.type.includes("boom length")
                ) {
                  pct = (metric.rawVal / FLEET_MAX.length) * 100;
                } else if (metric.type.includes("speed")) {
                  pct = (metric.rawVal / FLEET_MAX.speed) * 100;
                }

                const animatedVal =
                  typeof metric.convertedVal === "number" ? (
                    <AnimatedCounter
                      value={metric.convertedVal}
                      decimals={metric.convertedVal % 1 === 0 ? 0 : 1}
                    />
                  ) : (
                    metric.value
                  );

                return (
                  <SpecCard
                    key={idx}
                    label={metric.label}
                    value={animatedVal}
                    unit={metric.unit}
                    analogy={metric.analogy}
                    icon={getMetricIcon(metric.type)}
                    progress={pct > 0 ? pct : undefined}
                  />
                );
              })}
            </div>
          </div>

          {/* Technical Diagnostics / Engine Blueprint (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xl font-black text-white tracking-wider uppercase border-b border-zinc-900 pb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-brand-orange" /> POWER & PROPULSION
            </h2>

            {/* Blueprint Grid */}
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 font-mono text-xs text-zinc-400 space-y-5 relative overflow-hidden">
              <GridOverlay variant="watermark" />

              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-zinc-600 uppercase tracking-widest font-black">
                  DIAGNOSTIC SYSTEM
                </span>
                <span className="px-2 py-0.5 bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-[9px] font-bold rounded">
                  {machine.powerSource.replace(/_/g, " ")}
                </span>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                    ENGINE CONFIGURATION:
                  </span>
                  <p className="text-zinc-200 font-semibold">
                    {machine.engineDetails.engineType}
                  </p>
                </div>

                {machine.engineDetails.displacementLiters && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                        DISPLACEMENT:
                      </span>
                      <p className="text-zinc-200 font-semibold">
                        {machine.engineDetails.displacementLiters.toLocaleString()}{" "}
                        L
                      </p>
                    </div>
                    {machine.engineDetails.rpmRange && (
                      <div className="space-y-1">
                        <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                          OPERATIONAL RPM:
                        </span>
                        <p className="text-zinc-200 font-semibold">
                          {machine.engineDetails.rpmRange}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                      TOTAL OUTPUT:
                    </span>
                    <p className="text-zinc-200 font-semibold">
                      {machine.engineDetails.horsepower.toLocaleString()} HP
                      <span className="text-[10px] text-zinc-500 font-normal ml-1">
                        (
                        {Math.round(
                          machine.engineDetails.horsepower * 0.7457,
                        ).toLocaleString()}{" "}
                        kW)
                      </span>
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                      CREW REQ:
                    </span>
                    <p className="text-zinc-200 font-semibold flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-brand-orange" />{" "}
                      {machine.operatorDetails.crewSize} Operator
                      {machine.operatorDetails.crewSize > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>

                <div className="space-y-1 pt-2 border-t border-zinc-900">
                  <span className="text-[10px] text-zinc-600 uppercase tracking-wider flex items-center gap-1">
                    <Fuel className="w-3.5 h-3.5 text-brand-orange" /> FUEL
                    APPETITE / POWER CONSUMPTION:
                  </span>
                  <p className="text-brand-orange font-semibold leading-relaxed">
                    {machine.engineDetails.fuelAppetitePerHour}
                  </p>
                </div>

                {machine.engineDetails.thermalOutput && (
                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-600 uppercase tracking-wider">
                      THERMAL FOOTPRINT:
                    </span>
                    <p className="text-zinc-300 leading-relaxed italic text-[11px]">
                      {machine.engineDetails.thermalOutput}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Cabin Technology Matrix */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                CABIN TECH ARRAY & SAFETY SYSTEMS
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {machine.operatorDetails.cabinTech.map((tech, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 px-4 py-2.5 bg-zinc-900/25 border border-zinc-900 rounded-lg text-xs text-zinc-300 font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_6px_#ff6600]" />
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Relational Navigation Widget */}
            {relationalDetails && (
              <div className="mt-8 p-5 bg-brand-orange/5 border border-brand-orange/20 rounded-xl space-y-4">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-300">
                  <LinkIcon className="w-4 h-4 text-brand-orange" /> SYSTEM
                  CONNECTION
                </div>

                {/* Micro blueprint diagram */}
                <div className="flex justify-between items-center bg-black/60 p-4 rounded-lg border border-zinc-800/80 font-mono text-[10px] text-zinc-500">
                  <div className="text-center">
                    <p className="text-zinc-400 font-bold uppercase">
                      {relationalDetails.type === "powers"
                        ? machine.name
                        : relationalDetails.name}
                    </p>
                    <span className="text-[8px] uppercase">
                      {relationalDetails.type === "powers"
                        ? "Power Source"
                        : "Vessel / Machine"}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col items-center px-4">
                    <div className="w-full h-0.5 bg-brand-orange relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-orange px-2 py-0.5 text-[8px] text-black font-black uppercase rounded">
                        {relationalDetails.type === "powers"
                          ? "DRIVES"
                          : "DRIVEN BY"}
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-zinc-400 font-bold uppercase">
                      {relationalDetails.type === "powers"
                        ? relationalDetails.name
                        : machine.name}
                    </p>
                    <span className="text-[8px] uppercase">
                      {relationalDetails.type === "powers"
                        ? "Vessel / Machine"
                        : "Power Source"}
                    </span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  href={`/machines/${relationalDetails.id}`}
                  className="w-full py-3"
                >
                  View Related Profile: {relationalDetails.name} →
                </Button>
              </div>
            )}

            {/* Scale Comparison Slider */}
            <div className="mt-6">
              <SizeComparisonSlider
                machineId={machine.id}
                machineName={machine.name}
              />
            </div>
          </div>
        </section>

        {/* Comparative Showdown Dashboard */}
        {hasHeightAndWeight && (
          <section className="mt-16 border-t border-zinc-900 pt-16">
            <ShowdownDashboard machines={[machine]} currentMachineId={machine.id} />
          </section>
        )}
      </main>
    </div>
  );
}
