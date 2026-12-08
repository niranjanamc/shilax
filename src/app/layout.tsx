import type { Metadata } from "next";
import Script from "next/script";
import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidgetLoader from "@/components/chatbot/ChatWidgetLoader";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { LocalBusinessJsonLd, WebSiteJsonLd } from "@/components/seo/JsonLd";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-outfit",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const gaMeasurementId = rawGaId && /^G-[A-Z0-9]+$/.test(rawGaId) ? rawGaId : undefined;
const rawGsc = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();
const gscVerification = rawGsc && /^[A-Za-z0-9_-]+$/.test(rawGsc) ? rawGsc : undefined;

export const metadata: Metadata = {
  metadataBase: new URL("https://shilax.in"),
  title: {
    default: "SHILAX | Commercial HVAC, Chillers & Electrical Bangalore",
    template: "%s | SHILAX",
  },
  description:
    "Commercial HVAC, Chiller plants, AHU, VRV/VRF, LT/HT electrical panels, 24/7 breakdown support & AMC contracts across Bangalore & South India.",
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
  verification: gscVerification ? { google: gscVerification } : undefined,
  openGraph: {
    title: "SHILAX | Commercial HVAC, Chillers & Electrical Bangalore",
    description:
      "Turnkey commercial HVAC, Chiller plants, AHU ducting, LT/HT electrical panels, 24/7 breakdown support & AMC contracts across South India.",
    url: "https://shilax.in/",
    siteName: "SHILAX",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-shilax.jpg",
        width: 1200,
        height: 630,
        alt: "SHILAX Commercial HVAC, Chillers & Electrical Solutions — Bangalore & South India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHILAX | Commercial HVAC, Chillers & Electrical Bangalore",
    description:
      "Commercial HVAC, Chiller plants, AHU, VRV/VRF, LT/HT electrical panels, 24/7 breakdown support & AMC contracts across South India.",
    images: ["/images/og-shilax.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru",
    "geo.position": "13.0189;77.7121",
    ICBM: "13.0189, 77.7121",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("shilax_theme");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`,
          }}
        />
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
      </head>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatWidgetLoader />
        </ThemeProvider>
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(gaMeasurementId)});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
