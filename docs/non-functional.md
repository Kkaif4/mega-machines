## 1. Core Non-Functional Requirements (NFRs)

### 🚀 Performance & Speed

- **First Contentful Paint (FCP):** Under **1.0 second** on a 4G connection.
- **Interaction to Next Paint (INP):** Under **50 milliseconds** (ensuring tabs, toggles, and metric switchers feel instantly responsive).
- **Frame Rate:** Maintained at a consistent **60 FPS** during scrolling and chart animations.

### 📱 Responsiveness & Accessibility

- **Fluid Breakpoints:** Flawless layout adaptions from a 320px mobile screen to a 4K ultra-wide monitor.
- **Accessibility (a11y):** Minimal WCAG 2.1 AA compliance (especially high-contrast text ratios for the dark industrial theme).

### 📈 Scalability & Maintainability

- **O(1) Data Addition:** Adding a new machine to the data file must require zero modifications to the layout components.
- **Build Optimization:** Production builds must statically optimize pages containing the initial 4 machines.

---

## 2. No-Lag & Flawless Performance Instructions

To turn these requirements into reality, feed these exact technical guidelines into your Next.js AI developer tool or apply them to your codebase:

### A. Eliminate Image Lag (The Next.js `Image` Component)

Massive machines require high-resolution images, which usually cause layout shifts and scrolling lag.

- **Instruction:** _Do not use standard HTML `<img>` tags._ Use the Next.js `next/image` component.
- Configure the top 2 machines with `priority={true}` so they prefetch immediately for a fast FCP.
- Force explicit `width` and `height` aspect ratios or use `fill` with a placeholder blurry background (`placeholder="blur"`) to completely eliminate **Cumulative Layout Shift (CLS)**.

### B. Optimize Charts for Smooth Scrolling

Libraries like Chart.js or Recharts can cause major frame drops on mobile devices during scrolling if they handle resizing poorly.

- **Instruction:** Wrap the `<ShowdownDashboard />` component in a Next.js `dynamic()` import with `ssr: false` to prevent heavy canvas chart rendering during initial server load.
- Use `IntersectionObserver` (or libraries like `framer-motion` with `whileInView`) so that charts only animate _once_ they enter the viewport, rather than ticking CPU cycles in the background.

```tsx
// Example of lazy-loading the heavy chart component
import dynamic from "next/dynamic";

const ShowdownDashboard = dynamic(
  () => import("@/app/components/ShowdownDashboard"),
  { ssr: false },
);
```

### C. Zero-Runtime CSS & GPU Acceleration

Complex UI themes with glow effects and borders can trigger heavy browser "repaints."

- **Instruction:** Use Tailwind CSS for static utility classes. Avoid heavy JavaScript-in-CSS runtimes (like styled-components) which add latency to user interactions.
- For interactive transitions (like swapping between Metric and Imperial units or hover scales on cards), restrict animations strictly to GPU-accelerated CSS properties: `transform`, `opacity`, and `translate3d`. Avoid animating layout-altering keys like `height`, `width`, or `margin`.

```tailwind
/* Example of a safe, GPU-accelerated card hover effect */
className="transition-transform duration-300 ease-out transform hover:-translate-y-2 will-change-transform"

```

### D. Static Site Generation (SSG) with ISR

Since the data for these machines changes rarely (e.g., pricing updates or new listings), the site should not fetch data on every single click.

- **Instruction:** Compile the landing page as a static page (`output: 'export'` or default static generation in App Router). Use **Incremental Static Regeneration (ISR)** if you eventually hook it up to a CMS, ensuring the server delivers instant, pre-built HTML to the user instantly.

### E. Debounce Interactive Elements

The currency switchers (INR/USD) and unit toggles (Metric/Imperial) will update multiple data points across the webpage at once.

- **Instruction:** Keep component states localized where possible. If a global state is used, ensure that rapid clicking does not trigger layout recalculation storms. Use lightweight state management or standard React `useMemo` hooks to cache computed unit conversions so they happen instantly.
