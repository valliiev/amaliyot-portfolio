const commits = [
  {
    hash: 'a3f9c2e',
    date: '2023 — Present',
    title: 'Senior Frontend Developer',
    org: 'Tech Solutions Inc.',
    desc: 'Leading frontend development for enterprise applications. Mentoring junior developers and implementing best practices.',
    branch: 'main',
  },
  {
    hash: '7d1b8f4',
    date: '2021 — 2023',
    title: 'Frontend Developer',
    org: 'Digital Agency Co.',
    desc: 'Developed responsive web applications for various clients. Specialized in React and modern CSS frameworks.',
    branch: 'main',
  },
  {
    hash: '4e2a091',
    date: '2020 — 2021',
    title: 'Junior Frontend Developer',
    org: 'Startup Hub',
    desc: 'Started career building UI components and learning industry best practices.',
    branch: 'main',
  },
  {
    hash: '10c55b6',
    date: '2017 — 2021',
    title: "Bachelor's in Computer Science",
    org: 'University of Technology',
    desc: 'Focused on software engineering, web technologies, and user interface design. Graduated with honors.',
    branch: 'education',
  },
]

const certs = [
  { title: 'React Advanced', org: 'Meta Certified' },
  { title: 'JavaScript Expert', org: 'Udemy Certification' },
  { title: 'Best UI Award', org: 'Design Contest 2024' },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="eyebrow"><span className="ln">04</span> <span className="kw">//</span> experience</p>
        <h2 className="section-title">Experience &amp; Education</h2>
        <p className="section-sub">A commit history of where I've worked and studied.</p>

        <div className="window log-window">
          <div className="window-chrome">
            <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            <span>git log --oneline --graph</span>
          </div>
          <div className="log-body">
            {commits.map((c) => (
              <div key={c.hash} className="log-row">
                <div className="log-graph">
                  <span className="log-node" />
                  <span className="log-line" />
                </div>
                <div className="log-content">
                  <div className="log-meta">
                    <span className="log-hash">{c.hash}</span>
                    <span className={`pill log-branch ${c.branch === 'education' ? 'edu' : ''}`}>{c.branch}</span>
                    <span className="log-date">{c.date}</span>
                  </div>
                  <h3>{c.title}</h3>
                  <p className="log-org">{c.org}</p>
                  <p className="log-desc">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="certs-grid">
          {certs.map((c) => (
            <div key={c.title} className="cert-card">
              <span className="cert-tag">tag: v1.0</span>
              <h3>{c.title}</h3>
              <p>{c.org}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .log-body { padding: 8px 24px 24px; }
        .log-row {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 16px;
        }
        .log-graph {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .log-node {
          width: 12px; height: 12px;
          border-radius: 50%;
          background: var(--func);
          border: 3px solid var(--bg-panel);
          box-shadow: 0 0 0 1px var(--border);
          margin-top: 22px;
          flex-shrink: 0;
        }
        .log-line {
          width: 2px;
          flex: 1;
          background: var(--border);
        }
        .log-row:last-child .log-line { display: none; }

        .log-content { padding-bottom: 28px; }
        .log-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 16px;
          margin-bottom: 8px;
          flex-wrap: wrap;
        }
        .log-hash {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--number);
        }
        .log-branch { font-size: 11px; color: var(--type); padding: 2px 8px; }
        .log-branch.edu { color: var(--keyword); }
        .log-date { font-family: var(--font-mono); font-size: 12px; color: var(--text-faint); }

        .log-content h3 { margin: 0 0 4px; font-size: 17px; font-family: var(--font-mono); }
        .log-org { margin: 0 0 8px; font-size: 13px; color: var(--func); }
        .log-desc { margin: 0; font-size: 14px; color: var(--text-muted); line-height: 1.6; max-width: 560px; }

        .certs-grid {
          margin-top: 24px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
        }
        .cert-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 18px;
        }
        .cert-tag {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--string);
        }
        .cert-card h3 {
          font-family: var(--font-mono);
          font-size: 15px;
          margin: 10px 0 4px;
        }
        .cert-card p { margin: 0; font-size: 13px; color: var(--text-muted); }

        @media (max-width: 700px) {
          .certs-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
