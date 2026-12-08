import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { WebPageJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "Commercial HVAC & Electrical Projects",
  description:
    "Explore SHILAX commercial HVAC & electrical projects for Cinépolis, Fortis Hospital, Sagar Hospital & leading retail malls across Bengaluru.",
  path: "/projects/",
  keywords: [
    "SHILAX HVAC Projects Bangalore",
    "Cinepolis AC Maintenance Contractor",
    "Fortis Hospital HVAC AMC",
    "Sagar Hospital Climate Control",
    "Retail Mall HVAC Electrical Bangalore",
  ],
});

const SHILAX_PROJECTS = [
  {
    name: "Cinépolis Multiplex — Bengaluru",
    sector: "Entertainment & Multiplexes",
    category: "Theatre AC & Electrical AMC",
    scope:
      "High-capacity auditorium climate control, acoustic airflow balancing, AHU maintenance, LT panel servicing, and 24/7 rapid breakdown response during peak show hours.",
    serviceLink: "/services/chiller-ahu-hvac/",
    serviceLabel: "Chillers & AHU Systems",
  },
  {
    name: "Fortis Hospital — Bengaluru",
    sector: "Healthcare & Super-Specialty",
    category: "Critical HVAC & Power AMC",
    scope:
      "Preventive & comprehensive HVAC maintenance supporting cleanroom zones, ICU air handling filtration, chiller efficiency optimization, and uninterrupted emergency backup electrical checks.",
    serviceLink: "/services/hvac-amc-breakdown/",
    serviceLabel: "24/7 Hospital AMC",
  },
  {
    name: "Sagar Hospital — Bengaluru",
    sector: "Healthcare & Medical Infrastructure",
    category: "Medical Climate & Electrical Support",
    scope:
      "Structured Annual Maintenance Contract (AMC) for centralized air conditioning, AHU coil & filter sanitation, distribution panels, and round-the-clock fault escalation.",
    serviceLink: "/services/hvac-amc-breakdown/",
    serviceLabel: "Preventive AMC Coverage",
  },
  {
    name: "Metro Brands, Centro, Jockey, Columbia & The Body Shop",
    sector: "Malls & Flagship Retail Stores",
    category: "Turnkey Retail HVAC & Electrical",
    scope:
      "Turnkey VRV/VRF and ducted split AC installations, aesthetic concealed electrical wiring, distribution boards, lighting circuits, and multi-store AMC coverage across high-traffic malls.",
    serviceLink: "/services/electrical-lt-ht-panels/",
    serviceLabel: "Turnkey Electrical & AC",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <WebPageJsonLd
        type="CollectionPage"
        name="Commercial HVAC & Electrical Projects Portfolio"
        description="SHILAX client portfolio across hospitals, multiplexes, malls, and industrial plants in Bengaluru and South India."
        url="https://shilax.in/projects/"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "Projects", url: "https://shilax.in/projects/" },
            ]}
          />
          <span className="section-badge">📁 Projects &amp; Clients</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.5rem" }}>
            Commercial HVAC &amp; Electrical Project Portfolio
          </h1>
          <p className="body-lg muted" style={{ maxWidth: 640 }}>
            A proven execution record across turnkey AC installations, LT/HT panel engineering, and 24/7 AMC breakdown maintenance for Bengaluru&apos;s leading healthcare, cinema, and retail brands.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">🏆 Featured Client Credentials</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.75rem" }}>
              Engineered for High-Uptime Environments
            </h2>
            <p className="body-lg muted" style={{ maxWidth: 640, margin: "0 auto" }}>
              Every deployment is backed by GST-compliant transparent billing, certified technicians, and 24/7 SLA-driven breakdown coverage.
            </p>
          </div>

          <div className="projects-grid">
            {SHILAX_PROJECTS.map((p) => (
              <article key={p.name} className="card project-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                  <span className="tag">{p.category}</span>
                  <span className="body-sm muted">{p.sector}</span>
                </div>
                <h3 className="heading-md" style={{ marginBottom: "0.75rem" }}>{p.name}</h3>
                <p className="body-sm muted" style={{ lineHeight: 1.7, marginBottom: "1.5rem" }}>
                  {p.scope}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
                  <Link href={p.serviceLink} style={{ color: "var(--teal)", fontSize: "0.875rem", fontWeight: 600 }}>
                    {p.serviceLabel} →
                  </Link>
                  <Link href="/contact/" className="btn btn-outline btn-sm">
                    Request Reference
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <Link href="/contact/" className="btn btn-primary btn-lg">
              Discuss Your Facility Requirements →
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .project-card { display: flex; flex-direction: column; justify-content: space-between; text-align: left; }
        @media (max-width: 768px) { .projects-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
