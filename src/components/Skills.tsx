const expertise = [
  { title: 'Responsive Design', desc: 'Mobile-first approach for every device.' },
  { title: 'Clean Code', desc: 'Maintainable, scalable solutions.' },
  { title: 'UI Integration', desc: 'Pixel-perfect Figma to code.' },
  { title: 'Cross-Browser', desc: 'Compatible across all browsers.' },
  { title: 'Version Control', desc: 'Git workflow & collaboration.' },
  { title: 'Team Collaboration', desc: 'Agile methods & clear communication.' },
]

const proficiency = [
  { name: 'React.js', value: 95 },
  { name: 'JavaScript / ES6+', value: 90 },
  { name: 'TypeScript', value: 85 },
  { name: 'Tailwind CSS', value: 92 },
  { name: 'HTML5 / CSS3', value: 98 },
  { name: 'Git & GitHub', value: 88 },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="eyebrow"><span className="ln">02</span> <span className="kw">//</span> skills</p>
        <h2 className="section-title">Skills &amp; Expertise</h2>
        <p className="section-sub">What I bring to a project, and how proficient I am with each tool.</p>

        <div className="expertise-grid">
          {expertise.map((e) => (
            <div key={e.title} className="expertise-card">
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </div>
          ))}
        </div>

        <div className="window prof-window">
          <div className="window-chrome">
            <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            <span>proficiency.sh</span>
          </div>
          <div className="prof-body">
            {proficiency.map((p) => (
              <div key={p.name} className="prof-row">
                <span className="prof-name">{p.name}</span>
                <div className="prof-track">
                  <div className="prof-fill" style={{ width: `${p.value}%` }} />
                </div>
                <span className="prof-value">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .expertise-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-bottom: 28px;
        }
        .expertise-card {
          background: var(--bg-panel);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 18px;
          transition: border-color 0.15s ease, transform 0.15s ease;
        }
        .expertise-card:hover {
          border-color: var(--func);
          transform: translateY(-2px);
        }
        .expertise-card h3 {
          font-family: var(--font-mono);
          font-size: 14px;
          margin: 0 0 6px;
          color: var(--text);
        }
        .expertise-card p {
          font-size: 13px;
          color: var(--text-muted);
          margin: 0;
          line-height: 1.5;
        }

        .prof-body { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
        .prof-row {
          display: grid;
          grid-template-columns: 150px 1fr 44px;
          align-items: center;
          gap: 14px;
        }
        .prof-name { font-family: var(--font-mono); font-size: 13px; color: var(--text-muted); }
        .prof-track {
          height: 6px;
          background: var(--bg-elevated);
          border-radius: 100px;
          overflow: hidden;
        }
        .prof-fill {
          height: 100%;
          border-radius: 100px;
          background: linear-gradient(90deg, var(--func), var(--type));
        }
        .prof-value { font-family: var(--font-mono); font-size: 12px; color: var(--number); text-align: right; }

        @media (max-width: 860px) {
          .expertise-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .expertise-grid { grid-template-columns: 1fr; }
          .prof-row { grid-template-columns: 100px 1fr 36px; gap: 10px; }
        }
      `}</style>
    </section>
  )
}
