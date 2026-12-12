import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import PageHero from "@/components/layout/PageHero";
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
      <PageHero
        breadcrumbs={[
          { name: "Home", url: "https://shilax.in/" },
          { name: "Services", url: "https://shilax.in/services/" },
        ]}
        badge="🔧 Our Capabilities"
        title="Commercial Air Conditioning & Electrical Services"
        subtitle="From equipment sales and precision engineering to 24/7 emergency breakdown support and structured AMC contracts — SHILAX delivers end-to-end reliability across Bengaluru and South India."
        image="/images/hero/hero-bg.webp"
        imageAlt="Commercial HVAC chiller plant, AHU, and electrical engineering services by SHILAX"
      />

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

          <div className="services-cta-box">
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

      <style>{`
        .service-detail-card { display: flex; gap: 2rem; background: var(--glass); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; transition: var(--transition); align-items: flex-start; }
        .service-detail-card:hover { border-color: rgba(0,194,203,0.3); box-shadow: var(--shadow-teal); }
        .svc-icon-col { flex-shrink: 0; }
        .svc-content { flex: 1; min-width: 0; }
        .svc-details-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.625rem 1.25rem; }
        .svc-detail-item { font-size: 0.9rem; color: var(--muted); display: flex; gap: 0.5rem; align-items: flex-start; }
        .services-cta-box { margin-top: 4rem; text-align: center; padding: 3rem; background: var(--glass); border-radius: var(--radius-lg); border: 1px solid var(--border); }
        @media (max-width: 768px) {
          .service-detail-card { flex-direction: column; gap: 1.25rem; padding: 1.5rem; }
          .svc-details-grid { grid-template-columns: 1fr; }
          .services-cta-box { padding: 2rem 1.25rem; margin-top: 2.5rem; }
        }
      `}</style>
    </>
  );
}
