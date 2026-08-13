export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 Sardorbek Valijonov</span>
        <span className="footer-dim">Built with React &amp; TypeScript</span>
      </div>
      <style>{`
        .footer { padding: 28px 0 40px; }
        .footer-inner {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-faint);
        }
      `}</style>
    </footer>
  );
}
