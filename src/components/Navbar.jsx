import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "Home", id: "hero" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Skills", id: "skills" },
  { label: "Work", id: "work" },
  { label: "Process", id: "process" },
  { label: "Testimonials", id: "testimonials" },
];

const NAV_OFFSET = 68; // matches navbar height

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].id);
  const tickingRef = useRef(false);

  /* --- scroll shadow --- */
  useEffect(() => {
    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        tickingRef.current = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* --- scrollspy --- */
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  /* --- lock body scroll on mobile menu --- */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`nb ${scrolled ? "nb--scrolled" : ""}`}>
        <div className="nb__inner">
          {/* Brand */}
          <a
            href="#home"
            className="nb__brand"
            onClick={scrollToSection("home")}
          >
            <span className="nb__brand-name">Abhishek</span>
            <span className="nb__brand-role">UI / UX Designer</span>
          </a>

          {/* Desktop pill nav */}
          <nav className="nb__center" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={scrollToSection(item.id)}
                className={`nb__link ${activeId === item.id ? "is-active" : ""}`}
                aria-current={activeId === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="nb__cta">
            <a
              href="#contact"
              className="nb__cta-link"
              onClick={scrollToSection("contact")}
            >
              Say hello ↗
            </a>
            <a
              href="#contact"
              className="nb__cta-btn"
              onClick={scrollToSection("contact")}
            >
              Hire me
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className={`nb__burger ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      <nav
        className={`nb__drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={scrollToSection(item.id)}
            className={`nb__drawer-link ${activeId === item.id ? "is-active" : ""}`}
          >
            <span className="dot" />
            {item.label}
          </a>
        ))}
        <div className="nb__drawer-footer">
          <a
            href="#contact"
            className="nb__drawer-btn"
            onClick={scrollToSection("contact")}
          >
            Get in touch
          </a>
        </div>
      </nav>

      <style>{`
        /* ── Base ── */
        .nb {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 999;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: background 0.35s ease, border-color 0.35s ease,
                      backdrop-filter 0.35s ease;
        }
        .nb--scrolled {
          background: rgba(8, 14, 14, 0.82);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(142, 182, 155, 0.12);
        }

        /* ── Inner layout ── */
        .nb__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 28px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* ── Brand ── */
        .nb__brand {
          display: flex;
          flex-direction: column;
          gap: 2px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .nb__brand-name {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #DAF1DE;
          line-height: 1;
        }
        .nb__brand-role {
          font-family: 'Inter', sans-serif;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #8EB69B;
          line-height: 1;
        }

        /* ── Desktop pill nav ── */
        .nb__center {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(142, 182, 155, 0.1);
          border-radius: 100px;
          padding: 6px 8px;
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .nb__link {
          position: relative;
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(218, 241, 222, 0.5);
          text-decoration: none;
          padding: 6px 14px;
          border-radius: 100px;
          white-space: nowrap;
          transition: color 0.22s ease, background 0.22s ease;
        }
        .nb__link:hover {
          color: rgba(218, 241, 222, 0.85);
          background: rgba(142, 182, 155, 0.08);
        }
        .nb__link.is-active {
          color: #DAF1DE;
          background: rgba(142, 182, 155, 0.15);
        }
        /* dot indicator for active item */
        .nb__link.is-active::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 8px;
          transform: translateY(-50%);
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #8EB69B;
        }

        /* ── Desktop CTA ── */
        .nb__cta {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
        }
        .nb__cta-link {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(218, 241, 222, 0.5);
          text-decoration: none;
          transition: color 0.22s ease;
        }
        .nb__cta-link:hover { color: #DAF1DE; }
        .nb__cta-btn {
          font-family: 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #0a0f0f;
          background: #8EB69B;
          border: none;
          padding: 8px 18px;
          border-radius: 100px;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          transition: background 0.22s ease, transform 0.15s ease;
        }
        .nb__cta-btn:hover {
          background: #DAF1DE;
          transform: translateY(-1px);
        }

        /* ── Burger ── */
        .nb__burger {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 36px;
          height: 36px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(142, 182, 155, 0.15);
          border-radius: 10px;
          cursor: pointer;
          padding: 0 9px;
          flex-shrink: 0;
        }
        .nb__burger span {
          display: block;
          height: 1.5px;
          width: 100%;
          background: #DAF1DE;
          border-radius: 2px;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .nb__burger.is-open span:first-child {
          transform: translateY(3.5px) rotate(45deg);
        }
        .nb__burger.is-open span:last-child {
          transform: translateY(-3.5px) rotate(-45deg);
        }

        /* ── Mobile drawer ── */
        .nb__drawer {
          position: fixed;
          top: 68px; left: 0; right: 0; bottom: 0;
          background: rgba(8, 14, 14, 0.97);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          display: flex;
          flex-direction: column;
          padding: 32px 28px;
          gap: 4px;
          transform: translateY(-12px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease, transform 0.3s ease;
          z-index: 998;
        }
        .nb__drawer.is-open {
          opacity: 1;
          transform: translateY(0);
          pointer-events: all;
        }
        .nb__drawer-link {
          font-family: 'Inter', sans-serif;
          font-size: 22px;
          font-weight: 300;
          letter-spacing: -0.01em;
          color: rgba(218, 241, 222, 0.4);
          text-decoration: none;
          padding: 12px 0;
          border-bottom: 1px solid rgba(142, 182, 155, 0.07);
          display: flex;
          align-items: center;
          gap: 10px;
          transition: color 0.22s ease, padding-left 0.22s ease;
        }
        .nb__drawer-link:hover {
          color: #DAF1DE;
          padding-left: 8px;
        }
        .nb__drawer-link.is-active {
          color: #8EB69B;
          padding-left: 8px;
        }
        .nb__drawer-link .dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #8EB69B;
          opacity: 0;
          flex-shrink: 0;
          transition: opacity 0.22s ease;
        }
        .nb__drawer-link.is-active .dot {
          opacity: 1;
        }
        .nb__drawer-footer {
          margin-top: auto;
          padding-top: 20px;
        }
        .nb__drawer-btn {
          display: block;
          width: 100%;
          text-align: center;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #0a0f0f;
          background: #8EB69B;
          border: none;
          padding: 14px;
          border-radius: 14px;
          cursor: pointer;
          text-decoration: none;
          transition: background 0.22s ease;
        }
        .nb__drawer-btn:hover { background: #DAF1DE; }

        /* ── Responsive breakpoint ── */
        @media (max-width: 900px) {
          .nb__center { display: none; }
          .nb__cta    { display: none; }
          .nb__burger { display: flex; }
        }

        /* ── Reduced motion ── */
        @media (prefers-reduced-motion: reduce) {
          .nb, .nb__link, .nb__cta-btn, .nb__burger span,
          .nb__drawer, .nb__drawer-link {
            transition: none;
          }
        }
      `}</style>
    </>
  );
}
