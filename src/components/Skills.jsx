import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    id: "design-tools",
    label: "Design Tools",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z"
          stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    skills: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects", "Adobe Premiere Pro"],
  },
  {
    id: "ui-ux",
    label: "UI/UX Design",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="3" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 8h3M6 11h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="14" cy="8" r="1.5" fill="currentColor"/>
      </svg>
    ),
    skills: ["User Interface Design", "User Experience Design", "Wireframing", "User Flow Creation", "Prototyping", "Design Systems"],
  },
  {
    id: "web-design",
    label: "Web Design",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M2 10h16M10 2c-3 3-3 11 0 16M10 2c3 3 3 11 0 16" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    skills: ["Responsive Website Design", "Landing Page Design", "Dashboard Design", "E-commerce Design", "Mobile-First Design"],
  },
  {
    id: "mobile",
    label: "Mobile App Design",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="5" y="1" width="10" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="10" cy="16" r="1" fill="currentColor"/>
      </svg>
    ),
    skills: ["Android App Design", "iOS App Design", "App Wireframes", "Interactive Prototypes"],
  },
  {
    id: "motion",
    label: "Motion & Animation",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 4l12 6-12 6V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    skills: ["Motion Graphics", "UI Animation", "Advanced VFX", "Digital Graphic Animation", "After Effects Animation"],
  },
  {
    id: "soft",
    label: "Soft Skills",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    skills: ["Keen Eye for Detail", "Creative Problem Solving", "Team Collaboration", "Client Communication", "Time Management"],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState("design-tools");

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Header */
      gsap.from(".sk-eyebrow", {
        scrollTrigger: { trigger: ".sk-header", start: "top 88%" },
        y: 16, opacity: 0, duration: 0.55, ease: "power3.out",
      });
      gsap.from(".sk-title", {
        scrollTrigger: { trigger: ".sk-header", start: "top 88%" },
        y: 32, opacity: 0, duration: 0.7, delay: 0.1, ease: "power3.out",
      });
      gsap.from(".sk-subtitle", {
        scrollTrigger: { trigger: ".sk-header", start: "top 88%" },
        y: 18, opacity: 0, duration: 0.6, delay: 0.2, ease: "power3.out",
      });

      /* Tab strip */
      gsap.from(".sk-tab", {
        scrollTrigger: { trigger: ".sk-tabs", start: "top 88%" },
        y: 20, opacity: 0, duration: 0.5,
        stagger: 0.06, delay: 0.15, ease: "power3.out",
      });

      /* Skill pills initial reveal */
      gsap.from(".sk-pill", {
        scrollTrigger: { trigger: ".sk-panel", start: "top 85%" },
        y: 24, opacity: 0, duration: 0.5,
        stagger: 0.04, ease: "power3.out",
      });

      /* Marquee rows */
      gsap.from(".sk-marquee-track", {
        scrollTrigger: { trigger: ".sk-marquee", start: "top 90%" },
        opacity: 0, duration: 0.7, ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* Animate pills whenever tab changes */
  const handleTab = (id) => {
    setActiveTab(id);
    setTimeout(() => {
      gsap.from(".sk-pill", {
        y: 16, opacity: 0, duration: 0.4,
        stagger: 0.04, ease: "power3.out",
      });
    }, 10);
  };

  const active = categories.find((c) => c.id === activeTab);

  /* All skills flat for the marquee */
  const allSkills = categories.flatMap((c) => c.skills);
  const marqueeSet = [...allSkills, ...allSkills]; // duplicate for seamless loop

  return (
    <section className="sk-section" id="skills" ref={sectionRef}>
      <div className="sk-inner">

        {/* Header */}
        <div className="sk-header">
          <p className="sk-eyebrow">What I Know</p>
          <h2 className="sk-title">
            Skills &amp; <span className="sk-accent">Expertise</span>
          </h2>
          <p className="sk-subtitle">
            A toolkit refined across design disciplines — from pixels to prototypes.
          </p>
        </div>

        {/* Tab strip */}
        <div className="sk-tabs" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeTab === cat.id}
              className={`sk-tab ${activeTab === cat.id ? "sk-tab--active" : ""}`}
              onClick={() => handleTab(cat.id)}
            >
              <span className="sk-tab-icon">{cat.icon}</span>
              <span className="sk-tab-label">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Active panel */}
        <div className="sk-panel" role="tabpanel">
          <div className="sk-panel-header">
            <span className="sk-panel-icon">{active.icon}</span>
            <h3 className="sk-panel-title">{active.label}</h3>
            <span className="sk-panel-count">{active.skills.length} skills</span>
          </div>
          <div className="sk-pills">
            {active.skills.map((skill) => (
              <div key={skill} className="sk-pill">
                <span className="sk-pill-dot" />
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Marquee — all skills scrolling */}
        <div className="sk-marquee" aria-hidden="true">
          <div className="sk-marquee-track sk-marquee-track--fwd">
            {marqueeSet.map((s, i) => (
              <span key={i} className="sk-marquee-item">{s}</span>
            ))}
          </div>
          <div className="sk-marquee-track sk-marquee-track--rev">
            {[...marqueeSet].reverse().map((s, i) => (
              <span key={i} className="sk-marquee-item">{s}</span>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        /* ── Section ── */
        .sk-section {
          padding: 110px 0 130px;
          position: relative;
          overflow: hidden;
        }
        .sk-inner {
          max-width: 1160px;
          margin: 0 auto;
          padding: 0 28px;
        }

        /* ── Header ── */
        .sk-header { margin-bottom: 48px; }
        .sk-eyebrow {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 12px;
        }
        .sk-title {
          font-family: 'Inter', sans-serif;
          font-size: clamp(32px, 4vw, 52px);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.08;
          color: var(--text-primary);
          margin-bottom: 12px;
        }
        .sk-accent { color: var(--green-sage); }
        .sk-subtitle {
          font-size: 15px;
          line-height: 1.65;
          color: var(--text-muted);
          max-width: 400px;
        }

        /* ── Tabs ── */
        .sk-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }
        .sk-tab {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 18px;
          font-family: inherit;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 100px;
          cursor: pointer;
          transition: color .2s, border-color .2s, background .2s;
          white-space: nowrap;
          /* bottom-to-top fill system */
          position: relative;
          overflow: hidden;
          z-index: 0;
        }
        .sk-tab::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: var(--green-mid, rgba(35,83,71,0.35));
          transform: translateY(100%);
          transition: transform .32s cubic-bezier(.4,0,.2,1);
          z-index: -1;
        }
        .sk-tab:hover::after  { transform: translateY(0); }
        .sk-tab:hover         { color: var(--green-sage); border-color: var(--green-mid); }
        .sk-tab--active {
          color: var(--green-sage) !important;
          border-color: var(--green-sage) !important;
          background: rgba(35,83,71,0.22) !important;
        }
        .sk-tab--active::after { transform: translateY(0) !important; }
        .sk-tab-icon {
          display: flex;
          align-items: center;
          color: inherit;
          flex-shrink: 0;
        }
        .sk-tab-label { position: relative; z-index: 1; }

        /* ── Panel ── */
        .sk-panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 32px;
          margin-bottom: 32px;
          min-height: 200px;
        }
        .sk-panel-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border);
        }
        .sk-panel-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(35,83,71,0.2);
          color: var(--green-sage);
          flex-shrink: 0;
        }
        .sk-panel-title {
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          flex: 1;
        }
        .sk-panel-count {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--green-sage);
          background: rgba(35,83,71,0.15);
          padding: 4px 12px;
          border-radius: 100px;
        }

        /* Skill pills */
        .sk-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .sk-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          transition: border-color .25s, background .25s, color .25s;
          cursor: default;
          /* bottom-to-top fill */
          position: relative;
          overflow: hidden;
          z-index: 0;
        }
        .sk-pill::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: rgba(35,83,71,0.2);
          transform: translateY(100%);
          transition: transform .3s cubic-bezier(.4,0,.2,1);
          z-index: -1;
        }
        .sk-pill:hover::after { transform: translateY(0); }
        .sk-pill:hover {
          border-color: rgba(142,182,155,0.5);
          color: var(--green-sage);
        }
        .sk-pill-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green-sage);
          flex-shrink: 0;
          opacity: 0.7;
        }

        /* ── Marquee ── */
        .sk-marquee {
          display: flex;
          flex-direction: column;
          gap: 10px;
          overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
        }
        .sk-marquee-track {
          display: flex;
          gap: 12px;
          width: max-content;
        }
        .sk-marquee-track--fwd {
          animation: marquee-fwd 35s linear infinite;
        }
        .sk-marquee-track--rev {
          animation: marquee-rev 30s linear infinite;
        }
        @keyframes marquee-fwd {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-rev {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .sk-marquee-track:hover { animation-play-state: paused; }
        .sk-marquee-item {
          display: inline-flex;
          align-items: center;
          padding: 8px 18px;
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
          background: var(--surface);
          white-space: nowrap;
          letter-spacing: -0.01em;
          flex-shrink: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .sk-section { padding: 80px 0 96px; }
          .sk-inner { padding: 0 18px; }
          .sk-panel { padding: 22px 18px; }
          .sk-panel-header { gap: 10px; margin-bottom: 18px; padding-bottom: 16px; }
          .sk-panel-title { font-size: 16px; }
          .sk-tab { padding: 8px 14px; font-size: 12.5px; }
          .sk-tab-icon { display: none; }
          .sk-pill { padding: 9px 16px; font-size: 13px; }
        }
        @media (max-width: 480px) {
          .sk-tabs { gap: 6px; }
          .sk-tab { padding: 7px 12px; font-size: 12px; }
          .sk-pills { gap: 8px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .sk-marquee-track { animation: none; }
          .sk-tab::after, .sk-pill::after { transition: none; }
        }
      `}</style>
    </section>
  );
}