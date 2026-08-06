import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chatbot/ChatWidget";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { LocalBusinessJsonLd, HvacFaqJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://shilax.in"),
  title: {
    default: "SHILAX | Commercial HVAC, Chillers, AHU & Centralized AC Services — Bangalore & South India",
    template: "%s | SHILAX — Commercial HVAC & Electrical Experts",
  },
  description: "SHILAX — Premier Commercial HVAC & Electrical Contractor in Bangalore & South India. Specializing in Chiller Plants, AHU, VRV/VRF, Centralized Air Conditioning, Turnkey Installations, 24/7 Breakdown Support & AMC Contracts.",
  keywords: [
    "Commercial HVAC Contractor Bangalore",
    "Chiller Maintenance Bangalore",
    "Air Handling Unit AHU Services",
    "Centralized Air Conditioning South India",
    "AC AMC Contracts Bangalore",
    "24/7 AC Breakdown Repair Bangalore",
    "VRV VRF AC System Installation",
    "Industrial Chiller Plant Service",
    "Hospital Cleanroom HVAC Bangalore",
    "LT HT Electrical Panel Wiring Bangalore",
    "Shilax Bangalore",
    "shilax.in",
  ],
  authors: [{ name: "SHILAX", url: "https://shilax.in" }],
  creator: "SHILAX",
  publisher: "SHILAX",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "SHILAX | Commercial HVAC, Chillers, AHU & Centralized AC — Bangalore & South India",
    description: "Turnkey HVAC engineering, Chiller plants, AHU ducting, 24/7 emergency breakdown support & structured AMC contracts for Malls, Hospitals, Theatres & IT Parks across South India.",
    url: "https://shilax.in",
    siteName: "SHILAX",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/social_cover_banner.png",
        width: 1200,
        height: 630,
        alt: "SHILAX Commercial HVAC & Electrical Solutions — Bangalore & South India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHILAX | Commercial HVAC & Centralized AC Experts — Bangalore",
    description: "Chiller Plants, AHU, VRV/VRF, 24/7 AC Breakdown Repair & AMC Contracts across South India.",
    images: ["/images/social_cover_banner.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "13.0189;77.7121",
    "ICBM": "13.0189, 77.7121",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <LocalBusinessJsonLd />
        <HvacFaqJsonLd />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
