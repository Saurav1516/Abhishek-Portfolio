import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const qualities = [
  { icon: "◈", label: "Keen Eye for Detail" },
  { icon: "◎", label: "Team Player" },
  { icon: "◐", label: "Creative Thinker" },
  { icon: "◉", label: "Problem Solver" },
  { icon: "◍", label: "User-Centric Approach" },
];

const tools = [
  "Figma",
  "Photoshop",
  "Illustrator",
  "After Effects",
  "Premiere Pro",
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about__label", {
        scrollTrigger: { trigger: ".about__label", start: "top 88%" },
        y: 20,
        opacity: 0,
        duration: 0.6,
      });
      gsap.from(".about__heading", {
        scrollTrigger: { trigger: ".about__heading", start: "top 88%" },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap.from(".about__body p", {
        scrollTrigger: { trigger: ".about__body", start: "top 85%" },
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
      });
      gsap.from(".about__quality", {
        scrollTrigger: { trigger: ".about__qualities", start: "top 85%" },
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      });
      gsap.from(".about__tool-chip", {
        scrollTrigger: { trigger: ".about__tools", start: "top 88%" },
        scale: 0.85,
        opacity: 0,
        duration: 0.4,
        stagger: 0.07,
        ease: "back.out(1.4)",
      });
      gsap.from(".about__card", {
        scrollTrigger: { trigger: ".about__cards", start: "top 85%" },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about__inner">
        <div className="about__left">
          <p className="about__label">About Me</p>
          <h2 className="about__heading">
            Designing with
            <br />
            <span className="about__heading-green">Purpose</span> &amp; Passion
          </h2>
          <div className="about__body">
            <p>
              As an emerging UI/UX Designer and Graphics Designer, I bring a
              fresh blend of creativity and analytical thinking to the design
              table. Possessing a foundational knowledge of design principles
              and a keen eye for detail, I am committed to crafting intuitive
              and engaging interfaces.
            </p>
            <p>
              My passion lies in understanding user needs and translating them
              into seamless digital experiences. Eager to learn and grow within
              this dynamic field, I am on a constant quest to absorb new trends
              and technologies, aiming to contribute meaningfully to projects
              that enhance user satisfaction and interaction.
            </p>
          </div>

          <div className="about__tools" aria-label="Design tools">
            {tools.map((t) => (
              <span key={t} className="about__tool-chip">
                {t}
              </span>
            ))}
          </div>

          <div className="about__qualities">
            {qualities.map((q) => (
              <div key={q.label} className="about__quality">
                <span className="about__quality-icon">{q.icon}</span>
                <span className="about__quality-text">{q.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about__right">
          <div className="about__cards">
            <div className="about__card about__card--exp">
              <span className="about__card-num">1+</span>
              <span className="about__card-label">Years of Experience</span>
              <div className="about__card-line" />
            </div>

            <div className="about__card about__card--edu">
              <div className="about__edu-item">
                <span className="about__edu-school">Arena Animation</span>
                <span className="about__edu-course">
                  Advanced VFX &amp; Digital Graphic Animation
                </span>
              </div>
              <div className="about__edu-divider" />
              <div className="about__edu-item">
                <span className="about__edu-school">Dice Academy</span>
                <span className="about__edu-course">
                  UI/UX Design Certification
                </span>
              </div>
              <span className="about__card-tag">Education</span>
            </div>

            <div className="about__card about__card--quote">
              <span className="about__quote-mark">"</span>
              <p className="about__quote-text">
                Good design is not just how it looks — it's how it works and
                feels.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about {
          padding: 120px 0;
          position: relative;
        }
        .about::before {
          content: '';
          position: absolute;
          left: 0; top: 0;
          width: 100%; height: 1px;
          background: linear-gradient(90deg, transparent, var(--green-mid), transparent);
        }
        .about__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        .about__label {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 20px;
        }
        .about__heading {
          font-family: 'Inter', sans-serif;
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          margin-bottom: 28px;
        }
        .about__heading-green {
          color: var(--green-sage);
        }
        .about__body {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 32px;
        }
        .about__body p {
          font-size: 15px;
          line-height: 1.75;
          color: var(--text-muted);
        }
        .about__tools {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
        }
        .about__tool-chip {
          padding: 6px 14px;
          font-size: 12px;
          font-weight: 500;
          background: var(--surface);
          border: 1px solid var(--green-deep);
          border-radius: 100px;
          color: var(--green-sage);
          letter-spacing: 0.02em;
        }
        .about__qualities {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .about__quality {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .about__quality-icon {
          font-size: 16px;
          color: var(--green-sage);
          width: 24px;
          text-align: center;
          flex-shrink: 0;
        }
        .about__quality-text {
          font-size: 14px;
          color: var(--text-muted);
        }

        /* Right: cards */
        .about__cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .about__card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 28px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.25s;
        }
        .about__card:hover {
          border-color: var(--green-mid);
        }
        .about__card--exp {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .about__card-num {
          font-family: 'Inter', sans-serif;
          font-size: 56px;
          font-weight: 800;
          color: var(--green-sage);
          letter-spacing: -0.04em;
          line-height: 1;
        }
        .about__card-label {
          font-size: 13px;
          color: var(--text-muted);
          letter-spacing: 0.02em;
        }
        .about__card-line {
          position: absolute;
          bottom: 0; left: 0;
          width: 40%; height: 2px;
          background: linear-gradient(90deg, var(--green-mid), transparent);
        }
        .about__card--edu {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .about__edu-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .about__edu-school {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .about__edu-course {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
        }
        .about__edu-divider {
          width: 100%; height: 1px;
          background: var(--border);
        }
        .about__card-tag {
          position: absolute;
          top: 16px; right: 16px;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--green-sage);
          background: var(--green-deep);
          padding: 4px 10px;
          border-radius: 100px;
        }
        .about__card--quote {
          background: var(--green-deep);
          border-color: var(--green-mid);
        }
        .about__quote-mark {
          font-family: 'Inter', sans-serif;
          font-size: 60px;
          line-height: 0.8;
          color: var(--green-sage);
          display: block;
          margin-bottom: 8px;
        }
        .about__quote-text {
          font-size: 15px;
          line-height: 1.6;
          color: var(--green-mint);
          font-style: italic;
        }

        @media (max-width: 860px) {
          .about__inner { grid-template-columns: 1fr; gap: 48px; }
        }
      `}</style>
    </section>
  );
}
