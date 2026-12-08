import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { WebPageJsonLd } from "@/components/seo/JsonLd";
import { SHILAX_INFO } from "@/data/services";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for SHILAX (shilax.in) explaining how inquiry form, WhatsApp, and Aria AI advisor chat data is collected, used, and protected.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <WebPageJsonLd
        type="WebPage"
        name="Privacy Policy — SHILAX"
        description="Privacy Policy for SHILAX commercial HVAC and electrical services website."
        url="https://shilax.in/privacy-policy/"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "Privacy Policy", url: "https://shilax.in/privacy-policy/" },
            ]}
          />
          <span className="section-badge">🔒 Legal &amp; Trust</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1rem" }}>
            Privacy Policy
          </h1>
          <p className="body-lg muted" style={{ maxWidth: 640 }}>
            Effective Date: December 9, 2026 — How SHILAX Precision Engineering &amp; HVAC Services handles inquiry and website interaction data.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 840, display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>1. Information We Collect</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              When you submit a service inquiry through our <Link href="/contact/" style={{ color: "var(--teal)" }}>Contact Form</Link> or share your contact details inside the Aria AI Advisor chat widget, we collect only the information you voluntarily provide: your name, company/facility name, email address, phone number, industry sector, and project or maintenance requirement.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>2. How We Use Your Information</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              We use submitted details strictly to respond to HVAC, chiller, AHU, electrical panel, or AMC quote requests, schedule site inspections, and coordinate 24/7 emergency breakdown support. We never sell, rent, or trade your business or personal contact details to third-party marketers.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>3. Third-Party Processing &amp; Messaging</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              Contact inquiries submitted on the website are routed via EmailJS to SHILAX&apos;s official support mailbox ({SHILAX_INFO.email}). If you choose to interact with the Aria AI Advisor, your chat messages are processed via Google Gemini API solely to answer technical HVAC/electrical questions. Selecting a WhatsApp link opens an external WhatsApp conversation with +91 99865 82123 subject to WhatsApp&apos;s privacy terms.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>4. Local Browser Storage &amp; Analytics</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              We store your light/dark theme preference (`shilax_theme`) and daily chat rate-limit counters in browser `localStorage` purely for user experience. If Google Analytics is enabled, anonymized traffic metrics help us measure site performance.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>5. Data Access &amp; Contact</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              To request correction or deletion of inquiry records, contact SHILAX (GSTIN: {SHILAX_INFO.gst}) at{" "}
              <a href={`mailto:${SHILAX_INFO.email}`} style={{ color: "var(--teal)" }}>{SHILAX_INFO.email}</a>{" "}
              or call <a href="tel:+919986582123" style={{ color: "var(--teal)" }}>{SHILAX_INFO.phone}</a>. Registered office: {SHILAX_INFO.address}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
