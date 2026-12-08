"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getImagePath } from "../../utils/imagePath";
import { useTheme } from "@/components/theme/ThemeProvider";
import "./Navbar.css";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/services/", label: "Services", icon: "🔧" },
  { href: "/industries/", label: "Industries", icon: "🏭" },
  { href: "/projects/", label: "Projects", icon: "📁" },
  { href: "/about/", label: "About", icon: "🏢" },
  { href: "/contact/", label: "Contact", icon: "📞" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header>
      <nav
        aria-label="Primary Navigation"
        className={`navbar ${scrolled ? "navbar-scrolled" : ""} ${isHome ? "navbar-home" : "navbar-default"}`}
      >
        <div className="container navbar-inner">
          <Link
            href="/"
            className="navbar-logo"
            onClick={() => setMenuOpen(false)}
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <Image
              src={getImagePath("/images/logo.png")}
              alt="SHILAX Commercial HVAC and Electrical Engineering Logo"
              width={42}
              height={60}
              style={{ objectFit: "contain", height: "42px", width: "auto" }}
              priority
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "1.5rem",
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
                  fontSize: "0.6rem",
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
          </Link>

          <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
            {NAV_LINKS.map((l) => {
              const isCurrent =
                l.href === "/" ? pathname === "/" : pathname?.startsWith(l.href.slice(0, -1));
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="navbar-link"
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="nav-icon" aria-hidden="true">{l.icon}</span>
                    <span>{l.label}</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/contact/" className="btn btn-primary btn-sm" onClick={() => setMenuOpen(false)}>
                Get a Quote
              </Link>
            </li>
            <li>
              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                suppressHydrationWarning
              >
                {theme === "dark" ? "☀️" : "🌙"}
              </button>
            </li>
          </ul>

          <button
            className={`navbar-burger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}
