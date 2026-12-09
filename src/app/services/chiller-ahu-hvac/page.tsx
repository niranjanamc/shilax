import { buildPageMetadata } from "@/utils/seo";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

export const metadata = buildPageMetadata({
  title: "Chiller Plant, AHU & VRV HVAC Contractors",
  description:
    "Water-cooled & air-cooled chiller installation, AHU duct fabrication, VRV/VRF systems & cleanroom HVAC for hospitals, malls & plants in Bangalore.",
  path: "/services/chiller-ahu-hvac/",
  keywords: [
    "Chiller Plant Maintenance Bangalore",
    "Water Cooled Chiller Service Bengaluru",
    "Air Handling Unit AHU Ducting Bangalore",
    "VRV VRF AC Contractor South India",
    "Hospital Cleanroom HVAC Contractor",
  ],
});

const CAPABILITIES = [
  {
    title: "Water-Cooled & Air-Cooled Chiller Plants",
    points: [
      "Turnkey chiller sizing, supply, piping, and commissioning",
      "Condenser tube descaling, evaporator servicing, and compressor overhauls",
      "Chilled water pump, cooling tower, and VFD efficiency tuning",
    ],
  },
  {
    title: "Air Handling Units (AHU) & GI/PI Ducting",
    points: [
      "Custom GI and pre-insulated (PI) duct fabrication and balancing",
      "AHU blower motor alignment, belt/bearing replacement, and coil cleaning",
      "HEPA and multi-stage filtration for hospital cleanrooms and ICUs",
    ],
  },
  {
    title: "VRV / VRF & Centralized Multi-Zone AC",
    points: [
      "High-efficiency VRV/VRF setups for commercial offices, malls, and retail showrooms",
      "Acoustic-optimized cinema auditorium air conditioning (proven at Cinépolis)",
      "Ductable split, cassette, and packaged AC installations with BMS integration",
    ],
  },
];

export default function ChillerAhuHvacPage() {
  return (
    <>
      <ServiceJsonLd
        name="Chiller Plant, AHU, VRV/VRF & Centralized HVAC Engineering"
        description="Turnkey water-cooled and air-cooled chillers, AHU ducting, VRV/VRF systems, and cleanroom HVAC in Bengaluru and South India."
        url="https://shilax.in/services/chiller-ahu-hvac/"
        serviceType="Commercial HVAC Installation & Chiller Maintenance"
      />
      <PageHero
        breadcrumbs={[
          { name: "Home", url: "https://shilax.in/" },
          { name: "Services", url: "https://shilax.in/services/" },
          { name: "Chillers, AHU & HVAC", url: "https://shilax.in/services/chiller-ahu-hvac/" },
        ]}
        badge="❄️ Centralized Climate Control"
        title="Chiller Plants, AHU & Centralized HVAC Engineering"
        subtitle="Precision heat-load calculation, turnkey chiller & AHU installation, VRV/VRF multi-zone cooling, and cleanroom ventilation across Bengaluru, Karnataka, and South India."
        image="/images/hero/hero-bg.webp"
        imageAlt="Water-cooled and air-cooled chiller plant and AHU ducting engineering by SHILAX"
      />

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ gap: "1.5rem" }}>
            {CAPABILITIES.map((cap) => (
              <article key={cap.title} className="card">
                <h2 className="heading-md" style={{ marginBottom: "1rem" }}>{cap.title}</h2>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {cap.points.map((pt) => (
                    <li key={pt} className="body-sm muted" style={{ display: "flex", gap: "0.5rem" }}>
                      <span style={{ color: "var(--teal)" }} aria-hidden="true">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="card" style={{ marginTop: "3rem", textAlign: "center", padding: "2.5rem" }}>
            <h2 className="heading-lg" style={{ marginBottom: "0.75rem" }}>
              Plan Your Chiller or Centralized AC Project
            </h2>
            <p className="body-sm muted" style={{ maxWidth: 620, margin: "0 auto 1.75rem" }}>
              Explore how SHILAX delivers cleanroom HVAC for{" "}
              <Link href="/industries/#hospitals-healthcare" style={{ color: "var(--teal)" }}>Hospitals &amp; Healthcare</Link>{" "}
              and high-capacity cooling for{" "}
              <Link href="/industries/#malls-retail" style={{ color: "var(--teal)" }}>Malls &amp; Multiplexes</Link>, or schedule a site survey today.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact/" className="btn btn-primary">Request Engineering Survey →</Link>
              <Link href="/services/hvac-amc-breakdown/" className="btn btn-outline">View HVAC AMC Plans →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
