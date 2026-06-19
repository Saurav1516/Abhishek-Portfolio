import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Loader({ onComplete }) {
  const wrapRef = useRef(null);
  const lineRef = useRef(null);
  const progressRef = useRef(null);
  const tagRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl
      /* 1 — tag line drops in */
      .from(tagRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
      })

      /* 2 — underline expands */
      .from(
        lineRef.current,
        {
          scaleX: 0,
          duration: 0.6,
          ease: "power3.out",
          transformOrigin: "left center",
        },
        "-=0.2",
      )

      /* 3 — progress bar fills */
      .to(
        progressRef.current,
        {
          scaleX: 1,
          duration: 1.0,
          ease: "power2.inOut",
          transformOrigin: "left center",
        },
        "-=0.1",
      )

      /* 4 — hold */
      .to({}, { duration: 0.15 })

      /* 5 — fade up and out */
      .to(wrapRef.current, {
        yPercent: -8,
        opacity: 0,
        duration: 0.55,
        ease: "power3.in",
      })

      .set(wrapRef.current, { display: "none" })
      .call(() => {
        if (onComplete) onComplete();
      });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={wrapRef} className="ld">
      <div className="ld__inner">
        <div ref={lineRef} className="ld__line" />
        <div className="ld__track">
          <div ref={progressRef} className="ld__bar" />
        </div>
      </div>

      <style>{`
        .ld {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #080C0C;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .ld::before {
          content: '';
          position: absolute;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(35,83,71,0.22) 0%, transparent 70%);
          pointer-events: none;
        }
        .ld__inner {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          position: relative;
          z-index: 1;
          padding: 0 24px;
          width: min(480px, 90vw);
        }
        .ld__tag {
          font-family: 'Inter', sans-serif;
          font-size: clamp(11px, 2vw, 13px);
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #8EB69B;
          margin-bottom: 16px;
        }
        .ld__line {
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #235347, #8EB69B);
          margin-bottom: 16px;
          transform-origin: left center;
        }
        .ld__track {
          width: 100%;
          height: 2px;
          background: rgba(142,182,155,0.12);
          border-radius: 2px;
          overflow: hidden;
        }
        .ld__bar {
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, #235347, #8EB69B, #DAF1DE);
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left center;
        }
        @media (prefers-reduced-motion: reduce) {
          .ld { display: none; }
        }
      `}</style>
    </div>
  );
}
