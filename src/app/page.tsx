import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import Image from "next/image";
import { getImagePath } from "../utils/imagePath";
import {
  STATS,
  PROCESS_STEPS,
  MAJOR_CLIENTS,
  SHILAX_INFO,
  SERVICES,
  CORE_VALUES,
} from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import HeroChatButton from "@/components/home/HeroChatButton";
import RevealObserver from "@/components/home/RevealObserver";
import FaqSection from "@/components/seo/FaqSection";

export const metadata = buildPageMetadata({
  title: "SHILAX | Commercial HVAC, Chillers & Electrical Bangalore",
  absoluteTitle: true,
  description:
    "Commercial HVAC, Chiller plants, AHU, VRV/VRF, LT/HT electrical panels, 24/7 breakdown support & AMC contracts across Bangalore & South India.",
  path: "/",
});

const SERVICE_LINKS: Record<string, string> = {
  "ac-solutions": "/services/chiller-ahu-hvac/",
  "electrical-services": "/services/electrical-lt-ht-panels/",
  "repairs-maintenance": "/services/hvac-amc-breakdown/",
  "commercial-hvac": "/services/chiller-ahu-hvac/",
};

export default function HomePage() {
  return (
    <>
      <RevealObserver />

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <Image
            src={getImagePath("/images/hero/hero-bg.webp")}
            alt="SHILAX commercial HVAC chiller plant and industrial air conditioning facility in Bengaluru"
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
            priority
            fetchPriority="high"
          />
          <div className="hero-overlay" />
        </div>
        <div className="hero-particles" aria-hidden="true">
          {[...Array(12)].map((_, i) => (
            <span
              key={i}
              className="particle"
              style={{
                left: `${(i * 8.3) % 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${6 + (i % 4)}s`,
              }}
            />
          ))}
        </div>
        <div className="container hero-content">
          <div className="hero-badge reveal">
            <span className="section-badge">✨ Powered by Precision — Bengaluru &amp; South India</span>
          </div>
          <h1 className="display-xl hero-headline reveal reveal-delay-1">
            Commercial Air Conditioning &amp;{" "}
            <span className="gradient-text">Electrical Solutions</span>
          </h1>
          <p className="body-lg hero-sub reveal reveal-delay-2">
            Trusted contractor for Chiller Plants, AHU, VRV/VRF, Turnkey AC Installations, LT/HT Electrical Panels, Power Backup, and 24/7 Breakdown Repairs &amp; AMC Contracts across Bengaluru and South India.
          </p>
          <div className="hero-cta reveal reveal-delay-3">
            <Link href="/contact/" className="btn btn-primary btn-lg">
              Request a Free Quote ↗
            </Link>
            <HeroChatButton />
          </div>
          <div className="hero-trust reveal reveal-delay-4">
            <span className="trust-badge">✅ GST: {SHILAX_INFO.gst}</span>
            <span className="trust-badge">⚡ 24/7 Emergency AMC Support</span>
            <span className="trust-badge">🔧 Karnataka, TN, TS, AP &amp; KL</span>
          </div>
        </div>
        <div className="hero-scroll-hint" aria-hidden="true">
          <span className="scroll-line" />
          <span className="scroll-text">Scroll</span>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="stats-strip" aria-label="Key Service Highlights">
        <div className="container stats-grid">
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-value gradient-text">{s.value}</div>
              <div className="stat-label muted">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MAJOR CLIENTS HIGHLIGHT */}
      <section className="section bg-dark" id="clients">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">🏆 Trusted Credentials</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>
              Proud to Serve Industry Leaders
            </h2>
            <div className="divider-teal" />
            <p className="body-lg muted" style={{ maxWidth: 660, margin: "0 auto" }}>
              SHILAX is the preferred HVAC and electrical engineering partner for premier Multiplexes, Hospitals, Malls, and Commercial Facilities across Bengaluru, Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and Kerala.
            </p>
          </div>
          <div className="clients-showcase-grid reveal reveal-delay-2">
            {MAJOR_CLIENTS.map((group) => (
              <div key={group.category} className="client-group-card card">
                <div className="client-group-header">
                  <span className="client-group-icon" aria-hidden="true">{group.icon}</span>
                  <h3 className="heading-md">{group.category}</h3>
                </div>
                <p className="body-sm muted" style={{ lineHeight: 1.6 }}>
                  {group.caption}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: "2rem" }}>
            <Link href="/projects/" className="btn btn-outline">
              Explore Client Case Credentials →
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section bg-section-alt" id="services">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">🔧 What We Do</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>
              Core HVAC &amp; Electrical AMC Services
            </h2>
            <div className="divider-teal" />
            <p className="body-lg muted" style={{ maxWidth: 580, margin: "0 auto" }}>
              From heat load calculation and turnkey installation to 24/7 emergency breakdown maintenance and structured AMC contracts.
            </p>
          </div>
          <div className="grid-auto">
            {SERVICES.map((svc, i) => (
              <article key={svc.id} className={`card reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="icon-box icon-box-lg" style={{ marginBottom: "1.25rem" }} aria-hidden="true">
                  {svc.icon}
                </div>
                <h3 className="heading-md" style={{ marginBottom: "0.75rem" }}>
                  <Link href={SERVICE_LINKS[svc.id] || "/services/"}>{svc.title}</Link>
                </h3>
                <p className="body-sm muted">{svc.description}</p>
                <ul
                  style={{
                    marginTop: "1rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.375rem",
                    listStyle: "none",
                  }}
                >
                  {svc.details.map((d) => (
                    <li
                      key={d}
                      style={{ fontSize: "0.8rem", color: "var(--muted)", display: "flex", gap: "0.5rem" }}
                    >
                      <span style={{ color: "var(--teal)" }} aria-hidden="true">→</span> {d}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: "2.5rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/services/" className="btn btn-outline">
              View All HVAC &amp; Electrical Services →
            </Link>
            <Link href="/services/hvac-amc-breakdown/" className="btn btn-primary">
              Explore 24/7 AMC Plans →
            </Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section" id="industries">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">🏭 Sectors We Serve</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>
              Tailored Engineering by Sector
            </h2>
            <div className="divider-teal" />
          </div>
          <div className="industries-grid">
            {INDUSTRIES.map((ind, i) => (
              <article key={ind.id} className={`industry-card reveal reveal-delay-${i + 1}`}>
                <div className="industry-image-wrap">
                  <Image
                    src={getImagePath(ind.image)}
                    alt={ind.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    loading="lazy"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="industry-overlay" />
                  <div className="industry-icon" aria-hidden="true">{ind.icon}</div>
                </div>
                <div className="industry-content">
                  <h3 className="heading-md">{ind.title}</h3>
                  <p className="body-sm muted">{ind.subtitle}</p>
                  <p className="industry-desc">{ind.description}</p>
                  <div className="industry-highlight">💡 {ind.highlight}</div>
                  <Link href={`/industries/#${ind.id}`} className="btn btn-outline btn-sm" style={{ marginTop: "1rem" }}>
                    {ind.title} Solutions →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SHILAX */}
      <section className="section bg-section-alt" id="why">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">⭐ Why Choose Shilax</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>
              The Shilax Advantage
            </h2>
            <div className="divider-teal" />
          </div>
          <div className="grid-4">
            {CORE_VALUES.map((v, i) => (
              <div key={v.title} className={`card-flat reveal reveal-delay-${i + 1}`} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }} aria-hidden="true">{v.icon}</div>
                <h3 className="heading-md" style={{ marginBottom: "0.75rem" }}>{v.title}</h3>
                <p className="body-sm muted">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" id="process">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-badge">📋 Our Delivery Workflow</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>
              How We Execute Projects
            </h2>
            <div className="divider-teal" />
          </div>
          <div className="process-steps">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.step} className={`process-step reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="step-number mono">{step.step}</div>
                <div className="step-connector" />
                <div className="step-content">
                  <h3 className="heading-md">{step.title}</h3>
                  <p className="body-sm muted">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIBLE FAQ SECTION + MATCHING FAQPAGE JSON-LD */}
      <FaqSection />

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div className="cta-text reveal">
            <h2 className="heading-xl">Need Prompt AC or Electrical Assistance?</h2>
            <p className="body-lg muted">
              Get in touch with SHILAX for transparent billing, 24/7 breakdown response, and expert installation across Bengaluru and South India.
            </p>
          </div>
          <div className="cta-actions reveal reveal-delay-2">
            <Link href="/contact/" className="btn btn-primary btn-lg">
              Request a Quote
            </Link>
            <a href={`tel:${SHILAX_INFO.phone.replace(/\s+/g, "")}`} className="btn btn-outline btn-lg">
              📞 Call +91 99865 82123
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .hero { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; padding-top: 5rem; }
        .hero-bg { position: absolute; inset: 0; }
        .hero-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(10,15,30,0.85) 0%, rgba(10,15,30,0.62) 50%, rgba(10,15,30,0.80) 100%); }
        .hero-particles { position: absolute; inset: 0; pointer-events: none; }
        .particle { position: absolute; bottom: -20px; width: 2px; height: 2px; background: var(--teal); border-radius: 50%; animation: particle-drift linear infinite; opacity: 0; }
        .hero-content { position: relative; z-index: 2; max-width: 760px; padding: 3rem 0 4.5rem; }
        .hero-badge { margin-bottom: 1.5rem; }
        .hero-headline { margin: 0.5rem 0 1.5rem; }
        .hero-sub { color: rgba(238,242,247,0.85); max-width: 620px; margin-bottom: 2.5rem; }
        .hero-cta { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
        .hero-trust { display: flex; gap: 1rem; flex-wrap: wrap; }
        .trust-badge { display: inline-flex; align-items: center; gap: 0.375rem; font-size: 0.85rem; color: rgba(238,242,247,0.85); background: rgba(10,15,30,0.55); border: 1px solid rgba(255,255,255,0.16); border-radius: 100px; padding: 0.35rem 0.875rem; }
        .hero-scroll-hint { position: absolute; bottom: 1rem; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 0.35rem; z-index: 2; }
        .scroll-line { width: 1px; height: 48px; background: linear-gradient(to bottom, var(--teal), transparent); animation: float 2s ease-in-out infinite; }
        .scroll-text { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.15em; color: var(--muted); }

        .stats-strip { background: var(--navy-3); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 2.5rem 0; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
        .stat-item { text-align: center; padding: 1rem; }
        .stat-value { font-family: var(--font-display); font-size: 2.2rem; font-weight: 900; }
        .stat-label { font-size: 0.875rem; margin-top: 0.25rem; text-transform: uppercase; letter-spacing: 0.08em; }

        .clients-showcase-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .client-group-card { padding: 1.75rem; }
        .client-group-header { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.25rem; border-bottom: 1px solid var(--border); padding-bottom: 0.75rem; }
        .client-group-icon { font-size: 1.75rem; }

        .industries-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .industry-card { border-radius: var(--radius-lg); overflow: hidden; background: var(--glass); border: 1px solid var(--border); transition: var(--transition); }
        .industry-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-teal); border-color: rgba(0,194,203,0.3); }
        .industry-image-wrap { position: relative; height: 220px; }
        .industry-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,15,30,0.9) 0%, transparent 60%); }
        .industry-icon { position: absolute; bottom: 1rem; left: 1.25rem; font-size: 2rem; }
        .industry-content { padding: 1.5rem; }
        .industry-desc { font-size: 0.875rem; color: var(--muted); margin: 0.75rem 0; line-height: 1.6; }
        .industry-highlight { font-size: 0.8rem; color: var(--amber); background: rgba(245,166,35,0.1); border: 1px solid rgba(245,166,35,0.2); border-radius: var(--radius-sm); padding: 0.5rem 0.75rem; }

        .process-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
        .process-step { background: var(--glass); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; position: relative; }
        .step-number { font-size: 2.5rem; font-weight: 700; color: var(--teal); opacity: 0.6; margin-bottom: 1rem; }
        .step-content h3 { margin-bottom: 0.5rem; }

        .cta-banner { background: linear-gradient(135deg, var(--navy-2) 0%, rgba(30,111,217,0.15) 50%, var(--navy-2) 100%); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 5rem 0; }
        .cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 3rem; flex-wrap: wrap; }
        .cta-text { flex: 1; min-width: 280px; }
        .cta-text h2 { margin-bottom: 0.75rem; }
        .cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; flex-shrink: 0; }

        .text-center { text-align: center; }

        @media (max-width: 900px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .clients-showcase-grid { grid-template-columns: 1fr; }
          .industries-grid { grid-template-columns: 1fr; }
          .process-steps { grid-template-columns: repeat(2, 1fr); }
          .cta-inner { flex-direction: column; text-align: center; }
        }
        @media (max-width: 600px) {
          .process-steps { grid-template-columns: 1fr; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .hero-cta { flex-direction: column; }
        }
      `}</style>
    </>
  );
}
