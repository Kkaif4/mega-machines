"use client";

import { useEffect, useState, useRef } from "react";
import { Activity, Cpu, HardDrive, Terminal } from "lucide-react";

export default function PerformanceMonitor() {
  const [fps, setFps] = useState<number>(60);
  const [memory, setMemory] = useState<{ used: number; total: number } | null>(
    null,
  );
  const [loadTime, setLoadTime] = useState<number | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const frameCount = useRef(0);
  const lastTime = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    lastTime.current = performance.now();

    // 1. FPS Tracker
    const tick = () => {
      frameCount.current++;
      const now = performance.now();
      const elapsed = now - lastTime.current;

      if (elapsed >= 1000) {
        setFps(Math.round((frameCount.current * 1000) / elapsed));
        frameCount.current = 0;
        lastTime.current = now;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    // 2. Memory Usage Tracker
    const updateMemory = () => {
      const perf = window.performance;
      if (perf && "memory" in perf) {
        const mem = (
          perf as unknown as {
            memory: { usedJSHeapSize: number; jsHeapSizeLimit: number };
          }
        ).memory;
        setMemory({
          used: Math.round(mem.usedJSHeapSize / 1024 / 1024),
          total: Math.round(mem.jsHeapSizeLimit / 1024 / 1024),
        });
      }
    };

    updateMemory();
    const memInterval = setInterval(updateMemory, 2000);

    // 3. Page Load Time Tracker
    const getNavigationDetails = () => {
      // Small timeout to ensure metrics are finalized
      setTimeout(() => {
        const entries = performance.getEntriesByType("navigation");
        if (entries.length > 0) {
          const entry = entries[0] as PerformanceNavigationTiming;
          setLoadTime(Math.round(entry.duration));
        } else {
          const timing = performance.timing;
          const duration = timing.loadEventEnd - timing.navigationStart;
          if (duration > 0) setLoadTime(duration);
        }
      }, 100);
    };

    if (document.readyState === "complete") {
      getNavigationDetails();
    } else {
      window.addEventListener("load", getNavigationDetails);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearInterval(memInterval);
      window.removeEventListener("load", getNavigationDetails);
    };
  }, []);

  // Determine FPS status color
  const fpsColorClass =
    fps >= 55
      ? "text-emerald-400"
      : fps >= 30
        ? "text-amber-500 animate-pulse"
        : "text-red-500 animate-bounce";

  if (isCollapsed) {
    return (
      <button
        onClick={() => setIsCollapsed(false)}
        title="Open telemetry monitor"
        className="fixed bottom-14 right-4 z-50 flex items-center justify-center p-2.5 rounded-lg bg-zinc-950/90 border border-brand-orange text-brand-orange shadow-[0_0_15px_rgba(255,102,0,0.3)] hover:bg-zinc-900 transition-all duration-300"
      >
        <Activity className="w-4 h-4 animate-pulse" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-14 right-4 z-50 w-56 bg-zinc-950/95 border border-zinc-800 rounded-lg p-3.5 shadow-2xl font-heading select-none transition-[border-color] duration-300 group hover:border-brand-orange/40">
      {/* Title / Action bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-2">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-300">
            SYS telemetry
          </span>
        </div>
        <button
          onClick={() => setIsCollapsed(true)}
          className="text-[9px] text-zinc-500 hover:text-brand-orange uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800/80 transition-colors"
        >
          Min
        </button>
      </div>

      {/* Metrics Rows */}
      <div className="space-y-2.5">
        {/* Frame Rate Meter */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-500 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-zinc-400" />
            FPS
          </span>
          <span className={`font-black ${fpsColorClass}`}>
            {fps}{" "}
            <span className="text-[9px] text-zinc-600 font-normal">FPS</span>
          </span>
        </div>

        {/* Memory Meter */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-500 flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5 text-zinc-400" />
            HEAPS
          </span>
          <span className="font-bold text-zinc-300">
            {memory ? (
              <>
                {memory.used}{" "}
                <span className="text-[9px] text-zinc-600 font-normal">
                  / {memory.total} MB
                </span>
              </>
            ) : (
              <span className="text-zinc-600 italic">unsupported</span>
            )}
          </span>
        </div>

        {/* Page Load Time */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-zinc-500 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-zinc-400" />
            LOAD
          </span>
          <span className="font-bold text-zinc-300">
            {loadTime !== null ? (
              <>
                {loadTime}{" "}
                <span className="text-[9px] text-zinc-600 font-normal">ms</span>
              </>
            ) : (
              <span className="text-zinc-600 animate-pulse">measuring...</span>
            )}
          </span>
        </div>
      </div>

      {/* Frame Status Graph bar */}
      <div className="mt-3 pt-2.5 border-t border-zinc-900">
        <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              fps >= 55
                ? "bg-emerald-500"
                : fps >= 30
                  ? "bg-amber-500"
                  : "bg-red-500"
            }`}
            style={{ width: `${(Math.min(fps, 60) / 60) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
