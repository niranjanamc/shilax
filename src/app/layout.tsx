import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ChatWidget from "@/components/chatbot/ChatWidget";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const metadata: Metadata = {
  title: "SHILAX | Air Conditioning, Electrical & Energy Management Services — Bangalore",
  description: "SHILAX — Powered by Precision. Premier provider of Air Conditioning solutions, AMC contracts, LT/HT Electrical Panel Installations, Power Backup, and 24/7 Breakdown Support in Bangalore.",
  keywords: "Shilax, Shilax Bangalore, shilax.in, Air Conditioning Bangalore, AC AMC Bangalore, Electrical Panel Installation, Electrical Services Bangalore, Cinepolis AC contractor, Fortis Hospital HVAC, 24/7 AC breakdown support",
  openGraph: {
    title: "SHILAX | Powered by Precision",
    description: "Air Conditioning, Electrical Services & 24/7 Repairs — Serving Bangalore's top Malls, Hospitals, Theatres & Industries.",
    type: "website",
  },
  icons: {
    icon: process.env.NEXT_PUBLIC_BASE_PATH ? `${process.env.NEXT_PUBLIC_BASE_PATH}/favicon.ico` : "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
