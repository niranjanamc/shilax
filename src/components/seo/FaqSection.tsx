import { HVAC_FAQS } from "@/data/faq";
import { HvacFaqJsonLd } from "@/components/seo/JsonLd";

export default function FaqSection({
  title = "Commercial HVAC & AMC Frequently Asked Questions",
  badge = "❓ Frequently Asked Questions",
}: {
  title?: string;
  badge?: string;
}) {
  return (
    <section className="section bg-section-alt" id="faq" aria-labelledby="faq-heading">
      <HvacFaqJsonLd />
      <div className="container" style={{ maxWidth: 880 }}>
        <div className="section-header">
          <span className="section-badge">{badge}</span>
          <h2 id="faq-heading" className="heading-xl" style={{ margin: "1rem 0 0.5rem" }}>
            {title}
          </h2>
          <div className="divider-teal" />
        </div>
        <div className="faq-list">
          {HVAC_FAQS.map((item) => (
            <details key={item.question} className="faq-item">
              <summary className="faq-question">{item.question}</summary>
              <p className="faq-answer muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
