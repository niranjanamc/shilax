import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { WebPageJsonLd } from "@/components/seo/JsonLd";
import { SHILAX_INFO } from "@/data/services";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service governing website usage, technical consultation inquiries, and commercial HVAC & electrical service engagements with SHILAX.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <WebPageJsonLd
        type="WebPage"
        name="Terms of Service — SHILAX"
        description="Terms of Service for SHILAX website and commercial HVAC/electrical consultation inquiries."
        url="https://shilax.in/terms/"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "Terms of Service", url: "https://shilax.in/terms/" },
            ]}
          />
          <span className="section-badge">📜 Legal Terms</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1rem" }}>
            Terms of Service
          </h1>
          <p className="body-lg muted" style={{ maxWidth: 640 }}>
            Effective Date: December 9, 2026 — Terms governing use of shilax.in and engineering consultation requests.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 840, display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>1. Scope of Website Information</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              Content on shilax.in, including service descriptions and automated guidance from the Aria AI Advisor, is provided for general informational purposes. Formal commercial quotes, tonnage sizing, LT/HT electrical designs, and Annual Maintenance Contract (AMC) SLAs are issued only in writing following physical site inspection by SHILAX engineers.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>2. Service Engagements &amp; Commercial Contracts</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              All equipment sales, turnkey HVAC installations, electrical panel projects, and AMC services executed by SHILAX (GSTIN: {SHILAX_INFO.gst}) are governed by mutually signed purchase orders, work orders, and commercial AMC agreements specifying scope, warranty, and payment terms.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>3. Intellectual Property &amp; Client Trademarks</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              All website copy, branding, and custom assets on shilax.in belong to SHILAX. Third-party client names referenced in our <Link href="/projects/" style={{ color: "var(--teal)" }}>Projects</Link> and <Link href="/industries/" style={{ color: "var(--teal)" }}>Industries</Link> pages represent organizations served by SHILAX and remain the property of their respective owners.
            </p>
          </div>

          <div className="card">
            <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>4. Governing Law &amp; Contact</h2>
            <p className="muted body-sm" style={{ lineHeight: 1.8 }}>
              These terms are governed by the laws of India, with jurisdiction in Bengaluru, Karnataka. For legal or contractual inquiries, reach us at{" "}
              <a href={`mailto:${SHILAX_INFO.email}`} style={{ color: "var(--teal)" }}>{SHILAX_INFO.email}</a>{" "}
              or {SHILAX_INFO.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
