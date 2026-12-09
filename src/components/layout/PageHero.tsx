import Image from "next/image";
import { getImagePath } from "@/utils/imagePath";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import type { BreadcrumbItem } from "@/components/seo/JsonLd";

export default function PageHero({
  breadcrumbs,
  badge,
  title,
  subtitle,
  image = "/images/hero/hero-bg.webp",
  imageAlt = "SHILAX commercial HVAC chiller plant and electrical engineering facility",
}: {
  breadcrumbs: BreadcrumbItem[];
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg">
        <Image
          src={getImagePath(image)}
          alt={imageAlt}
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
          priority
          fetchPriority="high"
        />
        <div className="page-hero-overlay" />
      </div>
      <div className="container page-hero-content">
        <Breadcrumbs items={breadcrumbs} />
        <span className="section-badge">{badge}</span>
        <h1 className="display-lg" style={{ margin: "1rem 0 1.25rem" }}>
          {title}
        </h1>
        <p className="body-lg muted" style={{ maxWidth: 640 }}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}
