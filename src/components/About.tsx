const stack = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind', 'Git', 'Figma']

const stats = [
  { value: '3+', label: 'years exp.' },
  { value: '50+', label: 'projects' },
  { value: '20+', label: 'happy clients' },
]

const traits = [
  { title: 'Clean Code', desc: 'Maintainable and scalable code, written to be read.' },
  { title: 'UI/UX Focus', desc: 'Pixel-perfect implementation, faithful to the design.' },
  { title: 'Performance', desc: 'Fast, optimized builds — no dead weight shipped.' },
  { title: 'Collaboration', desc: 'Clear communication, works well inside a team.' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <p className="eyebrow"><span className="ln">01</span> <span className="kw">//</span> about</p>
        <h2 className="section-title">About Me</h2>
        <p className="section-sub">
          A quick <span className="dim">readme</span> before you scroll further.
        </p>

        <div className="about-grid">
          <div className="window about-window">
            <div className="window-chrome">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span>README.md</span>
            </div>
            <div className="about-body">
              <p>
                <span className="cm">/**</span><br />
                <span className="cm"> * I'm a passionate Frontend Developer with a strong focus on</span><br />
                <span className="cm"> * building beautiful, functional, user-friendly web experiences.</span><br />
                <span className="cm"> * I transform ideas into working products using modern web tech.</span><br />
                <span className="cm"> */</span>
              </p>
              <p>
                My journey started with a simple curiosity for how things work on the
                web, and it grew into a career where I get to solve real problems and
                ship products people actually use.
              </p>
              <p>
                Outside of coding, I explore new tools, contribute to open-source, and
                keep an eye on where web design is heading next.
              </p>

              <div className="about-stats">
                {stats.map((s) => (
                  <div key={s.label} className="about-stat">
                    <span className="about-stat-value">{s.value}</span>
                    <span className="about-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="about-side">
            <div className="window">
              <div className="window-chrome">
                <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
                <span>stack.json</span>
              </div>
              <div className="stack-grid">
                {stack.map((s) => (
                  <span key={s} className="pill stack-pill">{s}</span>
                ))}
              </div>
            </div>

            <div className="traits-grid">
              {traits.map((t) => (
                <div key={t.title} className="trait-card">
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 24px;
          align-items: start;
        }
        .about-body { padding: 24px; }
        .about-body p {
          font-size: 15px;
          line-height: 1.75;
          color: var(--text-muted);
          margin: 0 0 16px;
        }
        .cm { color: var(--text-faint); font-family: var(--font-mono); font-size: 13px; }
        .about-stats {
          display: flex;
          gap: 24px;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid var(--border-soft);
        }
        .about-stat { display: flex; flex-direction: column; }
        .about-stat-value {
          font-family: var(--font-mono);
          font-weight: 800;
          font-size: 26px;
          color: var(--number);
        }
        .about-stat-label {
          font-size: 12px;
          color: var(--text-faint);
        }

        .about-side { display: flex; flex-direction: column; gap: 20px; }
        .stack-grid {
          padding: 20px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .stack-pill { color: var(--type); border-color: var(--border); }

        .traits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .trait-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 16px;
        }
        .trait-card h3 {
          font-family: var(--font-mono);
          font-size: 14px;
          margin: 0 0 6px;
          color: var(--keyword);
        }
        .trait-card p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
          margin: 0;
        }

        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr; }
          .traits-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>
    </section>
  )
}
