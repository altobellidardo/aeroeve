import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { LocaleProvider } from "./_components/i18n";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const viewport: Viewport = {
  themeColor: "#0B0E14",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "AeroEve",
  title: {
    default: "AeroEve — AI Travel Planner & Flight Price Radar",
    template: "%s | AeroEve",
  },
  description:
    "Catch real flight price drops, plan walkable itineraries, keep your trip on budget, and get email alerts when fares fall.",
  keywords: [
    "AI travel planner",
    "flight price radar",
    "flight deal alerts",
    "trip planner",
    "cheap flights",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AeroEve",
    title: "AeroEve — AI Travel Planner & Flight Price Radar",
    description:
      "Catch real flight drops, plan walkable itineraries, keep your trip on budget, and export calendar passes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AeroEve — AI Travel Planner & Flight Price Radar",
    description:
      "Catch real flight drops, plan walkable itineraries, and get email alerts when fares fall.",
  },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html className={cn("dark", display.variable, sans.variable, mono.variable)} lang="en">
      <body>
        <LocaleProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
