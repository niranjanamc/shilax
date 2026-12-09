import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import FaqSection from "@/components/seo/FaqSection";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "HVAC AMC & 24/7 AC Breakdown Repair",
  description:
    "Preventive & comprehensive HVAC AMC contracts with 24/7 emergency AC and chiller breakdown repair in Bangalore. SLA-backed uptime across South India.",
  path: "/services/hvac-amc-breakdown/",
  keywords: [
    "HVAC AMC Contracts Bangalore",
    "24/7 AC Breakdown Repair Bengaluru",
    "Commercial Chiller AMC South India",
    "Preventive AC Maintenance Contract",
    "Hospital HVAC Maintenance Bangalore",
  ],
});

export default function HvacAmcBreakdownPage() {
  return (
    <>
      <ServiceJsonLd
        name="HVAC Annual Maintenance Contracts (AMC) & 24/7 Breakdown Repair"
        description="Preventive and comprehensive HVAC AMC contracts with 24/7 emergency breakdown call-outs for chillers, AHU, VRV, and electrical panels."
        url="https://shilax.in/services/hvac-amc-breakdown/"
        serviceType="HVAC Maintenance & Emergency Breakdown Repair"
      />
      <PageHero
        breadcrumbs={[
          { name: "Home", url: "https://shilax.in/" },
          { name: "Services", url: "https://shilax.in/services/" },
          { name: "HVAC AMC & 24/7 Support", url: "https://shilax.in/services/hvac-amc-breakdown/" },
        ]}
        badge="🛠️ Zero-Downtime Coverage"
        title="HVAC Annual Maintenance (AMC) & 24/7 Breakdown Support"
        subtitle="Protect critical cooling and electrical uptime in hospitals, multiplexes, malls, IT parks, and industrial plants with scheduled preventive maintenance and round-the-clock breakdown dispatch."
        image="/images/industries/hotel.webp"
        imageAlt="24/7 HVAC AMC preventive maintenance and hospital cleanroom cooling support by SHILAX"
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: "1.5rem" }}>
            <article className="card">
              <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>Preventive &amp; Comprehensive AMC Plans</h2>
              <p className="body-sm muted" style={{ marginBottom: "1rem" }}>
                Structured monthly and quarterly maintenance routines tailored to Chillers, AHUs, VRV/VRF systems, ductable units, and associated LT electrical panels:
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Chemical condenser &amp; cooling coil cleaning and descaling</li>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Compressor amp draw, oil pressure &amp; refrigerant leak checks</li>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> AHU filter sanitation, belt tensioning &amp; airflow verification</li>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Thermal inspection of electrical starters, contactors &amp; relays</li>
              </ul>
            </article>

            <article className="card">
              <h2 className="heading-md" style={{ marginBottom: "0.75rem" }}>24/7 Emergency Breakdown Desk</h2>
              <p className="body-sm muted" style={{ marginBottom: "1rem" }}>
                When cooling or power trips in an ICU, cinema hall, or retail flagship store, every minute counts. Our Bengaluru rapid-response engineers diagnose and restore systems fast:
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Direct 24/7 hotline: <a href="tel:+919986582123" style={{ color: "var(--teal)" }}>+91 99865 82123</a></li>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Root-cause diagnostics for chiller faults, VFD trips &amp; gas leaks</li>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Genuine OEM spares &amp; transparent itemized reporting</li>
                <li className="body-sm muted"><span style={{ color: "var(--teal)" }}>✓</span> Trusted by <Link href="/projects/" style={{ color: "var(--teal)" }}>Fortis, Sagar Hospital &amp; Cinépolis</Link></li>
              </ul>
            </article>
          </div>

          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/contact/" className="btn btn-primary btn-lg">
              Request an AMC Audit &amp; Quote →
            </Link>
          </div>
        </div>
      </section>

      <FaqSection title="HVAC AMC & Breakdown FAQs" />
    </>
  );
}
