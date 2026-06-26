### The Next.js Modular Architecture Prompt

```text
Act as a Principal Frontend Architect specializing in Next.js (App Router), Tailwind CSS, and TypeScript. Build a highly scalable, modular, and modern web application titled "MONSTER MACHINES: The Apex of Heavy Engineering."

The key architectural requirement is absolute modularity: it must be effortless to add new machines in the future by simply updating a single centralized data configuration file.

### Technical Stack & Architecture Instructions:
1. Framework: Next.js 14+ / 15+ (App Router). Use standard directory structures (`app/page.tsx`, `app/components/`, `app/data/`).
2. Styling: Tailwind CSS for responsive layout, custom animations, and utility-first design.
3. Typography: Use Next.js Google Fonts (`next/font/google`) to load a high-tech font like 'Orbitron' or 'Space Grotesque' for headers, and 'Inter' for body prose.
4. Charts: Implement clean, responsive data visualizations using Lucide Icons and a lightweight library like Recharts or standard Tailwind-based bar charts.

### Modular Data Architecture (Crucial for future listings):
Create a file at `@/app/data/machines.ts` that exports a strongly typed array of machine objects. The type definition should structurally look like this:
interface Machine {
  id: string; // e.g., 'belaz-75710'
  name: string;
  category: string;
  company: { name: string; origin: string; history: string; period: string };
  price: { inrCrore: { min: number; max: number }; usdMillion: { min: number; max: number }; estimated?: boolean };
  specs: { label: string; value: string | number; unit: string; nonTechAnalogy: string }[];
  technical: { engine: string; horsepower: number; operations: string };
  imageUrl: string;
}

Seed this configuration file with the data for:
1. Belaz 75710 (Haul Truck) - ₹56.7 to ₹70.8 Crore / $7.5M to $9.5M USD
2. Caterpillar 6090 FS (Hydraulic Shovel) - ₹166 to ₹249 Crore / $20M to $30M USD
3. Liebherr LR 13000 (Crawler Crane) - ₹225 to ₹250 Crore / $27M to $30M USD
4. Bagger 293 (Bucket Wheel Excavator) - Estimated ₹830+ Crore / ~$100M+ USD

### Reusable UI Components Needed:
Instead of hardcoding pages, map through the data array using these modular components:
- `<MachineCard />`: Renders an individual machine's quick stats, image placeholder, and currency badge. Includes an interactive tab/toggle to switch between technical specs and historical data.
- `<AnalogyBox />`: A beautifully stylized, high-contrast callout block that highlights the non-technical, human-friendly real-world size comparisons.
- `<ShowdownDashboard />`: A centralized charts component that dynamically loops over the `@/app/data/machines.ts` data to generate comparative visual bar graphs for total weight and maximum height scales against real-world landmarks (like the Eiffel Tower or Statue of Liberty).
- `<UnitToggle />`: A global state or context toggle allowing the entire UI to switch instantly between Metric and Imperial values, and Price in INR vs USD.

### Design Theme & Feel:
- Dark Industrial / Cyberpunk. Deep blacks (#0D0D0D), clean structural borders, glassmorphic card overlays (`backdrop-blur-md`), and vibrant Safety Orange (`#FF6600`) as the dominant interactive element color.
- Responsive design out of the box: a clean 1-column layout on mobile, transitioning smoothly into side-by-side spec layouts and visual chart dashboards on desktop.

Provide fully functional, production-ready, clean TypeScript and Next.js component files.

```
