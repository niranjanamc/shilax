import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "Commercial HVAC, Chillers & Electrical Services",
  description:
    "Turnkey commercial HVAC solutions in Bangalore & South India: chillers, AHU ducting, VRV/VRF, LT/HT panels, 24/7 breakdown repair & AMC plans.",
  path: "/services/",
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
});

const SPOKE_MAP: Record<string, { href: string; cta: string }> = {
  "ac-solutions": { href: "/services/chiller-ahu-hvac/", cta: "Chillers, AHU & AC Details →" },
  "electrical-services": { href: "/services/electrical-lt-ht-panels/", cta: "LT/HT Electrical Details →" },
  "repairs-maintenance": { href: "/services/hvac-amc-breakdown/", cta: "AMC & 24/7 Breakdown Details →" },
  "commercial-hvac": { href: "/services/chiller-ahu-hvac/", cta: "Commercial Climate Control →" },
};

export default function ServicesPage() {
  return (
    <>
      <ServiceJsonLd
        name="Commercial HVAC & Electrical Engineering Services"
        description="Turnkey commercial HVAC, Chillers, AHU, VRV/VRF, LT/HT electrical panels, 24/7 breakdown support & AMC contracts in Bengaluru & South India."
        url="https://shilax.in/services/"
        serviceType="Commercial HVAC & Electrical Contracting"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "Services", url: "https://shilax.in/services/" },
            ]}
          />
          <span className="section-badge">🔧 Our Capabilities</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.5rem" }}>
            Commercial Air Conditioning &amp; Electrical Services
          </h1>
          <p className="body-lg muted" style={{ maxWidth: 620 }}>
            From equipment sales and precision engineering to 24/7 emergency breakdown support and structured AMC contracts — SHILAX delivers end-to-end reliability across Bengaluru and South India.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {SERVICES.map((svc, i) => {
              const spoke = SPOKE_MAP[svc.id];
              return (
                <article key={svc.id} id={svc.id} className="service-detail-card" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="svc-icon-col">
                    <div className="icon-box icon-box-lg" aria-hidden="true">{svc.icon}</div>
                  </div>
                  <div className="svc-content">
                    <h2 className="heading-lg" style={{ marginBottom: "0.75rem" }}>{svc.title}</h2>
                    <p className="body-lg muted" style={{ marginBottom: "1.25rem" }}>{svc.description}</p>
                    <div className="svc-details-grid">
                      {svc.details.map((d) => (
                        <div key={d} className="svc-detail-item">
                          <span style={{ color: "var(--teal)" }} aria-hidden="true">✓</span> {d}
                        </div>
                      ))}
                    </div>
                    {spoke && (
                      <div style={{ marginTop: "1.5rem" }}>
                        <Link href={spoke.href} className="btn btn-outline btn-sm">
                          {spoke.cta}
                        </Link>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div
            style={{
              marginTop: "4rem",
              textAlign: "center",
              padding: "3rem",
              background: "var(--surface)",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--border)",
            }}
          >
            <h2 className="heading-xl" style={{ marginBottom: "1rem" }}>
              Need a Custom HVAC or Electrical Quote?
            </h2>
            <p className="body-lg muted" style={{ maxWidth: 600, margin: "0 auto 2rem" }}>
              Speak directly with our engineering team for site surveys, heat load calculations, and tailored AMC proposals.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact/" className="btn btn-primary btn-lg">
                Request Project Proposal →
              </Link>
              <a href="tel:+919986582123" className="btn btn-outline btn-lg">
                📞 Call +91 99865 82123
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
