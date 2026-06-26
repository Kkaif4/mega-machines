import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import { UnitProvider } from "@/app/context/UnitContext";
import PerformanceMonitor from "@/app/components/PerformanceMonitor";
import UnitToggle from "@/app/components/UnitToggle";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Monster Machines: The Apex of Heavy Engineering & Colossal Titans",
  description:
    "Discover the worlds largest functional land, sea, and space inventions. Explore interactive 3D scale comparisons, live metrics, and real-world analogies of engineering giants like the Bagger 293 and Belaz 75710.",
  keywords: [
    "largest machines on earth",
    "mega engineering titans",
    "world's biggest haul truck",
    "bagger 293 specs",
    "giant industrial vehicles",
    "heavy engineering inventions",
    "colossal mechanical systems",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Monster Machines: The Apex of Heavy Engineering & Colossal Titans",
    description:
      "Discover the world’s largest functional land, sea, and space inventions. Explore interactive 3D scale comparisons, live metrics, and real-world analogies of engineering giants like the Bagger 293 and Belaz 75710.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} h-full dark antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100 selection:bg-brand-orange selection:text-black">
        <UnitProvider>
          <PerformanceMonitor />
          <UnitToggle />
          {children}
        </UnitProvider>
      </body>
    </html>
  );
}
