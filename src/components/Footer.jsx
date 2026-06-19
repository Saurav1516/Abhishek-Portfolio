const navLinks = ["About", "Services", "Skills", "Work", "Process", "Contact"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">AS</span>
              <span className="footer__logo-name">Abhishek Singh</span>
            </div>
            <p className="footer__tagline">
              "Designing experiences that users love."
            </p>
          </div>

          <div className="footer__nav">
            <p className="footer__nav-label">Navigation</p>
            <ul>
              {navLinks.map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase()}`} className="footer__nav-link">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__contact-col">
            <p className="footer__nav-label">Contact</p>
            <a href="tel:8563884471" className="footer__nav-link">
              8563884471
            </a>
            <a
              href="mailto:abhisheksingh@example.com"
              className="footer__nav-link"
            >
              as10abhisheksingh@gmail.com
            </a>
            <div className="footer__social-row">
              {["Behance", "Dribbble", "LinkedIn", "Instagram"].map((s) => (
                <a key={s} href="#" className="footer__social">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © 2026 Abhishek Singh. All Rights Reserved.
          </p>
          <p className="footer__role">UI/UX Designer &amp; Graphic Designer</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 64px 0 32px;
        }
        .footer__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
        }
        .footer__top {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1.5fr;
          gap: 48px;
          margin-bottom: 56px;
        }
        .footer__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }
        .footer__logo-mark {
          width: 34px; height: 34px;
          background: var(--green-mid);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 13px;
          color: var(--green-mint);
        }
        .footer__logo-name {
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: 15px;
          color: var(--text-primary);
        }
        .footer__tagline {
          font-size: 13px;
          line-height: 1.6;
          color: var(--text-muted);
          font-style: italic;
          max-width: 240px;
        }
        .footer__nav-label {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-dim);
          margin-bottom: 16px;
        }
        .footer__nav ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer__nav-link {
          display: block;
          font-size: 14px;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer__nav-link:hover { color: var(--green-sage); }
        .footer__contact-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer__contact-col .footer__nav-label { margin-bottom: 6px; }
        .footer__social-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }
        .footer__social {
          padding: 5px 12px;
          font-size: 11px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          border-radius: 100px;
          text-decoration: none;
          transition: all 0.2s;
        }
        .footer__social:hover {
          border-color: var(--green-sage);
          color: var(--green-sage);
        }
        .footer__bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 24px;
          border-top: 1px solid var(--border);
        }
        .footer__copy {
          font-size: 12px;
          color: var(--text-dim);
        }
        .footer__role {
          font-size: 12px;
          color: var(--text-dim);
        }

        @media (max-width: 760px) {
          .footer__top { grid-template-columns: 1fr; gap: 32px; }
          .footer__bottom { flex-direction: column; gap: 8px; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
