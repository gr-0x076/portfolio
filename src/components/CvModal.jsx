import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { profile } from '../data/profile';
import { ossContributions } from '../data/oss';
import { flagshipProjects } from '../data/projects';

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="cv-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mohith GR CV"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className="cv-sheet cv-printable"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cv-head">
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 600 }}>{profile.name}</h2>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-muted)' }}>
              {profile.location} · {profile.email} · github.com/{profile.handle}
            </p>
          </div>
          <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <a
              href={profile.resumePdf}
              download="Mohith_GR_Resume.pdf"
              className="btn btn-primary btn-sm"
            >
              <Download size={13} /> Download PDF
            </a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>
              <Printer size={13} /> Print
            </button>
            <button type="button" className="icon-close" onClick={onClose} aria-label="Close CV">
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="cv-block">
          <h3>Summary</h3>
          <p>{profile.summary}</p>
        </div>

        <div className="cv-block">
          <h3>Open-Source Contributions</h3>
          <ul>
            {ossContributions
              .filter((o) => o.status === 'MERGED' || o.status === 'IN REVIEW')
              .map((o) => (
                <li key={o.id}>
                  <strong>
                    {o.repo} {o.prNumber} ({o.status}
                    {o.milestone.includes('upcoming') ? ' · 0.15.1 upcoming' : ''})
                  </strong>{' '}
                  — {o.title}
                </li>
              ))}
          </ul>
        </div>

        <div className="cv-block">
          <h3>Projects</h3>
          <ul>
            {flagshipProjects.map((p) => (
              <li key={p.id}>
                <strong>{p.title}</strong> ({p.stack.slice(0, 4).join(', ')}) — {p.summary}
              </li>
            ))}
          </ul>
        </div>

        <div className="cv-block">
          <h3>Education</h3>
          {profile.education.map((e) => (
            <p key={e.school} style={{ marginBottom: 6 }}>
              <strong>{e.school}</strong> ({e.period}) — {e.degree} · {e.score}
            </p>
          ))}
        </div>

        <div className="cv-block" style={{ marginBottom: 0 }}>
          <h3>Skills &amp; Achievements</h3>
          <p>{profile.skills.map((s) => `${s.group}: ${s.items.join(', ')}`).join(' | ')}</p>
          <p style={{ marginTop: 6 }}>
            SciPy v2.0.0rc1 release author list (Mohith GR (3) +) · 130+ LeetCode · JEE Main 2025: 96.46%ile (97%ile Maths) · Class XII Maths: 99/100 · NCC Certificate A (A Grade).
          </p>
        </div>
      </div>
    </div>
  );
}
