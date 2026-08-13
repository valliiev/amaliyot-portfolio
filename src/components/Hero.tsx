import type { ReactNode } from "react";

const codeLines: { num: number; content: ReactNode }[] = [
  {
    num: 1,
    content: (
      <>
        <span className="kw">const</span> <span className="fn">developer</span>{" "}
        = {"{"}
      </>
    ),
  },
  {
    num: 2,
    content: (
      <>
        &nbsp;&nbsp;name: <span className="str">"Sardorbek"</span>,
      </>
    ),
  },
  {
    num: 3,
    content: (
      <>
        &nbsp;&nbsp;role: <span className="str">"Frontend Developer"</span>,
      </>
    ),
  },
  {
    num: 4,
    content: (
      <>
        &nbsp;&nbsp;based: <span className="str">"Fergana, UZ"</span>,
      </>
    ),
  },
  {
    num: 5,
    content: (
      <>
        &nbsp;&nbsp;focus: [<span className="str">"interactive"</span>,{" "}
        <span className="str">"responsive"</span>],
      </>
    ),
  },
  {
    num: 6,
    content: (
      <>
        &nbsp;&nbsp;status: <span className="str">"available_for_hire"</span>{" "}
        <span className="ok">✓</span>
      </>
    ),
  },
  {
    num: 7,
    content: (
      <>
        {"}"}
        <span className="cursor">▍</span>
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="window hero-window">
          <div className="window-chrome">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
            <span>about.tsx</span>
          </div>

          <div className="hero-code">
            {codeLines.map((line) => (
              <div className="code-line" key={line.num}>
                <span className="ln">{line.num}</span>
                <span className="code-content">{line.content}</span>
              </div>
            ))}
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work →
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap">
          <div className="hero-portrait">
            <div className="window-chrome">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span>preview.png</span>
            </div>
            <div className="hero-portrait-img" aria-hidden="true">
              S
            </div>
          </div>
          <div className="hero-badge">
            <span className="pulse-dot" />
            <span>Open to freelance</span>
          </div>
        </div>
      </div>

      <style>{`
        .hero { padding: 64px 0 40px; }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          gap: 32px;
          align-items: start;
        }
        .hero-window { animation: rise 0.6s ease both; }
        @keyframes rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-code {
          padding: 28px 24px 20px;
          font-family: var(--font-mono);
          font-size: clamp(13px, 1.6vw, 17px);
        }
        .code-line {
          display: flex;
          gap: 16px;
          line-height: 1.9;
        }
        .code-content { white-space: pre-wrap; word-break: break-word; }
        .ln { color: var(--text-faint); display: inline-block; width: 14px; user-select: none; text-align: right; flex-shrink: 0; }
        .kw { color: var(--keyword); font-weight: 600; }
        .fn { color: var(--func); }
        .str { color: var(--string); }
        .ok { color: var(--string); }
        .cursor {
          color: var(--func);
          animation: blink 1.1s step-end infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }

        .hero-actions {
          display: flex;
          gap: 12px;
          padding: 4px 24px 26px;
          flex-wrap: wrap;
        }

        .hero-portrait-wrap {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .hero-portrait {
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--bg-panel);
        }
        .hero-portrait-img {
          aspect-ratio: 1 / 1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-weight: 800;
          font-size: 96px;
          color: var(--bg);
          background:
            radial-gradient(circle at 30% 20%, var(--type), transparent 60%),
            linear-gradient(135deg, var(--func), var(--keyword));
        }
        .hero-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          padding: 12px 16px;
          background: var(--bg-panel);
        }
        .pulse-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--string);
          box-shadow: 0 0 0 0 rgba(158, 206, 106, 0.6);
          animation: pulse 2s infinite;
          flex-shrink: 0;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(158, 206, 106, 0.5); }
          70% { box-shadow: 0 0 0 8px rgba(158, 206, 106, 0); }
          100% { box-shadow: 0 0 0 0 rgba(158, 206, 106, 0); }
        }

        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr; }
          .hero-portrait-img { font-size: 64px; }
        }
      `}</style>
    </section>
  );
}
