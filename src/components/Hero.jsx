import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const rafRef = useRef(null);

  /* ── Particle + Spotlight canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W,
      H,
      particles = [];

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = Array.from({ length: 90 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.2 + 0.3,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        alpha: Math.random() * 0.5 + 0.1,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      /* lerp mouse */
      const m = mouseRef.current;
      m.tx += (m.x - m.tx) * 0.06;
      m.ty += (m.y - m.ty) * 0.06;

      /* ── Primary spotlight ── */
      const grd = ctx.createRadialGradient(m.tx, m.ty, 0, m.tx, m.ty, 420);
      grd.addColorStop(0, "rgba(35,83,71,0.22)");
      grd.addColorStop(0.4, "rgba(35,83,71,0.07)");
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      /* ── Secondary ambient orb (opposite corner) ── */
      const ox = W - m.tx * 0.4;
      const oy = H - m.ty * 0.4;
      const g2 = ctx.createRadialGradient(ox, oy, 0, ox, oy, 280);
      g2.addColorStop(0, "rgba(142,182,155,0.06)");
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W, H);

      /* ── Particles ── */
      particles.forEach((p) => {
        /* distance from mouse */
        const dx = p.x - m.tx;
        const dy = p.y - m.ty;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximity = Math.max(0, 1 - dist / 260);

        p.x += p.vx + dx * 0.00015 * proximity;
        p.y += p.vy + dy * 0.00015 * proximity;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const bright = p.alpha + proximity * 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + proximity * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(142,182,155,${Math.min(bright, 0.85)})`;
        ctx.fill();
      });

      /* ── Connection lines between nearby particles ── */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            const mx = mouseRef.current.tx;
            const my = mouseRef.current.ty;
            const mdx = (particles[i].x + particles[j].x) / 2 - mx;
            const mdy = (particles[i].y + particles[j].y) / 2 - my;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            const boost = Math.max(0, 1 - mDist / 240) * 0.3;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(142,182,155,${(1 - d / 90) * (0.07 + boost)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();

    const section = ref.current;
    const onMouseMove = (e) => {
      const rect = section.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };
    section.addEventListener("mousemove", onMouseMove);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      section.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  /* ── GSAP content animations ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".h-eyebrow", { y: 16, opacity: 0, duration: 0.6 })
        .from(".h-headline", { y: 48, opacity: 0, duration: 0.9 }, "-=0.3")
        .from(".h-sub", { y: 20, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(".h-proof", { y: 16, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(".h-btns", { y: 16, opacity: 0, duration: 0.6 }, "-=0.3");

      /* scroll hint bounce */
      gsap.to(".h-scroll-hint", {
        y: 6,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero" ref={ref}>
      {/* Canvas background */}
      <canvas ref={canvasRef} className="h-canvas" aria-hidden="true" />

      {/* Subtle grid */}
      <div className="h-grid" aria-hidden="true" />

      {/* Vignette corners */}
      <div className="h-vignette" aria-hidden="true" />

      <div className="hero__inner">
        {/* Eyebrow */}
        <p className="h-eyebrow">
          <span className="h-eyebrow__dot" />
          UI/UX DESIGNER &amp; GRAPHIC DESIGNER
        </p>

        {/* Headline */}
        <h1 className="h-headline">
          I Design Digital
          <br />
          Experiences That&nbsp;
          <span className="h-headline__box">Users Love</span>
          &nbsp;&amp; Convert.
        </h1>

        {/* Sub */}
        <p className="h-sub">
          Creating user-focused digital products through thoughtful design,
          <br className="h-sub__br" />
          creativity, and innovation — from wireframe to pixel-perfect UI.
        </p>

        {/* Social proof */}
        <div className="h-proof">
          <div className="h-proof__avatars">
            {["AS", "RK", "PM", "SG"].map((init) => (
              <span key={init} className="h-proof__av">
                {init}
              </span>
            ))}
          </div>
          <span className="h-proof__text">
            <span className="h-proof__accent">1+ Years Experience</span>
            &nbsp;•&nbsp; 50+ Projects &nbsp;•&nbsp; Figma Expert
          </span>
        </div>

        {/* Buttons */}
        <div className="h-btns">
          <a href="#work" className="h-btn h-btn--primary">
            View Portfolio →
          </a>
          <a href="#contact" className="h-btn h-btn--ghost">
            Hire Me →
          </a>
        </div>

        {/* Scroll hint */}
        <div className="h-scroll-hint" aria-hidden="true">
          <div className="h-scroll-hint__wheel" />
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 140px 24px 100px;
          overflow: hidden;
          text-align: center;
        }

        /* ── Canvas ── */
        .h-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        /* ── Grid ── */
        .h-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px);
          background-size: 72px 72px;
          opacity: 0.13;
          pointer-events: none;
          mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%);
        }

        /* ── Vignette ── */
        .h-vignette {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 100% 40% at 50% 0%,   rgba(8,12,10,0.9) 0%, transparent 100%),
            radial-gradient(ellipse 100% 35% at 50% 100%, rgba(8,12,10,0.95) 0%, transparent 100%);
          pointer-events: none;
          z-index: 1;
        }

        /* ── Inner content ── */
        .hero__inner {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
          max-width: 900px;
          width: 100%;
        }

        /* ── Eyebrow ── */
        .h-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--green-sage);
          padding: 7px 18px;
          border: 1px solid rgba(142,182,155,0.2);
          border-radius: 100px;
          background: rgba(35,83,71,0.1);
          backdrop-filter: blur(8px);
        }
        .h-eyebrow__dot {
          width: 7px; height: 7px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 8px #4ade80, 0 0 18px rgba(74,222,128,0.4);
          flex-shrink: 0;
          animation: blink 2s infinite;
        }
        @keyframes blink {
          0%,100% { opacity: 1; box-shadow: 0 0 8px #4ade80, 0 0 18px rgba(74,222,128,0.4); }
          50%      { opacity: 0.4; box-shadow: none; }
        }

        /* ── Headline ── */
        .h-headline {
          font-family: 'Inter', sans-serif;
          font-size: clamp(38px, 7vw, 80px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.04em;
          color: var(--text-primary);
        }
        .h-headline__box {
          display: inline-block;
          position: relative;
          border: 2px solid var(--green-sage);
          border-radius: 12px;
          padding: 0 18px 6px;
          color: var(--text-primary);
        }
        .h-headline__box::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 10px;
          background: rgba(35,83,71,0.12);
        }

        /* ── Sub ── */
        .h-sub {
          font-size: clamp(14px, 1.8vw, 17px);
          font-weight: 400;
          line-height: 1.75;
          color: var(--text-muted);
          max-width: 540px;
        }
        .h-sub__br { display: block; }

        /* ── Proof ── */
        .h-proof {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .h-proof__avatars { display: flex; }
        .h-proof__av {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: var(--green-mid);
          border: 2px solid var(--black, #080c0a);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 700;
          color: var(--green-sage);
          margin-left: -8px;
          letter-spacing: 0;
        }
        .h-proof__av:first-child { margin-left: 0; }
        .h-proof__text {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-muted);
        }
        .h-proof__accent {
          color: var(--green-sage);
          font-weight: 600;
        }

        /* ── Buttons ── */
        .h-btns {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .h-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 14px 32px;
          font-size: 15px;
          font-weight: 600;
          border-radius: 100px;
          text-decoration: none;
          letter-spacing: -0.01em;
          transition: color .3s, transform .22s;
          z-index: 0;
        }
        .h-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          transform: translateY(100%);
          transition: transform .36s cubic-bezier(.4,0,.2,1);
          z-index: -1;
        }
        .h-btn:hover::after  { transform: translateY(0); }
        .h-btn:hover         { transform: translateY(-2px); }

        .h-btn--primary {
          background: var(--green-mid);
          color: var(--green-sage);
          border: 1.5px solid var(--green-mid);
        }
        .h-btn--primary::after  { background: var(--green-sage); }
        .h-btn--primary:hover   { color: #0a0f0d; }

        .h-btn--ghost {
          background: transparent;
          color: var(--text-primary);
          border: 1.5px solid rgba(232,237,236,0.2);
        }
        .h-btn--ghost::after  { background: rgba(142,182,155,0.1); }
        .h-btn--ghost:hover   {
          color: var(--green-sage);
          border-color: var(--green-sage);
        }

        /* ── Scroll hint ── */
        .h-scroll-hint {
          margin-top: 8px;
          width: 24px;
          height: 38px;
          border: 2px solid rgba(142,182,155,0.25);
          border-radius: 12px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .h-scroll-hint__wheel {
          width: 4px;
          height: 8px;
          background: var(--green-sage);
          border-radius: 2px;
          opacity: 0.7;
        }

        /* ── Responsive ── */
        @media (max-width: 600px) {
          .h-sub__br { display: none; }
          .h-btn { padding: 12px 24px; font-size: 14px; }
          .hero { padding: 120px 20px 80px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .h-eyebrow__dot { animation: none; }
          .h-scroll-hint  { display: none; }
          .h-btn::after   { transition: none; }
        }
      `}</style>
    </section>
  );
}
