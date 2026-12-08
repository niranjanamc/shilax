"use client";
import Link from "next/link";
import Image from "next/image";
import { getImagePath } from "../../utils/imagePath";
import { SHILAX_INFO } from "@/data/services";
import { trackEvent } from "@/utils/analytics";

const SERVICES_QUICK = [
  { label: "Commercial HVAC & Chillers", href: "/services/chiller-ahu-hvac/" },
  { label: "HVAC AMC & 24/7 Breakdown", href: "/services/hvac-amc-breakdown/" },
  { label: "LT/HT Electrical Panels", href: "/services/electrical-lt-ht-panels/" },
  { label: "All HVAC & Electrical Services", href: "/services/" },
];

const INDUSTRIES_QUICK = [
  { label: "Malls & Retail Brands", href: "/industries/#malls-retail" },
  { label: "Theatres (Cinépolis)", href: "/industries/#malls-retail" },
  { label: "Hospitals & Healthcare", href: "/industries/#hospitals-healthcare" },
  { label: "Commercial & Industrial", href: "/industries/#industrial-commercial" },
];

const SOCIAL_LINKS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/919986582123",
    event: "click_whatsapp",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:shilaxbangalore@yahoo.com",
    event: "click_email",
    icon: (
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
              <Image
                src={getImagePath("/images/logo.png")}
                alt="SHILAX Commercial HVAC and Electrical Engineering Logo"
                width={48}
                height={70}
                style={{ objectFit: "contain", height: "48px", width: "auto" }}
              />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 900,
                    letterSpacing: "0.08em",
                    background: "linear-gradient(135deg, var(--teal) 0%, #3B82F6 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  SHILAX
                </span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    letterSpacing: "0.15em",
                    color: "var(--muted)",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    marginTop: "-4px",
                  }}
                >
                  Powered by Precision
                </span>
              </div>
            </div>
            <p className="footer-tagline">
              Trusted provider of Commercial HVAC, Chillers, AHU, Electrical Panel &amp; 24/7 AMC Services across Bengaluru and South India.
            </p>
            <div className="footer-socials">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={s.label}
                  title={s.label}
                  onClick={() => trackEvent(s.event, { source: "footer" })}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Services</p>
            <ul className="footer-links">
              {SERVICES_QUICK.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="footer-link">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Industries</p>
            <ul className="footer-links">
              {INDUSTRIES_QUICK.map((i) => (
                <li key={i.label}>
                  <Link href={i.href} className="footer-link">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="footer-heading" style={{ marginTop: "1.5rem" }}>
              Company
            </p>
            <ul className="footer-links">
              <li><Link href="/about/" className="footer-link">About Us</Link></li>
              <li><Link href="/projects/" className="footer-link">Projects &amp; Clients</Link></li>
              <li><Link href="/contact/" className="footer-link">Contact Us</Link></li>
              <li><Link href="/privacy-policy/" className="footer-link">Privacy Policy</Link></li>
              <li><Link href="/terms/" className="footer-link">Terms of Service</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">Contact Us</p>
            <ul className="footer-contact-list">
              <li>
                <span className="fc-icon" aria-hidden="true">📍</span>
                <span>{SHILAX_INFO.address}</span>
              </li>
              <li>
                <span className="fc-icon" aria-hidden="true">📞</span>
                <a
                  href="tel:+919986582123"
                  className="footer-link"
                  onClick={() => trackEvent("click_phone", { source: "footer" })}
                >
                  +91 99865 82123
                </a>
              </li>
              <li>
                <span className="fc-icon" aria-hidden="true">✉️</span>
                <a
                  href="mailto:shilaxbangalore@yahoo.com"
                  className="footer-link"
                  onClick={() => trackEvent("click_email", { source: "footer" })}
                >
                  shilaxbangalore@yahoo.com
                </a>
              </li>
              <li>
                <span className="fc-icon" aria-hidden="true">🏙️</span>
                <span>Bengaluru &amp; South India (KA, TN, TS, AP, KL)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="muted body-sm">© {year} SHILAX. All rights reserved. | GSTIN: 29BWAPS8842R2ZD</p>
          <p className="muted body-sm">shilax.in — Powered by Precision</p>
        </div>
      </div>

      <style>{`
        .footer { background: var(--navy-2); border-top: 1px solid var(--border); }
        .footer-top { padding: 4rem 0 3rem; }
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 3rem; }
        .footer-brand { display: flex; flex-direction: column; gap: 1rem; }
        .footer-tagline { color: var(--muted); font-size: 0.9rem; line-height: 1.7; max-width: 280px; }
        .footer-socials { display: flex; gap: 0.625rem; margin-top: 0.5rem; flex-wrap: wrap; }
        .social-link { width: 2.75rem; height: 2.75rem; border-radius: 50%; background: var(--glass); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--muted); transition: var(--transition); flex-shrink: 0; }
        .social-link:hover { background: var(--teal-glow); border-color: var(--teal); color: var(--teal); transform: translateY(-3px); box-shadow: 0 4px 12px rgba(0,194,203,0.2); }
        .footer-heading { font-family: var(--font-display); font-size: 0.85rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 1rem; }
        .footer-links { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
        .footer-link { color: var(--muted); font-size: 0.9rem; transition: var(--transition); display: inline-block; padding: 0.15rem 0; }
        .footer-link:hover { color: var(--white); padding-left: 4px; }
        .footer-contact-list { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
        .footer-contact-list li { display: flex; gap: 0.75rem; align-items: flex-start; font-size: 0.875rem; color: var(--muted); }
        .fc-icon { flex-shrink: 0; margin-top: 1px; }
        .footer-bottom { border-top: 1px solid var(--border); padding: 1.25rem 0; }
        .footer-bottom-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr; } .footer-brand { grid-column: 1/-1; } }
        @media (max-width: 600px) { .footer-grid { grid-template-columns: 1fr; } .footer-bottom-inner { flex-direction: column; text-align: center; } }
      `}</style>
    </footer>
  );
}
