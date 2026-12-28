const SECTIONS = [
  { id: 'hero', label: 'Overview' },
  { id: 'oss', label: 'Open Source' },
  { id: 'systems', label: 'Systems' },
  { id: 'lab', label: 'Lab Archive' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function ScrollRail({ activeSection, progress, onJump }) {
  const pct = Math.round(Math.min(Math.max(progress, 0), 1) * 100);

  return (
    <aside className="scroll-rail" aria-label="Section progress navigation">
      <div className="scroll-rail-dots">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`scroll-rail-dot ${activeSection === s.id ? 'is-active' : ''}`}
            onClick={() => onJump(s.id)}
            aria-label={`Jump to ${s.label}`}
            title={s.label}
          >
            <span />
          </button>
        ))}
      </div>
      <div className="scroll-rail-track" aria-hidden="true">
        <div
          className="scroll-rail-fill"
          style={{ height: '100%', transform: `scaleY(${Math.max(0.04, progress)})` }}
        />
      </div>
      <div className="scroll-rail-pct">{String(pct).padStart(2, '0')}%</div>
    </aside>
  );
}
