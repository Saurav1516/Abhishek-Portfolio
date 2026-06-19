import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";


const filters = ["All", "Website", "Mobile App", "Landing Page", "Graphic"];

const projects = [
  {
    id: 1,
    title: "E-Commerce Website Redesign",
    category: "Website",
    tags: ["UI/UX", "Figma", "Web"],
    desc: "Full redesign of an e-commerce platform focusing on conversion and usability.",
    accent: "#235347",
    shape: "circle",
  },
  {
    id: 2,
    title: "Food Delivery App UI",
    category: "Mobile App",
    tags: ["Mobile UI", "Figma"],
    desc: "Clean and intuitive mobile interface for a food delivery service.",
    accent: "#163832",
    shape: "triangle",
  },
  {
    id: 3,
    title: "SaaS Product Landing Page",
    category: "Landing Page",
    tags: ["Landing Page", "Conversion"],
    desc: "High-converting landing page with strong visual hierarchy and CTAs.",
    accent: "#0B2B26",
    shape: "square",
  },
  {
    id: 4,
    title: "Brand Identity System",
    category: "Graphic",
    tags: ["Branding", "Illustrator"],
    desc: "Complete brand identity including logo, palette, typography and guidelines.",
    accent: "#051F20",
    shape: "circle",
  },
  {
    id: 5,
    title: "Healthcare Mobile App",
    category: "Mobile App",
    tags: ["Mobile UI", "UX Research"],
    desc: "Patient-first design for a healthcare appointment and tracking app.",
    accent: "#235347",
    shape: "square",
  },
  {
    id: 6,
    title: "Agency Portfolio Website",
    category: "Website",
    tags: ["Web Design", "Figma"],
    desc: "Modern portfolio site for a creative agency with editorial-style layouts.",
    accent: "#163832",
    shape: "triangle",
  },
];

function ProjectCard({ project }) {
  return (
    <div className="proj-card">
      <div className="proj-card__thumb" style={{ background: project.accent }}>
        <ProjectShape shape={project.shape} />
        <span className="proj-card__cat">{project.category}</span>
      </div>
      <div className="proj-card__body">
        <div className="proj-card__tags">
          {project.tags.map((t) => (
            <span key={t} className="proj-card__tag">{t}</span>
          ))}
        </div>
        <h3 className="proj-card__title">{project.title}</h3>
        <p className="proj-card__desc">{project.desc}</p>
        <button className="proj-card__cta">
          View Case Study
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 11.5L11.5 2.5M11.5 2.5H5.5M11.5 2.5V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function ProjectShape({ shape }) {
  if (shape === "circle") return (
    <div className="proj-shape proj-shape--circle" />
  );
  if (shape === "triangle") return (
    <div className="proj-shape proj-shape--triangle" />
  );
  return <div className="proj-shape proj-shape--square" />;
}

export default function Work() {
  const [active, setActive] = useState("All");
  const sectionRef = useRef(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".work__header > *", {
        scrollTrigger: { trigger: ".work__header", start: "top 88%" },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo(".proj-card",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.09, ease: "power3.out" }
    );
  }, [active]);

  return (
    <section className="work" id="work" ref={sectionRef}>
      <div className="work__inner">
        <div className="work__header">
          <p className="work__label">Portfolio</p>
          <h2 className="work__heading">
            Selected <span className="work__heading-accent">Projects</span>
          </h2>
          <p className="work__sub">
            A curated showcase of design work across web, mobile, and branding.
          </p>
        </div>

        <div className="work__filters">
          {filters.map((f) => (
            <button
              key={f}
              className={`work__filter ${active === f ? "work__filter--active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="work__grid">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>

      <style>{`
        .work {
          padding: 120px 0;
          position: relative;
        }
        .work__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
        }
        .work__header { margin-bottom: 40px; }
        .work__label {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 14px;
        }
        .work__heading {
          font-family: 'Inter', sans-serif;
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          line-height: 1.1;
          margin-bottom: 14px;
        }
        .work__heading-accent { color: var(--green-sage); }
        .work__sub {
          font-size: 15px;
          color: var(--text-muted);
        }

        /* Filters */
        .work__filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 40px;
        }
        .work__filter {
          padding: 8px 18px;
          font-size: 13px;
          font-family: 'Inter', sans-serif;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 100px;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s;
        }
        .work__filter:hover {
          border-color: var(--green-sage);
          color: var(--text-primary);
        }
        .work__filter--active {
          background: var(--green-mid);
          border-color: var(--green-mid);
          color: var(--green-mint);
        }

        /* Grid */
        .work__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        /* Card */
        .proj-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          transition: border-color 0.3s, transform 0.3s;
        }
        .proj-card:hover {
          border-color: var(--green-mid);
          transform: translateY(-4px);
        }
        .proj-card__thumb {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .proj-card__cat {
          position: absolute;
          top: 14px; left: 14px;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--green-mint);
          background: rgba(0,0,0,0.4);
          backdrop-filter: blur(8px);
          padding: 4px 10px;
          border-radius: 100px;
          border: 1px solid rgba(142,182,155,0.2);
        }
        .proj-shape {
          opacity: 0.35;
        }
        .proj-shape--circle {
          width: 100px; height: 100px;
          border-radius: 50%;
          border: 2px solid #8EB69B;
          box-shadow: 0 0 40px rgba(142,182,155,0.3);
        }
        .proj-shape--square {
          width: 80px; height: 80px;
          border: 2px solid #8EB69B;
          transform: rotate(15deg);
          box-shadow: 0 0 40px rgba(142,182,155,0.3);
        }
        .proj-shape--triangle {
          width: 0; height: 0;
          border-left: 50px solid transparent;
          border-right: 50px solid transparent;
          border-bottom: 86px solid rgba(142,182,155,0.3);
          filter: drop-shadow(0 0 20px rgba(142,182,155,0.3));
        }
        .proj-card__body {
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .proj-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .proj-card__tag {
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--green-sage);
          border: 1px solid var(--green-deep);
          border-radius: 100px;
          padding: 2px 8px;
          background: var(--green-deep);
        }
        .proj-card__title {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          line-height: 1.3;
        }
        .proj-card__desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .proj-card__cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 500;
          color: var(--green-sage);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          font-family: 'Inter', sans-serif;
          letter-spacing: 0.02em;
          margin-top: 4px;
          transition: gap 0.2s;
        }
        .proj-card__cta:hover { gap: 10px; }

        @media (max-width: 860px) {
          .work__grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .work__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
