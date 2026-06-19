import { useEffect, useRef } from "react";
import { gsap } from "gsap";


const testimonials = [
  {
    quote: "Abhishek consistently delivers high-quality designs with incredible attention to detail and a deep understanding of user experience.",
    name: "Rahul Sharma",
    role: "Product Manager, TechStartup",
    initials: "RS",
  },
  {
    quote: "Creative, professional, and excellent at understanding project requirements. The final designs exceeded our expectations completely.",
    name: "Priya Mehta",
    role: "Founder, Creative Agency",
    initials: "PM",
  },
  {
    quote: "Working with Abhishek was a seamless experience. He translated our vision into a beautiful, functional design in record time.",
    name: "Arjun Patel",
    role: "CEO, E-Commerce Brand",
    initials: "AP",
  },
  {
    quote: "The UI/UX work Abhishek delivered for our mobile app was exceptional. User retention improved by 40% after the redesign.",
    name: "Sneha Gupta",
    role: "Head of Product, FinTech",
    initials: "SG",
  },
];

// Duplicate for infinite loop illusion
const allTestimonials = [...testimonials, ...testimonials];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonials__header > *", {
        scrollTrigger: { trigger: ".testimonials__header", start: "top 88%" },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.12,
      });

      // Infinite marquee
      const totalWidth = marqueeRef.current.scrollWidth / 2;
      gsap.to(marqueeRef.current, {
        x: -totalWidth,
        duration: 28,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="testimonials" id="testimonials" ref={sectionRef}>
      <div className="testimonials__inner">
        <div className="testimonials__header">
          <p className="testimonials__label">Client Feedback</p>
          <h2 className="testimonials__heading">
            What Clients <span className="testimonials__heading-accent">Say</span>
          </h2>
        </div>
      </div>

      <div className="testimonials__marquee-wrap" aria-label="Testimonials">
        <div className="testimonials__marquee-track" ref={marqueeRef}>
          {allTestimonials.map((t, i) => (
            <div key={i} className="testi-card">
              <div className="testi-card__stars">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#8EB69B">
                    <path d="M7 1l1.5 3.1L12 4.6l-2.5 2.4.6 3.4L7 8.8 3.9 10.4l.6-3.4L2 4.6l3.5-.5L7 1z"/>
                  </svg>
                ))}
              </div>
              <p className="testi-card__quote">{t.quote}</p>
              <div className="testi-card__author">
                <div className="testi-card__avatar">{t.initials}</div>
                <div>
                  <p className="testi-card__name">{t.name}</p>
                  <p className="testi-card__role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .testimonials {
          padding: 120px 0;
          overflow: hidden;
        }
        .testimonials__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
          margin-bottom: 56px;
        }
        .testimonials__label {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 14px;
        }
        .testimonials__heading {
          font-family: 'Inter', sans-serif;
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--text-primary);
          line-height: 1.1;
        }
        .testimonials__heading-accent { color: var(--green-sage); }

        /* Marquee */
        .testimonials__marquee-wrap {
          overflow: hidden;
          padding: 8px 0;
          mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
        }
        .testimonials__marquee-track {
          display: flex;
          gap: 20px;
          width: max-content;
          will-change: transform;
        }

        /* Card */
        .testi-card {
          width: 360px;
          flex-shrink: 0;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: border-color 0.25s;
        }
        .testi-card:hover {
          border-color: var(--green-mid);
        }
        .testi-card__stars {
          display: flex;
          gap: 3px;
        }
        .testi-card__quote {
          font-size: 14px;
          line-height: 1.7;
          color: var(--text-muted);
          flex: 1;
          font-style: italic;
        }
        .testi-card__author {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .testi-card__avatar {
          width: 38px; height: 38px;
          border-radius: 50%;
          background: var(--green-mid);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: var(--green-mint);
          flex-shrink: 0;
        }
        .testi-card__name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .testi-card__role {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `}</style>
    </section>
  );
}
