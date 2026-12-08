import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page on SHILAX could not be found. Explore our Commercial HVAC, Chiller, AHU, and Electrical services.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "10rem", minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ textAlign: "center", maxWidth: 640 }}>
        <span className="section-badge">404 — Page Not Found</span>
        <h1 className="display-lg" style={{ margin: "1rem 0 1.25rem" }}>
          Page Not Found
        </h1>
        <p className="body-lg muted" style={{ marginBottom: "2rem" }}>
          The page you are looking for may have moved or no longer exists. Browse our core HVAC and electrical engineering services below.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href="/services/" className="btn btn-outline">
            View Services
          </Link>
          <Link href="/contact/" className="btn btn-outline">
            Contact 24/7 Support
          </Link>
        </div>
      </div>
    </section>
  );
}
