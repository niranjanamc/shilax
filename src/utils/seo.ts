import type { Metadata } from "next";

const SITE_URL = "https://shilax.in";
const OG_IMAGE = {
  url: "/images/og-shilax.jpg",
  width: 1200,
  height: 630,
  alt: "SHILAX Commercial HVAC, Chillers & Electrical Solutions — Bangalore & South India",
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | SHILAX`;
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "SHILAX",
      locale: "en_IN",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/og-shilax.jpg"],
    },
  };
}
