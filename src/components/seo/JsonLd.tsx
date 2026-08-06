import React from "react";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["HVACBusiness", "LocalBusiness"],
    "@id": "https://shilax.in/#organization",
    "name": "SHILAX",
    "legalName": "SHILAX Precision Engineering & HVAC Services",
    "alternateName": ["Shilax Bangalore", "Shilax Air Conditioning", "Shilax HVAC South India"],
    "url": "https://shilax.in",
    "logo": "https://shilax.in/images/logo.png",
    "image": [
      "https://shilax.in/images/social_cover_banner.png",
      "https://shilax.in/images/logo.png"
    ],
    "description": "Premier provider of Commercial HVAC Engineering, Chiller Plant Maintenance, Air Handling Units (AHU), Centralized Air Conditioning, Turnkey AC Installation, 24/7 Breakdown Support, and Electrical Panel Services in Bangalore & South India.",
    "telephone": "+919986582123",
    "email": "shilaxbangalore@yahoo.com",
    "vatID": "29BWAPS8842R2ZD",
    "priceRange": "₹₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No.07 K.No.2577 P.No.24/4, L N House, Virgonagar, Krishna Palace Road, Sai Brindavan Elite, Bidarahalli",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "postalCode": "560049",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.0189,
      "longitude": 77.7121
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "areaServed": [
      { "@type": "City", "name": "Bengaluru", "sameAs": "https://en.wikipedia.org/wiki/Bangalore" },
      { "@type": "City", "name": "Bangalore" },
      { "@type": "State", "name": "Karnataka" },
      { "@type": "State", "name": "Tamil Nadu" },
      { "@type": "State", "name": "Telangana" },
      { "@type": "State", "name": "Andhra Pradesh" },
      { "@type": "State", "name": "Kerala" },
      { "@type": "AdministrativeArea", "name": "South India" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "HVAC & Electrical Engineering Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Commercial HVAC & Centralized Air Conditioning",
            "description": "Turnkey design, supply, sizing, and installation of Centralized AC, Chiller Plants, AHU, VRV/VRF, and Packaged AC units for Malls, Hospitals, IT Parks & Theatres."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Chiller Plant Maintenance & Overhaul",
            "description": "Water-cooled and air-cooled chiller servicing, compressor repairs, condenser descaling, and efficiency upgrades across South India."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Air Handling Unit (AHU) & Ducting Solutions",
            "description": "Custom GI/PI duct fabrication, AHU motor maintenance, filter replacement, and cleanroom air balance for healthcare and cleanroom facilities."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "HVAC Annual Maintenance Contracts (AMC)",
            "description": "Comprehensive & Preventive AMC packages for commercial buildings with guaranteed 24/7 breakdown call-outs and zero downtime assurance."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "24/7 Emergency AC Breakdown Repair",
            "description": "Round-the-clock rapid response team for AC system failures, electrical panel trips, and cooling emergencies in Bangalore."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "LT/HT Electrical Panel Installation & Power Backup",
            "description": "High-standard electrical cabling, distribution boards, LT/HT panel wiring, and generator power backup integration."
          }
        }
      ]
    },
    "sameAs": [
      "https://shilax.in"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function HvacFaqJsonLd() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What commercial HVAC services does SHILAX provide in Bangalore & South India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SHILAX specializes in end-to-end commercial HVAC solutions including Water-Cooled & Air-Cooled Chiller installations, Air Handling Unit (AHU) motor & duct servicing, VRV/VRF multi-zone system setup, turnkey Centralized Air Conditioning, LT/HT electrical panels, and 24/7 emergency breakdown support across Bangalore, Karnataka, and South India."
        }
      },
      {
        "@type": "Question",
        "name": "Does SHILAX offer 24/7 emergency breakdown support for AC and Chillers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! SHILAX operates a dedicated 24/7 breakdown support desk for emergency AC, Chiller, and Electrical panel failures in critical environments like Hospitals, Multiplex Theatres, Shopping Malls, and Manufacturing Plants in Bangalore."
        }
      },
      {
        "@type": "Question",
        "name": "What is included in a SHILAX HVAC Annual Maintenance Contract (AMC)?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SHILAX HVAC AMC covers scheduled preventive maintenance, chemical coil cleaning, compressor health audits, AHU filter cleaning, electrical safety checks, gas refilling, and priority 24/7 breakdown call-outs with SLA-backed response times."
        }
      },
      {
        "@type": "Question",
        "name": "Which industries does SHILAX serve in South India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SHILAX serves Multiplex Cinema Chains (e.g. Cinépolis), Super-specialty Hospitals (e.g. Fortis Healthcare), Shopping Malls, Commercial Office Complexes, IT Tech Parks, and Industrial Plants throughout South India."
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
