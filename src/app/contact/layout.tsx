import { buildPageMetadata } from "@/utils/seo";
import { WebPageJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "Contact SHILAX | 24/7 HVAC & AC Support",
  description:
    "Contact SHILAX in Bengaluru for commercial HVAC quotes, chiller AMC, AHU service & 24/7 breakdown repair across South India. Call +91 99865 82123.",
  path: "/contact/",
  keywords: [
    "Contact SHILAX Bangalore",
    "24/7 AC Breakdown Phone Number Bengaluru",
    "HVAC Quote Bangalore",
    "Chiller AMC Inquiry South India",
  ],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebPageJsonLd
        type="ContactPage"
        name="Contact SHILAX — 24/7 HVAC & Electrical Breakdown Support"
        description="Contact SHILAX in Bengaluru for commercial HVAC, Chiller, AHU, Electrical Panel & AMC quotes."
        url="https://shilax.in/contact/"
      />
      {children}
    </>
  );
}
