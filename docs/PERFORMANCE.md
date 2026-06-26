Dropping all the way down to **12 FPS** means the browser's main thread is completely choked. At 12 FPS, the browser has less than **8 milliseconds** to render a frame instead of the target 16.6ms (for 60Hz) or 8.3ms (for 120Hz).

Since you are building a webpage with heavy tables, live images, and data charts, a drop this severe points to a few specific "performance crimes." Here are the primary reasons your site is lagging at 12 FPS and exactly how to diagnose them:

---

## 1. The Biggest Culprit: Re-rendering Charts on Scroll

If you are using a library like Chart.js or Recharts inside a scrollable layout, the component might be calculating canvas paths **on every single scroll tick**.

- **Why it causes 12 FPS:** The JavaScript main thread is trying to recalculate the bounding boxes and redraw lines up to 60 or 120 times a second while the page is moving.
- **The Fix:** Ensure your charts are rendered once. If they track user mouse hovers (tooltips), disable pointer events on the chart container while scrolling using CSS:

```tsx
// Add a global class or state that applies 'pointer-events-none' to charts when scrolling is active
<div className="pointer-events-none select-none">
  <MyMegaChart />
</div>
```

## 2. "Layout Thrashing" via JavaScript Scroll Listeners

Are you tracking the scroll position via a custom React `useEffect` or `window.addEventListener('scroll', ...)` to trigger animations or parallax effects?

- **Why it causes 12 FPS:** If your code reads a property like `element.getBoundingClientRect()` or `window.scrollY` and immediately updates a React state variable that updates the DOM, you force the browser into a loop called **Layout Thrashing**. The browser has to stop everything, recalculate the entire page layout, paint it, and repeat this multiple times a frame.
- **The Fix:** Completely delete manual scroll listeners. Use the native browser `IntersectionObserver` or CSS-driven scroll animations via `framer-motion`'s `useScroll` hook which uses optimized micro-tasks.

## 3. Excessive `backdrop-blur` and `box-shadow` on Large Areas

The industrial dark theme often uses "glassmorphic" cards (`backdrop-blur-md`) and heavy neon/orange outer glows (`box-shadow: 0 0 50px #ff6600`).

- **Why it causes 12 FPS:** If these cards cover a large percentage of the viewport (especially on mobile or high-DPI retina screens), the GPU has to run an expensive pixel-blurring math operation across millions of pixels on every frame. When combined with scroll vectors, it destroys mobile performance.
- **The Fix:** Temporarily turn off `backdrop-blur` and heavy box-shadow glows. Replace them with solid background hex colors (like `rgba(20, 20, 20, 0.9)`) and thin borders (`border border-zinc-800`). If your FPS jumps back up to 60, your CSS styling was too heavy for the browser's compositor layer.

## 4. Missing Layout Dimensions on Images (CLS)

If you have massive images of these trucks and excavators loading down the page without explicit `width` and `height` dimensions or aspect ratios set up on their parent containers:

- **Why it causes 12 FPS:** As the images stream into the browser asynchronously during a scroll, the page keeps suddenly shifting in height. The browser has to constantly stop and re-calculate the position of _every single text element and table underneath it_.
- **The Fix:** Ensure you are using Next.js `<Image />` with a parent container that has a hardcoded aspect ratio (e.g., Tailwind's `aspect-video` or `aspect-[16/9]`).

---

## 🛠️ Your Immediate 30-Second Diagnostic Action Plan

Don't guess what the issue is—let Chrome tell you instantly.

1. Open your webpage in Google Chrome.
2. Press `F12` to open DevTools and navigate to the **Performance** tab.
3. Click the **Record** button (the small solid circle) and scroll your lagging page up and down for 5 seconds. Click **Stop**.
4. Look at the top bar labeled **Main**. You will see a solid block of red/orange bars.
5. Click on the longest red bars and look at the **Summary** tab at the bottom:

- **If it says "Scripting" (Yellow):** JavaScript is looping excessively on scroll (Check your scroll listeners or chart rendering cycles).
- **If it says "Rendering / Painting" (Purple/Green):** Your CSS is too complex for the browser to render smoothly (Check your blurs, glows, and missing image aspect ratios).

**Yes, this is solid foundational advice.** It nails the root causes and the diagnostic process. But it's missing some Next.js-specific optimizations and doesn't go deep enough on **image rendering**, which you mentioned is a problem for you.

Here's what the guide got right:

- ✅ The 5-step Chrome DevTools diagnostic plan is the fastest way to pinpoint the issue
- ✅ Chart re-rendering on scroll is a real culprit
- ✅ Layout thrashing via scroll listeners kills performance
- ✅ Heavy CSS effects (`backdrop-blur`, `box-shadow`) are expensive

**But here's what's missing for Next.js + images specifically:**

---

## For Image Rendering (Your Case)

### 1. **Use `next/image` with Proper Sizing**

```tsx
import Image from 'next/image';

// ❌ WRONG - causes layout shift
<img src="/truck.jpg" alt="truck" />

// ✅ RIGHT - prevents CLS
<Image
  src="/truck.jpg"
  alt="truck"
  width={800}
  height={600}
  priority={false}  // Only use for above-the-fold images
  placeholder="blur"  // Blur-up while loading
  blurDataURL="data:image/..." // Optional
/>
```

### 2. **Virtualize Large Image Lists**

If you're scrolling through dozens of images, render only the visible ones:

```tsx
import { FixedSizeList } from "react-window";

<FixedSizeList
  height={600}
  itemCount={images.length}
  itemSize={200}
  width="100%"
>
  {({ index, style }) => (
    <Image
      src={images[index].url}
      alt="item"
      width={200}
      height={200}
      style={style}
    />
  )}
</FixedSizeList>;
```

### 3. **Lazy Load Below-the-Fold Images**

```tsx
<Image
  src="/truck.jpg"
  alt="truck"
  loading="lazy" // Don't load until visible
  width={800}
  height={600}
/>
```

---

## Next.js-Specific Optimizations

### 4. **Enable Image Optimization in `next.config.js`**

```js
module.exports = {
  images: {
    formats: ["image/avif", "image/webp"], // Modern formats
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};
```

### 5. **Use Dynamic Imports for Heavy Components**

```tsx
import dynamic from "next/dynamic";

const HeavyChart = dynamic(() => import("./HeavyChart"), {
  loading: () => <div>Loading...</div>,
  ssr: false, // Don't render on server if it's client-heavy
});
```

### 6. **Check Your Build & Dependency Weight**

```bash
# Run this to see what's bloating your bundle
npm run build

# Check individual package sizes
npx next/bundle-analyzer
```

---

## Your Action Plan (Right Now)

1. **Open Chrome DevTools → Performance tab → Record while scrolling** (as the guide says)
2. **If you see "Rendering" (purple), it's CSS/images** → Apply the image fixes above
3. **If you see "Scripting" (yellow), it's JavaScript** → Check for scroll listeners & chart re-renders
4. **Run** `next/image` audit:

   ```bash
   # See which images aren't optimized
   grep -r "<img" app/ components/
   ```

   Replace all with `<Image />` from `next/image`

5. **Check if images have width/height:**
   ```bash
   grep -r "Image src" app/ | grep -v "width="
   ```

---

## Quick Test

Before/after metric to prove improvement:

```tsx
// Add to your layout
export const metadata = {
  themeColor: "#000",
};

// Monitor FPS
useEffect(() => {
  let lastTime = performance.now();
  let frames = 0;

  const tick = () => {
    frames++;
    const now = performance.now();
    if (now - lastTime >= 1000) {
      console.log(`FPS: ${frames}`);
      frames = 0;
      lastTime = now;
    }
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}, []);
```

**The images are likely your main issue.** Start with swapping all `<img>` tags to `<Image />` and adding explicit dimensions. That alone often jumps you from 12 FPS → 55+ FPS.

Run the DevTools test and let me know what the Performance summary says (Scripting vs. Rendering) — I can help you zero in further if needed.
