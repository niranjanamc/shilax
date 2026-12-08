"use client";
import { useState } from "react";
import { sendContactForm } from "@/services/emailService";
import { SHILAX_INFO } from "@/data/services";
import { trackEvent } from "@/utils/analytics";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", industry: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const ok = await sendContactForm(form);
      if (ok) {
        trackEvent("generate_lead", { source: "contact_form", industry: form.industry || "unspecified" });
      }
      setStatus(ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const whatsappUrl = "https://wa.me/919986582123";

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", url: "https://shilax.in/" },
              { name: "Contact", url: "https://shilax.in/contact/" },
            ]}
          />
          <span className="section-badge">📞 Contact SHILAX</span>
          <h1 className="display-lg" style={{ margin: "1rem 0 1.5rem" }}>Contact Us for HVAC &amp; Electrical Solutions</h1>
          <p className="body-lg muted" style={{ maxWidth: 550 }}>
            Tell us about your facility requirements — AC installation, electrical panels, power backup, or AMC breakdown service.
          </p>
        </div>
        <style>{`.page-hero { padding: 9rem 0 4rem; background: linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%); border-bottom: 1px solid var(--border); }`}</style>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Form */}
            <div className="contact-form-wrap">
              <h2 className="heading-lg" style={{ marginBottom: "0.5rem" }}>Send Us a Message</h2>
              <p className="muted body-sm" style={{ marginBottom: "2rem" }}>We respond promptly with transparent proposal details.</p>

              {status === "sent" ? (
                <div className="success-msg">
                  <div style={{ fontSize: "3rem" }}>✅</div>
                  <h3 className="heading-md">Message Received!</h3>
                  <p className="muted">Our technical team will reach out at {form.email} or {form.phone} shortly.</p>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ marginTop: "1.5rem" }}>
                    💬 Also connect on WhatsApp (+91 99865 82123)
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input id="contact-name" className="form-input" required placeholder="Rajesh Kumar" value={form.name} onChange={update("name")} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company / Property Name</label>
                      <input id="contact-company" className="form-input" placeholder="Your Facility / Company" value={form.company} onChange={update("company")} />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input id="contact-email" className="form-input" type="email" required placeholder="you@company.com" value={form.email} onChange={update("email")} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input id="contact-phone" className="form-input" type="tel" required placeholder="+91 99865 82123" value={form.phone} onChange={update("phone")} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Sector / Property Type</label>
                    <select id="contact-industry" className="form-input" value={form.industry} onChange={update("industry")}>
                      <option value="">Select Sector</option>
                      <option>Mall / Retail Outlet</option>
                      <option>Theatre / Cinema</option>
                      <option>Hospital / Healthcare</option>
                      <option>Commercial Office</option>
                      <option>Industrial / Manufacturing</option>
                      <option>School &amp; Institution</option>
                      <option>Residential Apartment</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Your Requirement *</label>
                    <textarea id="contact-message" className="form-input" required placeholder="Describe your AC, Electrical, AMC or Breakdown repair requirements..." value={form.message} onChange={update("message")} />
                  </div>
                  {status === "error" && (
                    <p style={{ color: "#f87171", fontSize: "0.875rem" }}>⚠️ Something went wrong. Please call us directly at +91 99865 82123.</p>
                  )}
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
                    <button id="contact-submit" type="submit" className="btn btn-primary btn-lg" disabled={status === "sending"} style={{ flex: 1 }}>
                      {status === "sending" ? "Sending..." : "Submit Inquiry →"}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp btn-lg"
                      onClick={() => trackEvent("click_whatsapp", { source: "contact_form" })}
                    >
                      💬 WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="contact-info-col">
              <div className="card" style={{ marginBottom: "1.5rem" }}>
                <h2 className="heading-md" style={{ marginBottom: "1.25rem" }}>Company Contact</h2>
                <div className="contact-info-list">
                  <div className="ci-item">
                    <span className="ci-icon">📍</span>
                    <div>
                      <div className="ci-label">Registered Office</div>
                      <div className="ci-value">{SHILAX_INFO.address}</div>
                    </div>
                  </div>
                  <div className="ci-item">
                    <span className="ci-icon">📞</span>
                    <div>
                      <div className="ci-label">Phone</div>
                      <a
                        href="tel:+919986582123"
                        className="ci-value"
                        onClick={() => trackEvent("click_phone", { source: "contact_card" })}
                      >
                        {SHILAX_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="ci-item">
                    <span className="ci-icon">✉️</span>
                    <div>
                      <div className="ci-label">Email</div>
                      <a
                        href={`mailto:${SHILAX_INFO.email}`}
                        className="ci-value"
                        onClick={() => trackEvent("click_email", { source: "contact_card" })}
                      >
                        {SHILAX_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="ci-item">
                    <span className="ci-icon">📋</span>
                    <div>
                      <div className="ci-label">GSTIN</div>
                      <div className="ci-value">{SHILAX_INFO.gst}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h2 className="heading-md" style={{ marginBottom: "1rem" }}>Direct Connection</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <a
                    href="tel:+919986582123"
                    className="btn btn-outline"
                    style={{ textAlign: "center", justifyContent: "center" }}
                    onClick={() => trackEvent("click_phone", { source: "contact_direct" })}
                  >
                    📞 Call {SHILAX_INFO.phone}
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                    style={{ justifyContent: "center" }}
                    onClick={() => trackEvent("click_whatsapp", { source: "contact_direct" })}
                  >
                    💬 WhatsApp Us Now
                  </a>
                  <a
                    href={`mailto:${SHILAX_INFO.email}`}
                    className="btn btn-outline"
                    style={{ textAlign: "center", justifyContent: "center" }}
                    onClick={() => trackEvent("click_email", { source: "contact_direct" })}
                  >
                    ✉️ Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-layout { display: grid; grid-template-columns: 3fr 2fr; gap: 3rem; align-items: start; }
        .contact-form-wrap { background: var(--glass); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 2.5rem; }
        .contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        .contact-info-list { display: flex; flex-direction: column; gap: 1.25rem; }
        .ci-item { display: flex; gap: 1rem; align-items: flex-start; }
        .ci-icon { font-size: 1.25rem; flex-shrink: 0; margin-top: 2px; }
        .ci-label { font-size: 0.75rem; color: var(--teal); text-transform: uppercase; letter-spacing: 0.08em; font-weight: 600; margin-bottom: 0.25rem; }
        .ci-value { font-size: 0.9rem; color: var(--muted); line-height: 1.6; transition: var(--transition); }
        a.ci-value:hover { color: var(--white); }
        .success-msg { text-align: center; padding: 3rem 1rem; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
        @media (max-width: 900px) {
          .contact-layout { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
