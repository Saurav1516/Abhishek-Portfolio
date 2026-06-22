import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const steps = [
  {
    num: "01",
    title: "Research",
    desc: "Understanding user needs, pain points, and business goals through interviews, surveys, and competitive analysis.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="18" r="10" stroke="#8EB69B" strokeWidth="1.8" />
        <path
          d="M26 26l6 6"
          stroke="#8EB69B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M14 18h8M18 14v8"
          stroke="#8EB69B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Wireframing",
    desc: "Mapping out user flows and structural layouts to define the experience before any visual design begins.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="6"
          y="6"
          width="28"
          height="28"
          rx="3"
          stroke="#8EB69B"
          strokeWidth="1.8"
        />
        <rect x="11" y="11" width="10" height="7" rx="1.5" fill="#235347" />
        <rect x="11" y="22" width="18" height="2.5" rx="1.25" fill="#163832" />
        <rect x="11" y="27" width="12" height="2.5" rx="1.25" fill="#163832" />
        <rect x="24" y="11" width="5" height="7" rx="1.5" fill="#163832" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "UI Design",
    desc: "Crafting pixel-perfect, visually engaging interfaces with a strong design system and consistent language.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="10" height="10" rx="5" fill="#235347" />
        <rect x="22" y="8" width="10" height="10" rx="2" fill="#163832" />
        <rect x="8" y="22" width="10" height="10" rx="2" fill="#163832" />
        <rect x="22" y="22" width="10" height="10" rx="5" fill="#235347" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Prototyping",
    desc: "Building interactive, clickable prototypes in Figma to simulate the real experience before development.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="10"
          y="6"
          width="14"
          height="22"
          rx="3"
          stroke="#8EB69B"
          strokeWidth="1.8"
        />
        <circle cx="17" cy="31" r="2" fill="#8EB69B" />
        <path
          d="M28 14l4 4-4 4"
          stroke="#8EB69B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 18h8"
          stroke="#8EB69B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Testing & Improvement",
    desc: "Validating designs through user testing, collecting feedback, and iterating until the experience is right.",
    icon: (
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M10 20c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10"
          stroke="#8EB69B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M14 26l4-4 3 3 5-6"
          stroke="#8EB69B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 20h4"
          stroke="#8EB69B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".process__header > *", {
        scrollTrigger: { trigger: ".process__header", start: "top 88%" },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
      });
      gsap.from(".proc-step", {
        scrollTrigger: { trigger: ".process__track", start: "top 82%" },
        x: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Animate the connector line
      gsap.from(".process__connector", {
        scrollTrigger: { trigger: ".process__track", start: "top 80%" },
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        ease: "power2.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="process" id="process" ref={sectionRef}>
      <div className="process__inner">
        <div className="process__header">
          <p className="process__label">How I Work</p>
          <h2 className="process__heading">
            My Design <span className="process__heading-accent">Process</span>
          </h2>
          <p className="process__sub">
            A structured yet flexible approach that puts users at the center of
            every decision.
          </p>
        </div>

        <div className="process__track-wrap">
          <div className="process__connector" aria-hidden="true" />
          <div className="process__track" ref={trackRef}>
            {steps.map((step, i) => (
              <div key={step.num} className="proc-step">
                <div className="proc-step__node">
                  <span className="proc-step__num">{step.num}</span>
                </div>
                <div className="proc-step__card">
                  <div className="proc-step__icon">{step.icon}</div>
                  <h3 className="proc-step__title">{step.title}</h3>
                  <p className="proc-step__desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .process {
          padding: 120px 0;
          background: var(--surface);
          position: relative;
          overflow: hidden;
        }
        .process::before, .process::after {
          content: '';
          position: absolute;
          left: 0; width: 100%; height: 1px;
          background: linear-gradient(90deg, transparent, var(--green-mid), transparent);
        }
        .process::before { top: 0; }
        .process::after { bottom: 0; }
        .process__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
        }
        .process__header { margin-bottom: 64px; }
        .process__label {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 14px;
        }
        .process__heading {
          font-family: 'Inter', sans-serif;
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          line-height: 1.1;
          margin-bottom: 14px;
        }
        .process__heading-accent { color: var(--green-sage); }
        .process__sub {
          font-size: 15px;
          color: var(--text-muted);
          max-width: 420px;
        }

        /* Track */
        .process__track-wrap {
          position: relative;
        }
        .process__connector {
          position: absolute;
          top: 26px;
          left: 26px;
          right: 26px;
          height: 1px;
          background: linear-gradient(90deg, var(--green-mid), var(--green-sage), var(--green-mid));
          z-index: 0;
        }
        .process__track {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 16px;
          position: relative;
          z-index: 1;
        }

        .proc-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
        }
        .proc-step__node {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: var(--black);
          border: 2px solid var(--green-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }
        .proc-step__num {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          font-weight: 800;
          color: var(--green-sage);
          letter-spacing: 0.04em;
        }
        .proc-step__card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 22px 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          transition: border-color 0.25s, transform 0.25s;
        }
        .proc-step__card:hover {
          border-color: var(--green-mid);
          transform: translateY(-3px);
        }
        .proc-step__icon {
          width: 40px; height: 40px;
        }
        .proc-step__title {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .proc-step__desc {
          font-size: 12px;
          line-height: 1.65;
          color: var(--text-muted);
        }

        @media (max-width: 960px) {
          .process__track { grid-template-columns: 1fr 1fr; }
          .process__connector { display: none; }
        }
        @media (max-width: 560px) {
          .process__track { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
