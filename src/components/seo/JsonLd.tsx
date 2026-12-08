import React from "react";
import { HVAC_FAQS } from "@/data/faq";
import { SERVICES, SHILAX_INFO } from "@/data/services";

const BASE_URL = "https://shilax.in";

function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    "@id": `${BASE_URL}/#organization`,
    name: SHILAX_INFO.name,
    legalName: "SHILAX Precision Engineering & HVAC Services",
    alternateName: ["Shilax Bangalore", "Shilax Air Conditioning", "Shilax HVAC South India"],
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.png`,
    image: [
      `${BASE_URL}/images/og-shilax.jpg`,
      `${BASE_URL}/images/logo.png`,
    ],
    description:
      "Premier provider of Commercial HVAC Engineering, Chiller Plant Maintenance, Air Handling Units (AHU), Centralized Air Conditioning, Turnkey AC Installation, 24/7 Breakdown Support, and LT/HT Electrical Panel Services in Bangalore & South India.",
    telephone: "+919986582123",
    email: SHILAX_INFO.email,
    vatID: SHILAX_INFO.gst,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No.07 K.No.2577 P.No.24/4, L N House, Virgonagar, Krishna Palace Road, Sai Brindavan Elite, Bidarahalli",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560049",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 13.0189,
      longitude: 77.7121,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Bengaluru", sameAs: "https://en.wikipedia.org/wiki/Bangalore" },
      { "@type": "City", name: "Bangalore" },
      { "@type": "State", name: "Karnataka" },
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "State", name: "Telangana" },
      { "@type": "State", name: "Andhra Pradesh" },
      { "@type": "State", name: "Kerala" },
      { "@type": "AdministrativeArea", name: "South India" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "HVAC & Electrical Engineering Services",
      itemListElement: SERVICES.map((svc) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: svc.title,
          description: svc.description,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: `${BASE_URL}/`,
    name: "SHILAX — Commercial HVAC & Electrical Solutions",
    publisher: { "@id": `${BASE_URL}/#organization` },
    inLanguage: "en-IN",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function HvacFaqJsonLd() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HVAC_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
    />
  );
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  url,
  serviceType,
}: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      { "@type": "AdministrativeArea", name: "South India" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function WebPageJsonLd({
  type = "WebPage",
  name,
  description,
  url,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    isPartOf: { "@id": `${BASE_URL}/#website` },
    about: { "@id": `${BASE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}
