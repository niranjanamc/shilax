import Link from "next/link";
import { BreadcrumbItem, BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav aria-label="Breadcrumb" className="breadcrumb">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const path = item.url.replace("https://shilax.in", "") || "/";
          return (
            <span key={item.url} style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span aria-current="page" style={{ color: "var(--white)" }}>
                  {item.name}
                </span>
              ) : (
                <Link href={path}>{item.name}</Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
