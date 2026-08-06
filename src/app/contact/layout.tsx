import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact SHILAX | 24/7 HVAC & Electrical Breakdown Support Bangalore",
  description: "Contact SHILAX for commercial HVAC sales, Chiller plant maintenance, AHU installation, 24/7 AC breakdown service, and electrical panel inquiries in Bangalore & South India. Phone: +91 99865 82123.",
  alternates: {
    canonical: "https://shilax.in/contact/",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
