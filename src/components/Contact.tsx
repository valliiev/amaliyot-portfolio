import { useState, FormEvent } from "react";

const info = [
  { label: "email", value: "sardorvaliev005@gmail.com" },
  { label: "phone", value: "+998 (50)222-08-88 " },
  { label: "location", value: "Fergana, Uzbekistan" },
];

const socials = ["GitHub", "LinkedIn", "Telegram"];

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="section" style={{ borderBottom: "none" }}>
      <div className="container">
        <p className="eyebrow">
          <span className="ln">05</span> <span className="kw">//</span> contact
        </p>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-sub">Let's build something great together.</p>

        <div className="contact-grid">
          <div className="window">
            <div className="window-chrome">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span>contact.sh</span>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                <span className="field-label">$ name</span>
                <input type="text" placeholder="Your name" required />
              </label>
              <label>
                <span className="field-label">$ email</span>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  required
                />
              </label>
              <label>
                <span className="field-label">$ message</span>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project..."
                  required
                />
              </label>
              <button type="submit" className="btn btn-primary">
                {sent ? "Message queued ✓" : "Send Message →"}
              </button>
            </form>
          </div>

          <div className="contact-side">
            <div className="window">
              <div className="window-chrome">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span>info.env</span>
              </div>
              <div className="info-list">
                {info.map((i) => (
                  <div key={i.label} className="info-row">
                    <span className="info-key">{i.label}=</span>
                    <span className="info-val">"{i.value}"</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="window socials-window">
              <div className="window-chrome">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
                <span>connect.sh</span>
              </div>
              <div className="socials-list">
                {socials.map((s) => (
                  <a key={s} href="#" className="social-link">
                    → {s}
                  </a>
                ))}
              </div>
            </div>

            <div className="availability-banner">
              <span className="pulse-dot" />
              <div>
                <strong>Available for Freelance</strong>
                <p>Currently open to new projects and collaborations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 24px;
          align-items: start;
        }
        .contact-form {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .contact-form label { display: flex; flex-direction: column; gap: 6px; }
        .field-label {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--func);
        }
        .contact-form input,
        .contact-form textarea {
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 11px 14px;
          color: var(--text);
          font-family: var(--font-body);
          font-size: 14px;
          resize: vertical;
        }
        .contact-form input:focus,
        .contact-form textarea:focus {
          outline: none;
          border-color: var(--func);
        }
        .contact-form button { align-self: flex-start; margin-top: 4px; }

        .contact-side { display: flex; flex-direction: column; gap: 20px; }
        .info-list { padding: 20px 24px; display: flex; flex-direction: column; gap: 10px; }
        .info-row { font-family: var(--font-mono); font-size: 13px; }
        .info-key { color: var(--keyword); }
        .info-val { color: var(--string); }

        .socials-list { padding: 16px 24px 22px; display: flex; flex-direction: column; gap: 10px; }
        .social-link {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          text-decoration: none;
        }
        .social-link:hover { color: var(--func); }

        .availability-banner {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          background: linear-gradient(135deg, rgba(122,162,247,0.12), rgba(199,146,234,0.08));
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 16px;
        }
        .availability-banner .pulse-dot { margin-top: 6px; }
        .availability-banner strong { font-size: 14px; }
        .availability-banner p { margin: 4px 0 0; font-size: 13px; color: var(--text-muted); }

        @media (max-width: 860px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
