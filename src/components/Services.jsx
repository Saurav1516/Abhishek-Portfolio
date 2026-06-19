import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "01",
    title: "UI/UX Design",
    desc: "Designing intuitive and engaging user experiences for web and mobile applications.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="6"
          y="6"
          width="36"
          height="28"
          rx="4"
          stroke="#8EB69B"
          strokeWidth="2"
        />
        <path d="M6 34h36" stroke="#8EB69B" strokeWidth="2" />
        <circle cx="24" cy="40" r="3" fill="#235347" />
        <rect x="14" y="14" width="8" height="6" rx="1.5" fill="#235347" />
        <rect x="26" y="14" width="8" height="6" rx="1.5" fill="#163832" />
        <rect x="14" y="23" width="20" height="3" rx="1.5" fill="#163832" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Website Design",
    desc: "Creating modern, responsive, and visually appealing website designs.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="18" stroke="#8EB69B" strokeWidth="2" />
        <path
          d="M6 24h36M24 6c-4 6-4 26 0 36M24 6c4 6 4 26 0 36"
          stroke="#8EB69B"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Landing Page Design",
    desc: "High-converting landing pages focused on user engagement and business growth.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="8"
          y="8"
          width="32"
          height="32"
          rx="4"
          stroke="#8EB69B"
          strokeWidth="2"
        />
        <path
          d="M16 20h16M16 26h10"
          stroke="#8EB69B"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="16" y="30" width="8" height="4" rx="2" fill="#235347" />
      </svg>
    ),
  },
  {
    id: "04",
    title: "Mobile App Design",
    desc: "User-friendly mobile application interfaces with exceptional usability.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="14"
          y="4"
          width="20"
          height="40"
          rx="5"
          stroke="#8EB69B"
          strokeWidth="2"
        />
        <circle cx="24" cy="38" r="2" fill="#8EB69B" />
        <rect x="19" y="10" width="10" height="18" rx="2" fill="#163832" />
        <path
          d="M19 30h10"
          stroke="#235347"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "05",
    title: "Wireframing & Prototyping",
    desc: "Creating user flows, wireframes, and interactive prototypes using Figma.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="6"
          y="6"
          width="16"
          height="16"
          rx="3"
          stroke="#8EB69B"
          strokeWidth="2"
        />
        <rect
          x="26"
          y="6"
          width="16"
          height="16"
          rx="3"
          stroke="#8EB69B"
          strokeWidth="2"
        />
        <rect
          x="6"
          y="26"
          width="16"
          height="16"
          rx="3"
          stroke="#8EB69B"
          strokeWidth="2"
        />
        <rect
          x="26"
          y="26"
          width="16"
          height="16"
          rx="8"
          fill="#235347"
          stroke="#8EB69B"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "06",
    title: "Graphic Design",
    desc: "Branding, social media creatives, marketing designs, and visual communication assets.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="10" fill="#163832" />
        <circle cx="14" cy="14" r="7" fill="#235347" opacity="0.7" />
        <circle cx="34" cy="14" r="7" fill="#163832" opacity="0.8" />
        <circle cx="24" cy="34" r="7" fill="#235347" opacity="0.6" />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Header ── */
      gsap.from(".s-eyebrow", {
        scrollTrigger: { trigger: ".s-header", start: "top 88%" },
        y: 16,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
      });
      gsap.from(".s-title", {
        scrollTrigger: { trigger: ".s-header", start: "top 88%" },
        y: 32,
        opacity: 0,
        duration: 0.7,
        delay: 0.1,
        ease: "power3.out",
      });
      gsap.from(".s-subtitle", {
        scrollTrigger: { trigger: ".s-header", start: "top 88%" },
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: "power3.out",
      });

      /* ── Cards stagger ── */
      gsap.from(".s-card", {
        scrollTrigger: { trigger: ".s-grid", start: "top 82%" },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: { each: 0.07, from: "start" },
        ease: "power3.out",
      });

      /* ── Per-card interactions ── */
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const glow = card.querySelector(".s-glow");
        const arrow = card.querySelector(".s-arrow-icon");

        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          gsap.to(glow, {
            x: e.clientX - r.left - 110,
            y: e.clientY - r.top - 110,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
          });
        });
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { y: -5, duration: 0.3, ease: "power2.out" });
          gsap.to(arrow, { x: 3, y: -3, duration: 0.25, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(glow, { opacity: 0, duration: 0.4 });
          gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out" });
          gsap.to(arrow, { x: 0, y: 0, duration: 0.3, ease: "power2.out" });
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="s-section" id="services" ref={sectionRef}>
      <div className="s-inner">
        {/* Header */}
        <div className="s-header">
          <p className="s-eyebrow">What I Do</p>
          <h2 className="s-title">
            Services &amp; <span className="s-accent">Expertise</span>
          </h2>
          <p className="s-subtitle">
            End-to-end design solutions — from concept to pixel-perfect
            delivery.
          </p>
        </div>

        {/* Grid — 3 rows of 3 equal cards, no spanning */}
        <div className="s-grid">
          {services.map((s, i) => (
            <div
              key={s.id}
              className="s-card"
              ref={(el) => (cardsRef.current[i] = el)}
            >
              <div className="s-glow" aria-hidden="true" />

              <div className="s-card-top">
                <div className="s-icon">{s.icon}</div>
                <span className="s-id">{s.id}</span>
              </div>

              <div className="s-card-mid">
                <h3 className="s-card-title">{s.title}</h3>
                <p className="s-card-desc">{s.desc}</p>
              </div>

              <div className="s-card-footer">
                <span className="s-learn">Learn More</span>
                <div className="s-arrow-btn">
                  <svg
                    className="s-arrow-icon"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M2.5 12.5L12.5 2.5M12.5 2.5H5.5M12.5 2.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .s-section {
          padding: 110px 0 130px;
          position: relative;
        }
        .s-inner {
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 28px;
        }

        /* ── Header ── */
        .s-header {
          margin-bottom: 48px;
        }
        .s-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 12px;
        }
        .s-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.08;
          color: var(--text-primary);
          margin-bottom: 12px;
        }
        .s-accent { color: var(--green-sage); }
        .s-subtitle {
          font-size: 15px;
          line-height: 1.65;
          color: var(--text-muted);
          max-width: 400px;
        }

        /* ── Grid — 3 equal columns, 2 rows ── */
        .s-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }

        /* ── Card ── */
        .s-card {
          position: relative;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 26px 26px 22px;
          display: flex;
          flex-direction: column;
          min-height: 260px;
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.3s, box-shadow 0.3s;
          will-change: transform;
        }
        .s-card:hover {
          border-color: rgba(142,182,155,0.4);
          box-shadow: 0 20px 48px rgba(0,0,0,0.28);
        }

        /* glow blob */
        .s-glow {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(35,83,71,0.3) 0%, transparent 68%);
          pointer-events: none;
          opacity: 0;
          filter: blur(28px);
          top: 0; left: 0;
        }

        /* top row */
        .s-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .s-icon {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
        }
        .s-id {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.2);
        }

        /* mid */
        .s-card-mid {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .s-card-title {
          font-family: 'Inter', sans-serif;
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.2;
          color: var(--text-primary);
        }
        .s-card-desc {
          font-size: 13px;
          line-height: 1.65;
          color: var(--text-muted);
        }

        /* footer */
        .s-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 20px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
        }
        .s-learn {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.22);
          transition: color 0.25s;
        }
        .s-card:hover .s-learn {
          color: var(--green-sage);
        }
        .s-arrow-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.25);
          flex-shrink: 0;
          transition: color 0.25s, border-color 0.25s, background 0.25s;
        }
        .s-card:hover .s-arrow-btn {
          color: var(--green-sage);
          border-color: var(--green-sage);
          background: rgba(142,182,155,0.08);
        }

        /* ── Tablet ── */
        @media (max-width: 860px) {
          .s-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        /* ── Mobile ── */
        @media (max-width: 540px) {
          .s-section { padding: 72px 0 88px; }
          .s-inner { padding: 0 16px; }
          .s-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .s-card {
            min-height: unset;
            padding: 20px 20px 16px;
            border-radius: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .s-card { transition: border-color 0.2s !important; }
          .s-card:hover { transform: none !important; }
        }
      `}</style>
    </section>
  );
}
