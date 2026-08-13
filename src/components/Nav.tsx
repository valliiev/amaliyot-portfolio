const tabs = [
  { label: "about.tsx", href: "#about" },
  { label: "skills.json", href: "#skills" },
  { label: "projects/", href: "#projects" },
  { label: "experience.log", href: "#experience" },
  { label: "contact.sh", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <a href="#top" className="nav-logo">
          Portfolio<span className="nav-logo-dot">.</span>
        </a>

        <nav className="nav-tabs" aria-label="Sections">
          {tabs.map((t) => (
            <a key={t.href} href={t.href} className="nav-tab">
              {t.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary nav-cta">
          Hire Me
        </a>
      </div>

      <style>{`
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 14, 20, 0.85);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border-soft);
        }
        .nav-inner {
          display: flex;
          align-items: center;
          gap: 24px;
          height: 60px;
        }
        .nav-logo {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 16px;
          text-decoration: none;
          color: var(--text);
          flex-shrink: 0;
        }
        .nav-logo-dot { color: var(--func); }
        .nav-tabs {
          display: flex;
          gap: 2px;
          overflow-x: auto;
          scrollbar-width: none;
          flex: 1;
        }
        .nav-tabs::-webkit-scrollbar { display: none; }
        .nav-tab {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          text-decoration: none;
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          white-space: nowrap;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .nav-tab:hover {
          background: var(--bg-elevated);
          color: var(--text);
        }
        .nav-cta { flex-shrink: 0; padding: 8px 16px; font-size: 13px; }
        @media (max-width: 720px) {
          .nav-cta { display: none; }
        }
      `}</style>
    </header>
  );
}
