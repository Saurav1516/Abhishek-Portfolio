import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="#8EB69B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: "Phone",
    value: "8563884471",
    href: "tel:8563884471",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#8EB69B" strokeWidth="1.5"/>
        <path d="M22 6l-10 7L2 6" stroke="#8EB69B" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: "Email",
    value: "as10abhisheksingh@gmail.com",
    href: "mailto:as10abhisheksingh@gmail.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="#8EB69B" strokeWidth="1.5"/>
        <circle cx="12" cy="9" r="2.5" stroke="#8EB69B" strokeWidth="1.5"/>
      </svg>
    ),
    label: "Location",
    value: "India",
    href: null,
  },
];

const socials = [
  { label: "Behance", href: "#" },
  { label: "Dribbble", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!formState.name || !formState.email || !formState.message) return;
    setSent(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact__left > *", {
        scrollTrigger: { trigger: ".contact__grid", start: "top 85%" },
        y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
      });
      gsap.from(".contact__right", {
        scrollTrigger: { trigger: ".contact__grid", start: "top 85%" },
        x: 40, opacity: 0, duration: 0.8, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact__inner">
        <div className="contact__grid">
          {/* Left */}
          <div className="contact__left">
            <p className="contact__label">Get In Touch</p>
            <h2 className="contact__heading">
              Let's Work<br />
              <span className="contact__heading-accent">Together</span>
            </h2>
            <p className="contact__desc">
              Have a project in mind? I'd love to hear about it. Drop me a message
              and let's create something exceptional together.
            </p>

            <div className="contact__info-list">
              {contactInfo.map((item) => (
                <div key={item.label} className="contact__info-item">
                  <div className="contact__info-icon">{item.icon}</div>
                  <div>
                    <p className="contact__info-label">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="contact__info-value">{item.value}</a>
                    ) : (
                      <p className="contact__info-value">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="contact__social">
                  {s.label}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="contact__right">
            <div className="contact__form-card">
              {sent ? (
                <div className="contact__success">
                  <div className="contact__success-icon">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="13" stroke="#8EB69B" strokeWidth="1.5"/>
                      <path d="M8 14l4 4 8-8" stroke="#8EB69B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="contact__success-title">Message Sent!</p>
                  <p className="contact__success-sub">I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <p className="contact__form-title">Send a Message</p>
                  <div className="contact__field">
                    <label className="contact__field-label">Your Name</label>
                    <input
                      className="contact__input"
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Rahul Sharma"
                    />
                  </div>
                  <div className="contact__field">
                    <label className="contact__field-label">Email Address</label>
                    <input
                      className="contact__input"
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="rahul@example.com"
                    />
                  </div>
                  <div className="contact__field">
                    <label className="contact__field-label">Message</label>
                    <textarea
                      className="contact__input contact__textarea"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={5}
                    />
                  </div>
                  <button className="contact__submit" onClick={handleSubmit}>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact {
          padding: 120px 0;
          position: relative;
        }
        .contact::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--green-mid), transparent);
        }
        .contact__inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 32px;
        }
        .contact__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        .contact__label {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--green-sage);
          margin-bottom: 16px;
        }
        .contact__heading {
          font-family: 'Inter', sans-serif;
          font-size: clamp(40px, 4.5vw, 60px);
          font-weight: 800;
          letter-spacing: -0.04em;
          color: var(--text-primary);
          line-height: 1.05;
          margin-bottom: 20px;
        }
        .contact__heading-accent { color: var(--green-sage); }
        .contact__desc {
          font-size: 15px;
          line-height: 1.7;
          color: var(--text-muted);
          margin-bottom: 36px;
          max-width: 380px;
        }
        .contact__info-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 36px;
        }
        .contact__info-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .contact__info-icon {
          width: 40px; height: 40px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .contact__info-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-dim);
          margin-bottom: 2px;
        }
        .contact__info-value {
          font-size: 14px;
          color: var(--text-primary);
          text-decoration: none;
          transition: color 0.2s;
        }
        a.contact__info-value:hover { color: var(--green-sage); }
        .contact__socials {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .contact__social {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-muted);
          border: 1px solid var(--border);
          border-radius: 100px;
          text-decoration: none;
          transition: all 0.2s;
        }
        .contact__social:hover {
          border-color: var(--green-sage);
          color: var(--green-sage);
        }

        /* Form */
        .contact__form-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 24px;
          padding: 36px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .contact__form-title {
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }
        .contact__field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .contact__field-label {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: var(--text-muted);
        }
        .contact__input {
          width: 100%;
          padding: 12px 16px;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 10px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: var(--text-primary);
          outline: none;
          transition: border-color 0.2s;
          resize: none;
        }
        .contact__input::placeholder { color: var(--text-dim); }
        .contact__input:focus { border-color: var(--green-mid); }
        .contact__textarea { min-height: 120px; }
        .contact__submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 14px;
          background: var(--green-mid);
          border: none;
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          font-weight: 500;
          color: var(--green-mint);
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .contact__submit:hover {
          background: var(--green-sage);
          color: var(--black);
          transform: translateY(-2px);
        }

        /* Success */
        .contact__success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 40px 0;
          text-align: center;
        }
        .contact__success-icon {
          width: 56px; height: 56px;
          background: var(--green-deep);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .contact__success-title {
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: var(--text-primary);
        }
        .contact__success-sub {
          font-size: 14px;
          color: var(--text-muted);
        }

        @media (max-width: 860px) {
          .contact__grid { grid-template-columns: 1fr; gap: 48px; }
        }
      `}</style>
    </section>
  );
}
