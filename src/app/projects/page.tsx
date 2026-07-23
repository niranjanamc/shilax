import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Client Portfolio & Projects | SHILAX",
  description: "Explore SHILAX's project portfolio across Malls, Multiplex Theatres (Cinepolis), Hospitals (Fortis, Sagar), Commercial Offices, and Industrial Plants in Bangalore.",
};

const SHILAX_PROJECTS = [
  { name: "Cinepolis Multiplex — Bangalore", category: "Theatre AC & Electrical" },
  { name: "Fortis Hospital — Bangalore", category: "Healthcare HVAC & Power AMC" },
  { name: "Sagar Hospital — Bangalore", category: "Medical Climate & Electrical AMC" },
  { name: "Metro Brands & Columbia Malls", category: "Turnkey Commercial AC & Electrical" },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-badge">📁 Projects &amp; Clients</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.5rem" }}>Precision Engineering Portfolio</h1>
          <p className="body-lg muted" style={{ maxWidth: 600 }}>
            A proven track record of turnkey AC sales, panel installations, and 24/7 AMC breakdown maintenance for Bangalore&apos;s leading brands.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="coming-soon-card">
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🏆</div>
            <h2 className="heading-xl" style={{ marginBottom: "1rem" }}>Featured Client Credentials</h2>
            <p className="body-lg muted" style={{ maxWidth: 540, margin: "0 auto 2rem" }}>
              SHILAX is proud to serve prestigious venues including Cinepolis, Fortis Hospital, Sagar Hospital, Metro Brands, Centro, Jockey, The Body Shop, and more.
            </p>
            <div className="project-placeholder-grid">
              {SHILAX_PROJECTS.map((p) => (
                <div key={p.name} className="project-placeholder-card">
                  <div className="pp-shimmer" />
                  <div className="pp-label">{p.name}</div>
                  <div className="pp-tag">
                    <span className="tag">{p.category}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contact" className="btn btn-primary btn-lg" style={{ marginTop: "3rem" }}>
              Discuss Your Facility Requirements →
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .coming-soon-card { padding: 2rem 0; }
        .project-placeholder-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; max-width: 700px; margin: 2.5rem auto 0; }
        .project-placeholder-card { background: var(--glass); border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; text-align: left; }
        .pp-shimmer { height: 140px; background: linear-gradient(90deg, var(--navy-3) 25%, var(--glass-hover) 50%, var(--navy-3) 75%); background-size: 200% 100%; animation: shimmer 2s infinite; }
        .pp-label { padding: 1rem 1.25rem 0.25rem; font-weight: 700; font-size: 0.95rem; color: var(--white); }
        .pp-tag { padding: 0.25rem 1.25rem 1rem; }
        .tag { font-size: 0.75rem; color: var(--teal); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
        @media (max-width: 600px) { .project-placeholder-grid { grid-template-columns: 1fr; } }
      `}</style>
    </>
  );
}
