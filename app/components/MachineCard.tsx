"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useUnit } from "@/app/context/UnitContext";
import { Machine } from "@/app/types/machine";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";
import AnalogyBox from "./AnalogyBox";
import { FileText, Cpu, Settings, Users, Link as LinkIcon } from "lucide-react";

interface MachineCardProps {
  machine: Machine;
  machines?: Machine[];
  priority?: boolean;
  onRelationalLinkClick?: (targetId: string) => void;
  isHighlighted?: boolean;
}

export default function MachineCard({
  machine,
  machines,
  priority = false,
  onRelationalLinkClick,
  isHighlighted = false,
}: MachineCardProps) {
  const { unitSystem, currency } = useUnit();
  const [activeTab, setActiveTab] = useState<"specs" | "history">("specs");
  const [selectedSpecIndex, setSelectedSpecIndex] = useState<number>(0);

  // Price formatting based on the selected currency
  const priceString = useMemo(() => {
    const { inrCrore, usdMillion } = machine.pricing;
    const isINR = currency === "INR";
    const priceData = isINR ? inrCrore : usdMillion;
    const symbol = isINR ? "₹" : "$";
    const suffix = isINR ? " Crore" : "M";
    const est = priceData.isEstimated ? "Est. " : "";

    if (priceData.min === priceData.max) {
      return `${est}${symbol}${priceData.min}${suffix}`;
    }
    return `${est}${symbol}${priceData.min} - ${symbol}${priceData.max}${suffix}`;
  }, [machine.pricing, currency]);

  // Dynamic spec conversion (Metric vs Imperial) based on the unitSystem context
  const displaySpecs = useMemo(() => {
    const isImperial = unitSystem === "imperial";
    return machine.primaryMetrics.map((metric) => {
      let val = metric.value;
      let unit = metric.unit;

      if (isImperial) {
        if (metric.unit === "tonnes") {
          val = Math.round(metric.value * 1.10231);
          unit = "tons";
        } else if (metric.unit === "meters") {
          val = Number((metric.value * 3.28084).toFixed(1));
          unit = "feet";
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
        nonTechAnalogy: metric.analogy,
      };
    });
  }, [machine.primaryMetrics, unitSystem]);

  const selectedSpec = displaySpecs[selectedSpecIndex] || displaySpecs[0];

  // Resolve relational target names dynamically from machines list if available
  const relationalDetails = useMemo(() => {
    if (!machines) return null;
    if (machine.powersMachineId) {
      const target = machines.find((m) => m.id === machine.powersMachineId);
      if (target) {
        return { id: target.id, name: target.name, type: "powers" };
      }
    }
    if (machine.poweredByEngineId) {
      const target = machines.find((m) => m.id === machine.poweredByEngineId);
      if (target) {
        return { id: target.id, name: target.name, type: "poweredBy" };
      }
    }
    return null;
  }, [machine.powersMachineId, machine.poweredByEngineId, machines]);

  return (
    <Card
      id={`card-${machine.id}`}
      isHighlighted={isHighlighted}
    >
      {/* Image Container with Fixed aspect ratio to avoid CLS */}
      <div className="relative w-full aspect-video overflow-hidden bg-zinc-950">
        {machine.imageUrl ? (
          machine.imageUrl.startsWith("data:") || machine.imageUrl.startsWith("/api/") ? (
            <img
              src={machine.imageUrl}
              alt={machine.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
            />
          ) : (
            <Image
              src={machine.imageUrl}
              alt={machine.name}
              fill
              priority={priority}
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiA5IiB3aWR0aD0iMTYiIGhlaWdodD0iOSI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjkiIGZpbGw9IiMxNjE2MTYiLz48L3N2Zz4="
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
            />
          )
        ) : (
          <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center border border-zinc-900/50">
            <Settings className="w-10 h-10 text-zinc-800 animate-spin mb-2" style={{ animationDuration: "12s" }} />
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-600">
              NO IMAGE RECORDED
            </div>
            <div className="text-[9px] uppercase tracking-wider text-zinc-700 mt-1">
              STATUS: OFFLINE TELEMETRY
            </div>
          </div>
        )}
        {/* Shadow overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-90" />

        {/* Category & Origin Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <Badge variant="orange">{machine.type}</Badge>
          <Badge variant="dark">{machine.domain}</Badge>
          <Badge variant="dark">{machine.company.originCountry}</Badge>
        </div>
      </div>

      {/* Details Section */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        {/* Name and Price Header */}
        <div className="flex justify-between items-start gap-4 mb-4 border-b border-zinc-800/50 pb-4">
          <div>
            <Link href={`/machines/${machine.id}`} className="block group/title">
              <h3 className="text-xl font-bold tracking-tight text-white group-hover/title:text-brand-orange transition-colors cursor-pointer">
                {machine.name}
              </h3>
            </Link>
            <p className="text-xs text-zinc-500 mt-0.5">
              By {machine.company.name} | Period: {machine.manufacturingPeriod.startYear} - {machine.manufacturingPeriod.endYear}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-base font-bold tracking-wider text-brand-orange">
              {priceString}
            </span>
            <p className="text-[9px] uppercase tracking-widest text-zinc-500 font-medium mt-0.5">
              estimated cost
            </p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-black/40 p-1 rounded-lg border border-zinc-800/60 mb-5">
          <button
            onClick={() => setActiveTab("specs")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all duration-300 cursor-pointer ${
              activeTab === "specs"
                ? "bg-zinc-800 text-brand-orange border border-zinc-700/50 active-border-glow"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/20"
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            Specs
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all duration-300 cursor-pointer ${
              activeTab === "history"
                ? "bg-zinc-800 text-brand-orange border border-zinc-700/50 active-border-glow"
                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/20"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            History
          </button>
        </div>

        {/* Tab Content Panels */}
        <div className="flex-1 flex flex-col justify-between">
          {activeTab === "specs" ? (
            <div className="space-y-4">
              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 gap-2">
                {displaySpecs.map((spec, index) => {
                  const isSelected = selectedSpecIndex === index;
                  return (
                    <button
                      key={spec.label}
                      onClick={() => setSelectedSpecIndex(index)}
                      className={`flex flex-col justify-between p-3 rounded-lg border text-left transition-all duration-300 cursor-pointer select-none ${
                        isSelected
                          ? "bg-zinc-800/40 border-brand-orange/60 shadow-[0_0_10px_rgba(255,102,0,0.1)]"
                          : "bg-black/20 border-zinc-800/50 hover:bg-zinc-800/20 hover:border-zinc-700/50"
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-1.5 block truncate">
                        {spec.label}
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span
                          className={`text-sm font-bold transition-colors ${
                            isSelected ? "text-brand-orange" : "text-zinc-200"
                          }`}
                        >
                          {spec.value}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-medium lowercase">
                          {spec.unit}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Analogy Box linked dynamically to selected spec */}
              {selectedSpec && <AnalogyBox analogy={selectedSpec.nonTechAnalogy} />}
            </div>
          ) : (
            <div className="space-y-4">
              {/* History Text */}
              <div className="bg-black/30 border border-zinc-800/50 rounded-lg p-4 leading-relaxed text-zinc-300 text-sm">
                <p>{machine.company.historyHighlight}</p>
              </div>

              {/* Technical Profile metadata */}
              <div className="border border-zinc-800 bg-zinc-950/50 p-4 rounded-lg space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 border-b border-zinc-850 pb-2 mb-1 flex items-center gap-1.5">
                  <Settings className="w-3.5 h-3.5 text-brand-orange" />
                  Engineering Details
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                      Power Plant
                    </span>
                    <span className="font-semibold text-zinc-300 block truncate" title={machine.engineDetails.engineType}>
                      {machine.engineDetails.engineType}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                      Horsepower
                    </span>
                    <span className="font-bold text-zinc-200 block">
                      {machine.engineDetails.horsepower.toLocaleString()} hp
                    </span>
                  </div>
                  {machine.engineDetails.fuelAppetitePerHour && (
                    <div className="col-span-2">
                      <span className="text-[9px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                        Fuel Intake / Appetite
                      </span>
                      <span className="font-semibold text-zinc-300 block text-xs">
                        {machine.engineDetails.fuelAppetitePerHour}
                      </span>
                    </div>
                  )}
                  {machine.engineDetails.displacementLiters && (
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                        Displacement
                      </span>
                      <span className="font-bold text-zinc-300 block">
                        {machine.engineDetails.displacementLiters.toLocaleString()} Liters
                      </span>
                    </div>
                  )}
                  {machine.engineDetails.rpmRange && (
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                        RPM Range
                      </span>
                      <span className="font-semibold text-zinc-300 block">
                        {machine.engineDetails.rpmRange}
                      </span>
                    </div>
                  )}
                </div>

                {/* Operator Details */}
                <div className="border-t border-zinc-800/80 pt-3 mt-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 pb-2 mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-brand-orange" />
                    Crew & Cockpit
                  </h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-500">Crew Size:</span>
                      <span className="font-bold text-zinc-300">{machine.operatorDetails.crewSize} Operator(s)</span>
                    </div>
                    {machine.operatorDetails.cabinTech.length > 0 && (
                      <div className="flex flex-col gap-0.5 mt-1.5">
                        <span className="text-[9px] uppercase tracking-wider text-zinc-500">Cabin Tech:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {machine.operatorDetails.cabinTech.map((tech) => (
                            <span key={tech} className="bg-zinc-800 px-1.5 py-0.5 rounded text-[10px] text-zinc-400 border border-zinc-700/30">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Relational Link Banner */}
          {relationalDetails && (
            <div className="mt-4 p-3 bg-brand-orange/5 border border-brand-orange/20 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-zinc-500 flex items-center gap-1">
                <LinkIcon className="w-3 h-3 text-brand-orange" />
                {relationalDetails.type === "powers" ? "Powering Vessel:" : "Driven By:"}
              </span>
              {onRelationalLinkClick ? (
                <button
                  onClick={() => onRelationalLinkClick(relationalDetails.id)}
                  className="font-bold text-brand-orange hover:text-white transition-colors text-right cursor-pointer text-[10px] uppercase tracking-wider flex items-center gap-1 self-end sm:self-auto"
                >
                  {relationalDetails.name} →
                </button>
              ) : (
                <Link
                  href={`/machines/${relationalDetails.id}`}
                  className="font-bold text-brand-orange hover:text-white transition-colors text-right cursor-pointer text-[10px] uppercase tracking-wider flex items-center gap-1 self-end sm:self-auto"
                >
                  {relationalDetails.name} →
                </Link>
              )}
            </div>
          )}

          {/* Full Profile & Specs Link Button */}
          <Button
            variant="outline"
            href={`/machines/${machine.id}`}
            className="mt-5 w-full"
          >
            Full Profile & Specs →
          </Button>
        </div>
      </div>
    </Card>
  );
}
