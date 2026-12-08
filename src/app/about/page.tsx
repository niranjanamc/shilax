import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import { CORE_VALUES, SHILAX_INFO } from "@/data/services";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { WebPageJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "About SHILAX | HVAC & Electrical Contractor",
  description:
    "Learn about SHILAX, a GST-registered commercial HVAC & electrical engineering contractor in Bengaluru delivering precision & 24/7 AMC support.",
  path: "/about/",
  keywords: [
    "About SHILAX Bangalore",
    "HVAC Contractor Bengaluru",
    "Electrical Engineering Company Karnataka",
    "SHILAX Precision Engineering",
  ],
});

const TIMELINE = [
  {
    year: "Vision",
    title: "Founded on Quality",
    desc: "Established in Bengaluru to blend modern engineering technology with reliable execution for commercial & industrial clients.",
  },
  {
    year: "Services",
    title: "AC & Electrical Vertical",
    desc: "Expanded core offerings to cover Chiller plants, AHU ducting, turnkey AC installations, LT/HT panel wiring, and 24/7 breakdown maintenance.",
  },
  {
    year: "Clients",
    title: "Serving Industry Leaders",
    desc: "Proudly partnered with premier clients including Cinépolis, Fortis Hospital, Sagar Hospital, Metro Brands, and Centro.",
  },
  {
    year: "Coverage",
    title: "Bengaluru & South India",
    desc: "Committed to green energy-smart solutions, stringent electrical safety, and 24/7 AMC support across Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and Kerala.",
  },
];

export default function AboutPage() {
  return (
    <>
      <WebPageJsonLd
        type="AboutPage"
        name="About SHILAX — Commercial HVAC & Electrical Engineering"
        description="About SHILAX Precision Engineering & HVAC Services in Bengaluru, India."
        url="https://shilax.in/about/"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "About", url: "https://shilax.in/about/" },
            ]}
          />
          <span className="section-badge">🏢 About SHILAX</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.5rem" }}>
            About SHILAX — Powered by <span className="gradient-text">Precision &amp; Trust</span>
          </h1>
          <p className="body-lg muted" style={{ maxWidth: 620 }}>
            SHILAX is a GST-registered provider of Commercial Air Conditioning, Electrical, and Energy Management Services headquartered in Bengaluru, serving clients across South India.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      {/* Overview */}
      <section className="section">
        <div className="container">
          <div className="about-overview">
            <div className="about-text">
              <span className="section-badge">Our Story</span>
              <h2 className="heading-xl" style={{ margin: "1rem 0 1rem" }}>
                Engineering Reliability &amp; Quality
              </h2>
              <div className="divider-teal divider-left" />
              <p className="body-lg muted" style={{ marginTop: "1.25rem" }}>
                Founded with a vision to blend modern technology with reliability,{" "}
                <strong style={{ color: "var(--white)" }}>SHILAX</strong> has become a preferred partner for Malls, Hospitals, Theatres, Commercial Offices, Industrial Plants, Schools, and Residential clients across Bengaluru and South India (Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and Kerala).
              </p>
              <p className="body-lg muted" style={{ marginTop: "1rem" }}>
                Our guiding principle is rooted in{" "}
                <strong style={{ color: "var(--white)" }}>quality, transparency, and complete customer satisfaction</strong>. Whether it is sales and turnkey installation of commercial chiller plants and VRV systems or LT/HT electrical panel wiring and power backup, we execute every contract with uncompromised precision.
              </p>
              <p className="body-lg muted" style={{ marginTop: "1rem" }}>
                We combine technical expertise with prompt service delivery, backing installations with 24/7 emergency breakdown support and structured Annual Maintenance Contracts (AMC).
              </p>
              <div className="about-badges">
                <div className="about-badge"><span>📍</span><span>Bengaluru, Karnataka</span></div>
                <div className="about-badge"><span>📋</span><span>GST: {SHILAX_INFO.gst}</span></div>
                <div className="about-badge"><span>✨</span><span>Powered by Precision</span></div>
              </div>
            </div>
            <div className="about-mission-vision">
              <div className="mv-card">
                <div className="mv-icon" aria-hidden="true">🌍</div>
                <h3 className="heading-md">Vision</h3>
                <p className="muted" style={{ marginTop: "0.75rem", fontSize: "0.95rem", lineHeight: 1.7 }}>
                  Setting the standard in electrical and HVAC solutions through exceptional quality and ethical leadership across commercial and industrial domains.
                </p>
              </div>
              <div className="mv-card">
                <div className="mv-icon" aria-hidden="true">🎯</div>
                <h3 className="heading-md">Mission</h3>
                <p className="muted" style={{ marginTop: "0.75rem", fontSize: "0.95rem", lineHeight: 1.7 }}>
                  Powering spaces with high-standard installations and long-lasting service. Lowering environmental impact with green, energy-smart solutions. Delivering on time, every time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Philosophy */}
      <section className="section bg-section-alt">
        <div className="container">
          <div className="founder-card">
            <div className="founder-quote-icon" aria-hidden="true">&quot;</div>
            <blockquote className="founder-quote">
              At SHILAX, our guiding principle is rooted in quality, transparency, and customer satisfaction. We power spaces with high-standard installations, energy-smart solutions, and dependable 24/7 support.
            </blockquote>
            <div className="founder-info">
              <div className="founder-avatar" aria-hidden="true">SX</div>
              <div>
                <div className="founder-name">SHILAX Engineering Team</div>
                <div className="founder-title muted">Powered by Precision — Bengaluru</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">⭐ Why Choose Shilax</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>Our Core Pillars</h2>
            <div className="divider-teal" />
          </div>
          <div className="grid-4">
            {CORE_VALUES.map((v) => (
              <div key={v.title} className="card-flat" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }} aria-hidden="true">{v.icon}</div>
                <h3 className="heading-md" style={{ marginBottom: "0.75rem" }}>{v.title}</h3>
                <p className="body-sm muted">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">📅 Company Highlights</span>
            <h2 className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>Our Capabilities</h2>
            <div className="divider-teal" />
          </div>
          <div className="timeline">
            {TIMELINE.map((t) => (
              <div key={t.year} className="timeline-item">
                <div className="timeline-year mono">{t.year}</div>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <h3 className="heading-md">{t.title}</h3>
                  <p className="body-sm muted" style={{ marginTop: "0.5rem" }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 className="heading-xl" style={{ marginBottom: "1rem" }}>
            Ready to Experience Precision Engineering?
          </h2>
          <p className="body-lg muted" style={{ marginBottom: "2rem" }}>
            Contact SHILAX for Commercial HVAC, Electrical, and 24/7 AMC Maintenance services.
          </p>
          <Link href="/contact/" className="btn btn-primary btn-lg">
            Get in Touch →
          </Link>
        </div>
      </section>

      <style>{`
        .about-overview { display: grid; grid-template-columns: 3fr 2fr; gap: 4rem; align-items: start; }
        .about-badges { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
        .about-badge { display: flex; gap: 0.5rem; align-items: center; background: var(--glass); border: 1px solid var(--border); border-radius: 100px; padding: 0.5rem 1rem; font-size: 0.85rem; }
        .about-mission-vision { display: flex; flex-direction: column; gap: 1.5rem; }
        .mv-card { background: var(--glass); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.75rem; }
        .mv-icon { font-size: 2rem; margin-bottom: 0.75rem; }
        .founder-card { background: linear-gradient(135deg, rgba(30,111,217,0.08), rgba(0,194,203,0.08)); border: 1px solid rgba(0,194,203,0.2); border-radius: var(--radius-xl); padding: 3.5rem; text-align: center; max-width: 780px; margin: 0 auto; }
        .founder-quote-icon { font-size: 6rem; color: var(--teal); opacity: 0.3; line-height: 0.5; margin-bottom: 1.5rem; font-family: serif; }
        .founder-quote { font-size: 1.2rem; line-height: 1.8; color: var(--white); font-style: italic; margin-bottom: 2rem; }
        .founder-info { display: flex; align-items: center; justify-content: center; gap: 1rem; }
        .founder-avatar { width: 3rem; height: 3rem; border-radius: 50%; background: linear-gradient(135deg, var(--blue), var(--teal)); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1rem; color: white; }
        .founder-name { font-weight: 700; font-family: var(--font-display); }
        .founder-title { font-size: 0.875rem; }
        .timeline { display: flex; flex-direction: column; gap: 0; max-width: 700px; margin: 0 auto; position: relative; padding-left: 2rem; border-left: 2px solid var(--border); }
        .timeline-item { display: grid; grid-template-columns: 80px 1fr; gap: 1.5rem; padding: 1.5rem 0; position: relative; }
        .timeline-dot { position: absolute; left: -2.6rem; top: 1.875rem; width: 12px; height: 12px; border-radius: 50%; background: var(--teal); border: 3px solid var(--navy-2); }
        .timeline-year { font-family: var(--font-mono); font-size: 0.875rem; color: var(--teal); font-weight: 600; padding-top: 0.25rem; }
        @media (max-width: 900px) {
          .about-overview { grid-template-columns: 1fr; gap: 2.5rem; }
          .founder-card { padding: 2rem; }
          .founder-quote { font-size: 1rem; }
        }
      `}</style>
    </>
  );
}
