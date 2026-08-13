const projects = [
  {
    file: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    desc: 'Online shopping platform with cart, checkout, and payment integration.',
    tags: ['React', 'Tailwind', 'TypeScript'],
  },
  {
    file: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    desc: 'Real-time dashboard with interactive charts for business insights.',
    tags: ['React', 'Recharts', 'API'],
  },
  {
    file: 'mobile-banking-app',
    title: 'Mobile Banking App',
    desc: 'Sleek mobile banking UI with seamless transactions and account tracking.',
    tags: ['React Native', 'UI/UX', 'Mobile'],
  },
  {
    file: 'web-app-suite',
    title: 'Web Application Suite',
    desc: 'Full-stack app with authentication, user management, and admin panel.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="eyebrow"><span className="ln">03</span> <span className="kw">//</span> projects</p>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-sub">A few recent builds that show how I work, end to end.</p>

        <div className="window projects-window">
          <div className="window-chrome">
            <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            <span>~/projects</span>
          </div>
          <div className="projects-list">
            {projects.map((p) => (
              <div key={p.file} className="project-row">
                <div className="project-main">
                  <span className="project-icon">▸</span>
                  <div>
                    <div className="project-name">
                      {p.file}<span className="dim">/</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="project-tags">
                      {p.tags.map((t) => (
                        <span key={t} className="pill">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="project-links">
                  <a href="#" className="btn btn-primary">Live Demo</a>
                  <a href="#" className="btn btn-ghost">GitHub</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="projects-more">
          Want to see more? <a href="#" className="link-inline">Visit my GitHub →</a>
        </p>
      </div>

      <style>{`
        .projects-list { display: flex; flex-direction: column; }
        .project-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 24px;
          border-bottom: 1px solid var(--border-soft);
          flex-wrap: wrap;
        }
        .project-row:last-child { border-bottom: none; }
        .project-main { display: flex; gap: 12px; max-width: 560px; }
        .project-icon { color: var(--keyword); font-family: var(--font-mono); padding-top: 3px; }
        .project-name {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-faint);
          margin-bottom: 4px;
        }
        .project-main h3 {
          margin: 0 0 6px;
          font-size: 17px;
          font-family: var(--font-mono);
        }
        .project-main p {
          margin: 0 0 12px;
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.55;
        }
        .project-tags { display: flex; gap: 6px; flex-wrap: wrap; }
        .project-links { display: flex; gap: 10px; flex-shrink: 0; }
        .project-links .btn { padding: 9px 16px; font-size: 13px; }

        .projects-more {
          margin-top: 20px;
          font-size: 14px;
          color: var(--text-muted);
        }
        .link-inline { color: var(--func); text-decoration: none; }
        .link-inline:hover { text-decoration: underline; }

        @media (max-width: 640px) {
          .project-row { flex-direction: column; align-items: flex-start; }
          .project-links { width: 100%; }
          .project-links .btn { flex: 1; justify-content: center; }
        }
      `}</style>
    </section>
  )
}
