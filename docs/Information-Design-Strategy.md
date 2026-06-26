I've got you. Your architecture is solid, but **your information design is missing.** You're building a feature-rich structure without a strategy for how Gen-Z actually consumes information: **fast, visual, scannable, and tactile.**

Here's a comprehensive plan:

---

## 🎯 Information Design Strategy for Gen-Z

### The Problem With Your Current Plan:

- ✅ Good: Modular data, performance optimized
- ❌ Missing: **Visual hierarchy, progressive disclosure, micro-interactions, and "wow" moments**
- ❌ Missing: **Mobile-first information density**
- ❌ Missing: **Comparison tools and visual metaphors**

**Gen-Z doesn't read walls of text.** They scroll, scan headers, click interactive cards, and skip unless something visually pops. You need to:

1. **Reduce cognitive load** — show ~20% info on first glance, hide 80% behind interactions
2. **Use visual metaphors** — "This truck weighs as much as 14 elephants" beats "Maximum payload: 450 tons"
3. **Make comparisons immediate** — side-by-side sliders, visual scales
4. **Reward interaction** — smooth animations, satisfying button feedback

---

## 📊 Dashboard View (Machine Listing)

### Current Weakness:

Just rendering 4 machine cards in a grid doesn't _sell_ the machines. You need **visual storytelling at a glance.**

### Improved Structure:

```
[HERO SECTION - 40% viewport height]
├─ Bold headline: "Earth's Most Brutal Machines"
├─ Animated stat bar (scrolling numbers):
│  "4 Titans | $150B+ Combined Value | 2,500+ Tons Average"
└─ Hero image carousel (auto-advance with pause-on-hover)

[CATEGORY FILTER TABS] ← Interactive, highlights active
├─ All Machines
├─ Haul Trucks
├─ Excavators
├─ Cranes

[MACHINE CARDS - HIGH VISUAL IMPACT]
Each card should be:
├─ BIG image (60% of card area) ← Visual first
│  └─ Image overlays:
│     - Price badge (top-right, glow effect)
│     - Category tag (top-left, semi-transparent)
│     - "Compare" checkbox (appears on hover)
│
├─ Quick stats bar (bottom 30%):
│  ├─ Weight indicator (visual bar: tiny to massive)
│  ├─ Height indicator (visual bar)
│  ├─ Price in local currency (animated counter)
│  └─ "Learn More" button (subtle, arrow appears on hover)
│
└─ On hover/tap:
   ├─ Entire card lifts (GPU: transform translate-y)
   ├─ Stats expand slightly
   └─ Background image blurs (no layout shift)
```

### Implementation Details:

```tsx
// @/app/components/MachineCard.tsx
import { useState } from "react";
import Image from "next/image";

export const MachineCard = ({ machine, isComparing, onCompareToggle }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-xl bg-black border border-zinc-800 cursor-pointer transition-all duration-300"
      style={{
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: isHovered ? "0 20px 60px rgba(255, 102, 0, 0.3)" : "none",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-zinc-900">
        <Image
          src={machine.imageUrl}
          alt={machine.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          priority={false}
          placeholder="blur"
        />

        {/* Overlay badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute top-3 right-3 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold">
          ${machine.price.usdMillion.max}M
        </div>

        <div className="absolute top-3 left-3 bg-zinc-900/80 backdrop-blur-sm text-zinc-300 px-2 py-1 rounded text-xs uppercase tracking-wider">
          {machine.category}
        </div>

        {/* Compare checkbox - appears on hover */}
        <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <input
            type="checkbox"
            checked={isComparing}
            onChange={() => onCompareToggle(machine.id)}
            className="w-5 h-5 cursor-pointer accent-orange-600"
          />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg text-white">{machine.name}</h3>

        {/* Visual indicator bars */}
        <div className="space-y-2">
          <StatBar
            label="Weight"
            value={
              machine.specs.find((s) => s.label === "Maximum Payload")?.value
            }
            max={450} // Tons - normalize across all
            unit="tons"
          />
          <StatBar
            label="Height"
            value={
              machine.specs.find((s) => s.label === "Operating Height")?.value
            }
            max={150} // Meters
            unit="m"
          />
        </div>

        {/* CTA */}
        <button className="w-full mt-4 bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 group/btn">
          Learn More
          <span className="group-hover/btn:translate-x-1 transition-transform">
            →
          </span>
        </button>
      </div>
    </div>
  );
};

// Reusable visual bar component
const StatBar = ({ label, value, max, unit }) => {
  const percentage = (value / max) * 100;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-zinc-400">
        <span>{label}</span>
        <span className="font-mono font-bold text-white">
          {value.toLocaleString()} {unit}
        </span>
      </div>
      <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
```

---

## 🔍 Single Machine View (Deep Dive)

### Current Weakness:

A single machine page can become a wall of specs. Gen-Z will bounce immediately.

### Improved Structure (Mobile-First):

```
[HERO SECTION - Full Width Image with Parallax]
├─ Large machine image (priority={true})
├─ Floating card overlay (bottom-right):
│  ├─ Machine name (H1)
│  ├─ Company name + origin flag
│  └─ Quick stat chips (Weight | Height | Engine Power)

[STICKY MOBILE HEADER]
├─ Machine name (stays at top while scrolling)
├─ Price toggle: INR ↔ USD (animated)
└─ Share button

[SECTION 1: THE WOW FACTOR]
├─ Bold, single stat: "Weighs as much as..."
│  (Interactive slider comparing to everyday objects)
│  ├─ Slider shows: 14 Elephants → 3 School Buses → 450 Tons
│  └─ Icons + animation on drag
│
└─ "Size comparison" visual:
   Machine silhouette overlaid on recognizable landmarks
   (Statue of Liberty, Eiffel Tower, Building)

[SECTION 2: INTERACTIVE SPECS TABS]
├─ Tab 1: "Quick Facts" (cards with icons, NOT a table)
│  ├─ [Icon] Max Payload: 450 tons
│  ├─ [Icon] Operating Height: 114m
│  ├─ [Icon] Bucket Capacity: 218 cubic meters
│  └─ Presented as visual cards, not a boring table
│
├─ Tab 2: "By The Numbers" (animated counters on scroll)
│  └─ Large stats that *tick up* when visible:
│     ₹830 Cr | $100M | 45 Years of Production
│
└─ Tab 3: "Real-World Analogies" (callout boxes)
   └─ "Operating Height: Taller than 30-story building"

[SECTION 3: COMPANY BACKSTORY]
├─ Timeline (if company has interesting history)
├─ Origin country (with flag icon)
└─ Fun fact callout

[SECTION 4: VISUAL COMPARISON]
├─ Horizontal scroll bar chart:
│  Machine Weight vs. Competitors
│  Machine Height vs. Competitors
│  Price per Ton vs. Competitors
│
└─ Use color coding (this machine = orange, others = gray)

[SECTION 5: "HOW IT WORKS" - Animated Explainer]
├─ Simple animation or infographic:
│  "Loading ➜ Digging ➜ Transporting ➜ Dumping"
│
└─ Each step has 1-2 sentence explanation + icon

[CTA SECTION]
├─ "Compare with another machine" button
│  (Opens a modal/drawer with quick filter to select another)
│
└─ "Share this beast" (social sharing + copy link)
```

### Implementation Details:

```tsx
// @/app/machines/[id]/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { machines } from "@/app/data/machines";

export default function MachinePage({ params }) {
  const machine = machines.find((m) => m.id === params.id);
  const [activeTab, setActiveTab] = useState("facts");
  const [currency, setCurrency] = useState<"inr" | "usd">("inr");

  return (
    <main className="bg-black text-white min-h-screen">
      {/* HERO */}
      <section className="relative h-screen overflow-hidden">
        <Image
          src={machine.imageUrl}
          alt={machine.name}
          fill
          className="object-cover"
          priority
          placeholder="blur"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* Floating card */}
        <div className="absolute bottom-8 right-8 bg-black/80 backdrop-blur-md border border-orange-600/30 rounded-xl p-6 max-w-sm">
          <h1 className="text-4xl font-bold mb-2">{machine.name}</h1>
          <p className="text-orange-500 font-semibold mb-4">
            {machine.company.name}
          </p>

          <div className="flex gap-3 flex-wrap">
            {machine.specs.slice(0, 3).map((spec) => (
              <div
                key={spec.label}
                className="bg-zinc-900 px-3 py-1 rounded-lg text-sm"
              >
                <span className="text-zinc-400">{spec.label}:</span>
                <span className="ml-2 font-bold">
                  {spec.value} {spec.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY HEADER (Mobile) */}
      <div className="sticky top-0 z-40 bg-black/95 backdrop-blur border-b border-zinc-800 px-4 py-3 flex justify-between items-center md:hidden">
        <h2 className="font-bold">{machine.name}</h2>
        <button
          onClick={() =>
            setCurrency((curr) => (curr === "inr" ? "usd" : "inr"))
          }
          className="text-orange-500 text-sm font-bold"
        >
          {currency.toUpperCase()}
        </button>
      </div>

      {/* CONTENT */}
      <div className="max-w-4xl mx-auto px-4 py-12 space-y-16">
        {/* WOW FACTOR: Size Comparison Slider */}
        <SizeComparisonSlider machine={machine} />

        {/* TABS */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-zinc-900">
            <TabsTrigger value="facts">Quick Facts</TabsTrigger>
            <TabsTrigger value="numbers">By The Numbers</TabsTrigger>
            <TabsTrigger value="analogies">Real-World</TabsTrigger>
          </TabsList>

          <TabsContent value="facts" className="space-y-4 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {machine.specs.map((spec) => (
                <SpecCard
                  key={spec.label}
                  label={spec.label}
                  value={spec.value}
                  unit={spec.unit}
                  analogy={spec.nonTechAnalogy}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="numbers" className="space-y-8 mt-8">
            <AnimatedCounter
              label="Price (Starting)"
              value={
                currency === "inr"
                  ? machine.price.inrCrore.min
                  : machine.price.usdMillion.min
              }
              suffix={currency === "inr" ? " Crore ₹" : " Million USD"}
              duration={2}
            />
            <AnimatedCounter
              label="Years in Production"
              value={40}
              duration={2}
            />
          </TabsContent>

          <TabsContent value="analogies" className="space-y-6 mt-8">
            {machine.specs.map((spec) => (
              <AnalogyBox key={spec.label} analogy={spec.nonTechAnalogy} />
            ))}
          </TabsContent>
        </Tabs>

        {/* COMPARISON CHART */}
        <ComparisonCharts machine={machine} allMachines={machines} />

        {/* CTA */}
        <div className="text-center space-y-4">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
            Compare with Another Machine
          </button>
        </div>
      </div>
    </main>
  );
}
```

---

## 🎨 Component Library (Reusable "Wow" Elements)

### 1. **AnimatedCounter** (for stats reveal)

```tsx
export const AnimatedCounter = ({
  label,
  value,
  suffix = "",
  duration = 2,
}) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);

  useEffect(() => {
    let start = 0;
    const increment = value / (duration * 60); // 60 FPS
    const interval = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(interval);
  }, [value, duration]);

  return (
    <div className="text-center py-8">
      <p className="text-zinc-400 text-sm mb-2">{label}</p>
      <p className="text-6xl font-bold text-orange-500">
        {count.toLocaleString()}
        {suffix}
      </p>
    </div>
  );
};
```

### 2. **SizeComparisonSlider** (interactive wow moment)

```tsx
export const SizeComparisonSlider = ({ machine }) => {
  const [sliderValue, setSliderValue] = useState(0);

  const comparisons = [
    { label: "Elephants", value: 14, icon: "🐘" },
    { label: "School Buses", value: 3, icon: "🚌" },
    { label: "Tons", value: 450, icon: "⚖️" },
  ];

  const current =
    comparisons[Math.floor((sliderValue / 100) * comparisons.length)];

  return (
    <div className="bg-zinc-900 rounded-xl p-8 border border-zinc-800 text-center">
      <h2 className="text-3xl font-bold mb-8">
        This Machine Weighs As Much As...
      </h2>

      <div className="text-6xl mb-4">{current.icon}</div>
      <p className="text-4xl font-bold text-orange-500 mb-2">
        {current.value} {current.label}
      </p>
      <p className="text-zinc-400 mb-8">Drag to compare →</p>

      <input
        type="range"
        min="0"
        max="100"
        value={sliderValue}
        onChange={(e) => setSliderValue(Number(e.target.value))}
        className="w-full h-2 bg-zinc-800 rounded-full cursor-pointer accent-orange-600"
      />
    </div>
  );
};
```

### 3. **SpecCard** (visual stat presentation)

```tsx
export const SpecCard = ({ label, value, unit, analogy }) => (
  <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-orange-600/50 transition-colors">
    <h3 className="text-orange-500 font-bold text-sm uppercase mb-2">
      {label}
    </h3>
    <p className="text-4xl font-bold mb-2">
      {value} <span className="text-lg text-zinc-400">{unit}</span>
    </p>
    <p className="text-zinc-500 text-sm italic">{analogy}</p>
  </div>
);
```

---

## 📱 Mobile Optimization (Critical for Gen-Z)

```tsx
// Dashboard: 1 column on mobile, 2 on tablet, 3 on desktop
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Single view: Stack everything vertically
// Sticky header on mobile
// Touch-friendly buttons (min 44px height)
// Horizontal scrolling charts on mobile (not vertical)
```

---

## 🚀 Implementation Roadmap

| Phase | Task                                                      | Priority  |
| ----- | --------------------------------------------------------- | --------- |
| 1     | Build `SpecCard`, `StatBar`, `AnimatedCounter` components | 🔴 High   |
| 2     | Create `SizeComparisonSlider` interactive element         | 🟡 Medium |
| 3     | Refactor dashboard to card-based with visual indicators   | 🔴 High   |
| 4     | Build single machine page with tabs                       | 🔴 High   |
| 5     | Add comparison chart (`ShowdownDashboard`)                | 🟡 Medium |
| 6     | Optimize images (WebP, AVIF, lazy loading)                | 🔴 High   |
| 7     | Add animations (framer-motion or vanilla CSS)             | 🟡 Medium |
| 8     | Mobile testing & breakpoint refinement                    | 🔴 High   |

---

## 💡 Gen-Z Engagement Tricks

1. **"Swipe right" to compare** — Use horizontal scroll on mobile
2. **Gamify stats** — "You've unlocked the biggest truck" badges
3. **Share-worthy moments** — "This machine costs more than X celebrities' net worth"
4. **Short-form facts** — Max 1-2 sentences per stat
5. **Visual hierarchy** — Image > Big stat > Small explanation
6. **Micro-interactions** — Button "press" feedback, smooth counters, subtle glow on hover

This execution plan bridges heavy engineering data with high-retention information design. It addresses your 12 FPS issue through strict CSS layers, while satisfying the Gen-Z user pattern: **Visual-first, interactive, micro-disclosed, and highly contextual.**

Here is the elaboration of your plan, broken down into production tactics, data pipelines, and responsive design systems.

---

## 🎯 1. Information Design Strategy: The Architecture of Attention

To prevent cognitive bounce, the interface utilizes a **"20/80 Progressive Disclosure"** hierarchy. The user is never forced to read data; they are enticed to uncover it.

```
[Level 1: Visual Identity]  ➜  [Level 2: Spatial Analogy]  ➜  [Level 3: Hard Telemetry]
   (Card / Media Hook)            (Slider / Matchup)               (Tabbed Spec Sheet)

```

### Visual Metaphor Mapping

Instead of relying on dry engineering metrics, the system translates integers into physical volume. Below is how the data file maps mathematical metrics to human scale anchors:

| Metric         | Machine           | Raw Value                       | Gen-Z Spatial Anchor                                      |
| -------------- | ----------------- | ------------------------------- | --------------------------------------------------------- |
| **Payload**    | Belaz 75710       | $496\text{ tons}$               | "Equivalent to carrying 300 family cars simultaneously."  |
| **Throughput** | Caterpillar 6090  | $10,000\text{ t/hr}$            | "Moves an entire city block's worth of earth every hour." |
| **Altitude**   | Liebherr LR 13000 | $248\text{ meters}$             | "Taller than the towers of the Golden Gate Bridge."       |
| **Volume**     | Bagger 293        | $240,000\text{ }m^3\text{/day}$ | "Fills 100 Olympic-sized swimming pools every 24 hours."  |

---

## 📊 2. The Dashboard View (The Listing Engine)

The listing page functions like a video game character select screen. Rather than traditional layout loops, it uses hardware-accelerated animations to keep the main execution thread completely unblocked.

### Production Implementation Note for `MachineCard.tsx`

To permanently eliminate scroll lag, remove layout altering styles from your hover states. Do not use inline `style` tags with React state values, as they trigger constant element repaints. Replace them with Tailwind utility classes that rely strictly on the GPU compositor layer (`transform: translate3d`).

```tsx
// Optimized Card Wrapper Component
export const SmoothMachineCard = ({ machine }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-[#0D0D0D] border border-zinc-800/80 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-orange-500/40 will-change-transform hover:shadow-[0_20px_40px_-15px_rgba(255,102,0,0.15)]">
      {/* Visual Component Body */}
    </div>
  );
};
```

---

## 🔍 3. Single Machine View (The Deep Dive Hub)

The deep dive view shifts entirely to a mobile-first, tactile interface. When users scroll down on a mobile browser, a persistent, lightweight tracking panel keeps the system responsive.

```
+---------------------------------------+
|  [Titan Name]         [INR ⇄ USD]     |  <-- Sticky Mobile Header (44px touch target)
+---------------------------------------+
|                                       |
|          PARALLAX MEDIA ENGINE        |
|                                       |
+---------------------------------------+
|   [ 🐘 Slider ] [ 📊 Specs ] [ 🇩🇪 Bio ] |  <-- Fixed Horizontal Segment Controllers
+---------------------------------------+

```

### Tabbed Segment Blueprint

- **Quick Facts Tab:** Avoids plain markdown tables. Renders dynamic micro-cards using high-contrast svg icons.
- **By The Numbers Tab:** Utilizes the `IntersectionObserver` API to fire the `AnimatedCounter` component only when the user scrolls past the threshold, preventing off-screen JavaScript calculation loops.
- **Real-World Tab:** Isolates complex industrial engineering mechanics into clean callout structures.

---

## 🎨 4. Component Library Architecture

### Component 1: Hardware-Accelerated `AnimatedCounter.tsx`

Using an intervals loop (`setInterval`) can cause memory leaks and irregular updates if frames drop. A cleaner approach is to use the native browser `requestAnimationFrame` API to ensure value shifts are synchronized perfectly with the screen refresh cycle.

```tsx
import { useEffect, useState, useRef } from "react";

export const FastCounter = ({ value, duration = 1.5, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    let startTime: number | null = null;
    const localValue = value;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        countRef.current = Math.floor(localValue * progress);
        setCount(countRef.current);
        requestAnimationFrame(animate);
      } else {
        setCount(localValue);
      }
    };

    requestAnimationFrame(animate);
  }, [value, duration]);

  return (
    <span className="font-mono font-black tracking-tight text-orange-500">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};
```

### Component 2: `SizeComparisonSlider.tsx`

To give users intuitive spatial awareness, this component maps a standard `<input type="range" />` element directly to active viewport element layers.

```tsx
// Using a simple index-mapping calculation to drive visual state changes
const comparisons = [
  { text: "14 African Bush Elephants", scale: "1x" },
  { text: "3 Extended School Buses", scale: "1.2x" },
  { text: "A Heavy Haul Freight Train Car", scale: "2x" },
];
```

---

## 📱 5. Mobile Layout & Performance Matrix

To safely deliver a 60 FPS user experience across varying hardware scales, the CSS layer uses explicit optimization rules:

```css
@layer utilities {
  /* Suppresses layout recalculation loops when scrolling on mobile devices */
  .gpu-layer-optimize {
    transform: translateZ(0);
    backface-visibility: hidden;
    perspective: 1000px;
  }
}
```

- **Touch Targets:** Interactive buttons, sliders, and tabs feature a minimum tap footprint of $44\text{px} \times 44\text{px}$ with defensive padding to prevent erroneous user interactions.
- **Horizontal Overflow Containers:** Comparison graphs use CSS flexbox structures configured with standard horizontal scrolling (`overflow-x: auto`), matching native swipe habits on smaller form-factor touch screens.

---

## 🚀 6. Execution Roadmap

```
[PHASE 1: Core Systems]     ➜  [PHASE 2: Interactive Modules] ➜  [PHASE 3: Optimization]
- central machines.ts data     - SizeComparisonSlider            - Implement Next.js images
- basic dynamic route layout   - Chart integration               - Global unit conversions

```

1. **Phase 1 (Core Systems):** Construct the TypeScript typing structures and build out the dynamic configuration files.
2. **Phase 2 (Interactive Modules):** Build the hardware-accelerated slider interfaces and implement standard container layouts.
3. **Phase 3 (Optimization):** Configure Next.js lazy-loading routes and wrap heavy data dashboards inside non-SSR functional elements.
