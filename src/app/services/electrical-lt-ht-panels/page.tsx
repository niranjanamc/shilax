import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "LT/HT Electrical Panels & Power Backup",
  description:
    "Commercial LT/HT electrical panel wiring, cable trays, distribution boards, generator power backup & safety audits in Bangalore & South India.",
  path: "/services/electrical-lt-ht-panels/",
  keywords: [
    "LT HT Electrical Panel Installation Bangalore",
    "Commercial Electrical Contractor Bengaluru",
    "Power Backup Generator Integration",
    "Electrical Safety Audit Karnataka",
    "Cable Tray Distribution Board Wiring",
  ],
});

export default function ElectricalPanelsPage() {
  return (
    <>
      <ServiceJsonLd
        name="LT/HT Electrical Panel Wiring & Power Backup Systems"
        description="Commercial LT/HT electrical panel installation, cable tray routing, distribution boards, backup generators, and electrical audits in Bengaluru."
        url="https://shilax.in/services/electrical-lt-ht-panels/"
        serviceType="Commercial Electrical Engineering & Panel Installation"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "Services", url: "https://shilax.in/services/" },
              { name: "LT/HT Electrical Panels", url: "https://shilax.in/services/electrical-lt-ht-panels/" },
            ]}
          />
          <span className="section-badge">⚡ Electrical &amp; Power Systems</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.25rem" }}>
            LT/HT Electrical Panel Wiring &amp; Power Backup Systems
          </h1>
          <p className="body-lg muted" style={{ maxWidth: 660 }}>
            Single-vendor HVAC and electrical execution engineered for commercial safety, balanced load distribution, and uninterrupted power across Bengaluru and South India.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ gap: "1.5rem" }}>
            <article className="card">
              <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>LT &amp; HT Panel Installations</h2>
              <p className="body-sm muted" style={{ lineHeight: 1.7 }}>
                Design, fabrication coordination, installation, and busbar/breaker termination for PCC, MCC, APFC, and HVAC chiller starter panels compliant with electrical safety codes.
              </p>
            </article>
            <article className="card">
              <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>Cabling, Cable Trays &amp; DBs</h2>
              <p className="body-sm muted" style={{ lineHeight: 1.7 }}>
                Armoured LT/HT power cabling, perforated/ladder cable tray routing, earthing grids, and clean distribution board layouts for malls, hospitals, offices, and industrial floors.
              </p>
            </article>
            <article className="card">
              <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>Power Backup &amp; Safety Audits</h2>
              <p className="body-sm muted" style={{ lineHeight: 1.7 }}>
                Seamless AMF/DG generator synchronization, UPS power integration for critical medical and IT loads, plus periodic preventive electrical load and thermography safety audits.
              </p>
            </article>
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact/" className="btn btn-primary btn-lg">
              Request Electrical Assessment →
            </Link>
            <Link href="/services/" className="btn btn-outline btn-lg">
              All SHILAX Services →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
