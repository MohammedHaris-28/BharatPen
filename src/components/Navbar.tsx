import React, { useState, useEffect } from "react";

type NavbarProps = {
  activePage?: "home" | "products" | "about" | "contact";
};

const links = [
  
] as const;

export default function Navbar({ activePage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const currentPage =
    activePage ??
    (path.startsWith("/products")
      ? "products"
      : path.startsWith("/about")
      ? "about"
      : path.startsWith("/contact")
      ? "contact"
      : "home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <style>{`
        .ub-navbar {
          position: fixed;
          z-index: 1000;
          top: 0;
          left: 0;
          width: 100%;
          height: 76px;
          padding: 0 clamp(20px, 5vw, 76px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #ffffff;
          background: rgba(10, 10, 12, 0.36);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          -webkit-backdrop-filter: blur(22px) saturate(160%);
          backdrop-filter: blur(22px) saturate(160%);
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          transition: height 0.3s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s ease, border-color 0.3s ease;
        }
        .ub-navbar.is-scrolled {
          height: 64px;
          background: rgba(10, 10, 12, 0.78);
          border-bottom-color: rgba(255, 255, 255, 0.16);
        }
        .ub-navbar *, .ub-mobile-drawer * {
          box-sizing: border-box;
        }
        .ub-navbar a, .ub-mobile-drawer a {
          color: inherit;
          text-decoration: none;
        }
        .ub-nav-brand {
          display: inline-flex;
          align-items: flex-start;
          gap: 3px;
          white-space: nowrap;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(23px, 2vw, 27px);
          line-height: 0.95;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: #ffffff;
          transition: opacity 0.2s ease;
        }
        .ub-nav-brand:hover {
          opacity: 0.85;
        }
        .ub-nav-brand small {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0;
          margin-top: 2px;
          opacity: 0.7;
        }
        .ub-nav-links {
          display: flex;
          align-items: center;
          gap: clamp(24px, 3vw, 44px);
        }
        .ub-nav-link {
          position: relative;
          padding: 6px 0;
          color: rgba(255, 255, 255, 0.56);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.02em;
          transition: color 0.25s ease;
        }
        .ub-nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 1px;
          background: #ffffff;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ub-nav-link:hover {
          color: rgba(255, 255, 255, 0.9);
        }
        .ub-nav-link[aria-current="page"] {
          color: #ffffff;
          font-weight: 600;
        }
        .ub-nav-link:hover::after,
        .ub-nav-link[aria-current="page"]::after {
          transform: scaleX(1);
          transform-origin: left;
        }
        .ub-nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .ub-nav-contact {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          height: 36px;
          padding: 0 18px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.28);
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.04em;
          white-space: nowrap;
          transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease, transform 0.22s ease;
        }
        .ub-nav-contact:hover,
        .ub-nav-contact[aria-current="page"] {
          background: #ffffff;
          border-color: #ffffff;
          color: #0a0a0c;
          transform: translateY(-1px);
        }
        .ub-nav-contact span {
          font-size: 12px;
          line-height: 1;
          transition: transform 0.22s ease;
        }
        .ub-nav-contact:hover span {
          transform: translate(1.5px, -1.5px);
        }
        .ub-menu-toggle {
          display: none;
          width: 38px;
          height: 38px;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.04);
          color: #ffffff;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .ub-menu-toggle:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.35);
        }
        .ub-menu-line {
          width: 15px;
          height: 1.5px;
          background: #ffffff;
          transition: transform 0.25s ease;
        }
        .ub-menu-toggle[aria-expanded="true"] .ub-menu-line:nth-child(1) {
          transform: translateY(3.25px) rotate(45deg);
        }
        .ub-menu-toggle[aria-expanded="true"] .ub-menu-line:nth-child(2) {
          transform: translateY(-3.25px) rotate(-45deg);
        }
        .ub-mobile-drawer {
          display: none;
          position: fixed;
          z-index: 999;
          inset: 64px 0 0 0;
          padding: 28px clamp(20px, 6vw, 36px) 36px;
          color: #ffffff;
          background: rgba(10, 10, 12, 0.94);
          -webkit-backdrop-filter: blur(28px) saturate(160%);
          backdrop-filter: blur(28px) saturate(160%);
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          flex-direction: column;
          justify-content: space-between;
          opacity: 0;
          transform: translateY(-8px);
          pointer-events: none;
          transition: opacity 0.28s ease, transform 0.28s ease;
        }
        .ub-mobile-drawer.is-open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .ub-mobile-links {
          display: flex;
          flex-direction: column;
        }
        .ub-mobile-link {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          padding: 18px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 32px;
          font-weight: 600;
          line-height: 1.1;
          color: rgba(255, 255, 255, 0.55);
          transition: color 0.2s ease;
        }
        .ub-mobile-link small {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          opacity: 0.5;
        }
        .ub-mobile-link:hover,
        .ub-mobile-link[aria-current="page"] {
          color: #ffffff;
        }
        .ub-mobile-contact {
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 999px;
          background: #ffffff;
          color: #0a0a0c;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.04em;
        }
        @media (max-width: 768px) {
          .ub-navbar {
            height: 64px;
            padding: 0 20px;
          }
          .ub-nav-links,
          .ub-nav-contact {
            display: none;
          }
          .ub-menu-toggle {
            display: inline-flex;
          }
          .ub-mobile-drawer {
            display: flex;
          }
        }
      `}</style>

      <header className={`ub-navbar${scrolled ? " is-scrolled" : ""}`}>
        <a className="ub-nav-brand" href="/" aria-label="Bharat home">
          Bharat<small>®</small>
        </a>

        
        <div className="ub-nav-actions">
          <a
            className="ub-nav-contact"
            href="/contact"
            aria-current={currentPage === "contact" ? "page" : undefined}
          >
            Let&apos;s Talk <span>↗</span>
          </a>

          <button
            type="button"
            className="ub-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="ub-mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="ub-menu-line" />
            <span className="ub-menu-line" />
          </button>
        </div>
      </header>

      <nav
        id="ub-mobile-menu"
        className={`ub-mobile-drawer${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        

        <a
          className="ub-mobile-contact"
          href="/contact"
          aria-current={currentPage === "contact" ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s Talk <span>↗</span>
        </a>
      </nav>
    </>
  );
}