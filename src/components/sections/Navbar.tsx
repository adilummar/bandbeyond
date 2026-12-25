"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { company, navLinks } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Handle ESC key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-30 transition-all duration-300 ${
          scrolled ? "header-scrolled" : ""
        }`}
      >
        <div className="w nav">
          <Link href="/#top" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/logo.svg" alt="B & Beyond Technologies" className="logo-img logo-full" />
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/logo-mark.svg" alt="B & Beyond" className="logo-img logo-mark" />
          </Link>

          <nav className="links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link
              href="/#contact"
              className="btn p nav-cta hidden md:inline-flex"
              style={{ padding: "10px 18px", fontSize: "14px" }}
            >
              Start a project
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="hamburger-btn"
            >
              <span
                className={`ham-bar ${mobileOpen ? "ham-bar-1-open" : ""}`}
              />
              <span
                className={`ham-bar ${mobileOpen ? "ham-bar-2-open" : ""}`}
              />
              <span
                className={`ham-bar ${mobileOpen ? "ham-bar-3-open" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Drawer conforming to docs/11-mobile-design.md */}
      <div
        className={`mobile-drawer ${mobileOpen ? "drawer-visible" : ""}`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop tap to close */}
        <div
          className="drawer-backdrop"
          onClick={() => setMobileOpen(false)}
        />

        <div className="drawer-panel">
          {/* Drawer Top Header */}
          <div className="drawer-header">
            <Link
              href="/#top"
              className="logo"
              onClick={() => setMobileOpen(false)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/logo.svg" alt="B & Beyond Technologies" className="logo-img logo-full" />
{/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/logo-mark.svg" alt="B & Beyond" className="logo-img logo-mark" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="drawer-close-btn"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Drawer Navigation List with large tap rows (>= 56px) */}
          <nav className="drawer-nav">
            {navLinks.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="drawer-nav-item"
              >
                <div className="drawer-nav-left">
                  <span className="drawer-nav-index">0{idx + 1}</span>
                  <span className="drawer-nav-label">{link.label}</span>
                </div>
                <span className="drawer-nav-arrow">↗</span>
              </Link>
            ))}
          </nav>

          {/* Drawer Footer with Pinned CTA & Quick Contacts */}
          <div className="drawer-footer">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="btn p drawer-cta"
            >
              Start a project →
            </Link>

            <div className="drawer-contacts">
              <a
                href={`mailto:${company.email}`}
                className="drawer-contact-link"
              >
                {company.email}
              </a>
              <div className="drawer-contact-phones mut">
                {company.phones.join(" · ")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .header-scrolled {
          background: rgba(14, 43, 25, 0.95);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .hamburger-btn {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 44px;
          height: 44px;
          padding: 0;
          background: rgba(227, 249, 239, 0.05);
          border: 1px solid var(--line);
          border-radius: 8px;
          color: var(--mint);
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
        }

        .hamburger-btn:hover {
          background: rgba(188, 239, 32, 0.1);
          border-color: var(--lime);
        }

        .ham-bar {
          width: 20px;
          height: 2px;
          background-color: var(--mint);
          border-radius: 2px;
          transition: transform 0.25s ease, opacity 0.25s ease;
        }

        .ham-bar-1-open {
          transform: translateY(7px) rotate(45deg);
        }

        .ham-bar-2-open {
          opacity: 0;
        }

        .ham-bar-3-open {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* Mobile Drawer Styles */
        .mobile-drawer {
          position: fixed;
          inset: 0;
          z-index: 100;
          visibility: hidden;
          opacity: 0;
          transition: opacity 0.3s ease, visibility 0.3s ease;
        }

        .mobile-drawer.drawer-visible {
          visibility: visible;
          opacity: 1;
        }

        .drawer-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(4px);
        }

        .drawer-panel {
          position: absolute;
          inset: 0 0 0 auto;
          width: 100%;
          max-width: 440px;
          background: rgba(14, 43, 25, 0.98);
          backdrop-filter: blur(20px);
          border-left: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          padding: 16px 24px 32px;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          overflow-y: auto;
          box-shadow: -8px 0 32px rgba(0, 0, 0, 0.5);
        }

        .mobile-drawer.drawer-visible .drawer-panel {
          transform: translateX(0);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 60px;
          border-bottom: 1px solid var(--line);
          padding-bottom: 8px;
        }

        .drawer-close-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: rgba(227, 249, 239, 0.06);
          border: 1px solid var(--line);
          border-radius: 8px;
          color: var(--mint);
          cursor: pointer;
          transition: 0.2s;
        }

        .drawer-close-btn:hover {
          background: rgba(188, 239, 32, 0.15);
          border-color: var(--lime);
          color: var(--lime);
        }

        .drawer-nav {
          display: flex;
          flex-direction: column;
          margin-top: 16px;
          flex: 1;
        }

        .drawer-nav-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 56px;
          padding: 14px 0;
          border-bottom: 1px solid rgba(227, 249, 239, 0.08);
          color: var(--mint);
          transition: 0.2s;
        }

        .drawer-nav-item:hover {
          color: var(--lime);
          padding-left: 8px;
        }

        .drawer-nav-left {
          display: flex;
          align-items: baseline;
          gap: 16px;
        }

        .drawer-nav-index {
          font-size: 13px;
          font-weight: 600;
          color: var(--lime);
          font-variant-numeric: tabular-nums;
        }

        .drawer-nav-label {
          font-size: 20px;
          font-weight: 600;
          letter-spacing: -0.02em;
        }

        .drawer-nav-arrow {
          font-size: 18px;
          opacity: 0.6;
          transition: transform 0.2s, opacity 0.2s;
        }

        .drawer-nav-item:hover .drawer-nav-arrow {
          opacity: 1;
          transform: translate(3px, -3px);
        }

        .drawer-footer {
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid var(--line);
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .drawer-cta {
          width: 100%;
          padding: 15px 20px;
          font-size: 16px;
          border-radius: 8px;
          justify-content: center;
        }

        .drawer-contacts {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 14px;
        }

        .drawer-contact-link {
          color: var(--mint);
          font-weight: 500;
          transition: color 0.15s;
        }

        .drawer-contact-link:hover {
          color: var(--lime);
        }

        .drawer-contact-phones {
          font-size: 13px;
        }

        /* Responsive Breakpoints */
        @media (max-width: 860px) {
          .links {
            display: none !important;
          }
          .nav-cta {
            display: none !important;
          }
          .hamburger-btn {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
