import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Commercial HVAC, Chillers, AHU & Central AC Services",
  description: "Turnkey Commercial HVAC solutions in Bangalore & South India. Water/Air-Cooled Chillers, Air Handling Units (AHU), VRV/VRF systems, 24/7 Breakdown Support, AMC Maintenance Contracts & Electrical Panel Wiring.",
  keywords: [
    "Commercial HVAC Services Bangalore",
    "Chiller Plant Installation South India",
    "Air Handling Unit AHU Maintenance",
    "Centralized Air Conditioning Installation",
    "VRV VRF AC Contractor Bangalore",
    "HVAC AMC Contracts Bangalore",
    "24/7 AC Breakdown Service Bengaluru",
    "Cleanroom HVAC System Healthcare",
  ],
  alternates: {
    canonical: "https://shilax.in/services/",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">🔧 Our Capabilities</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.5rem" }}>Air Conditioning &amp; Electrical Services</h1>
          <p className="body-lg muted" style={{ maxWidth: 600 }}>
            From equipment sales and precision engineering to 24/7 emergency breakdown support and structured AMC contracts — SHILAX delivers end-to-end reliability.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {SERVICES.map((svc, i) => (
              <div key={svc.id} className="service-detail-card" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="svc-icon-col">
                  <div className="icon-box icon-box-lg">{svc.icon}</div>
                </div>
                <div className="svc-content">
                  <h2 className="heading-lg" style={{ marginBottom: "0.75rem" }}>{svc.title}</h2>
                  <p className="body-lg muted" style={{ marginBottom: "1.25rem" }}>{svc.description}</p>
                  <div className="svc-details-grid">
                    {svc.details.map((d) => (
                      <div key={d} className="svc-detail-item">
                        <span style={{ color: "var(--teal)" }}>✓</span> {d}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "4rem", textAlign: "center", padding: "3rem", background: "var(--surface)", borderRadius: "var(--radius-lg)", border: "1px solid var(--border)" }}>
            <h3 className="heading-xl" style={{ marginBottom: "1rem" }}>Need a Custom HVAC or Electrical Quote?</h3>
            <p className="body-lg muted" style={{ maxWidth: 600, margin: "0 auto 2rem" }}>
              Speak directly with our engineering team for site surveys, heat load calculations, and tailored AMC proposals.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary btn-lg">Request Project Proposal →</Link>
              <a href="tel:+919986582123" className="btn btn-secondary btn-lg">📞 Call +91 99865 82123</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
