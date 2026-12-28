import { useEffect } from 'react';
import { Command } from 'cmdk';
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FileText,
  GitPullRequest,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';
import { flagshipProjects } from '../data/projects';
import { ossContributions } from '../data/oss';
import { profile } from '../data/profile';

export default function CommandPalette({
  open,
  theme,
  onToggleTheme,
  onClose,
  onJump,
  onSelectProject,
  onOpenTerminal,
  onOpenCv,
  onSetQuality,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const run = (fn) => {
    onClose();
    fn();
  };

  return (
    <div
      className="cmdk-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="cmdk-dialog" onClick={(e) => e.stopPropagation()}>
        <Command label="Portfolio command palette">
          <div className="cmdk-input-wrap">
            <Search size={16} color="var(--ink-faint)" />
            <Command.Input placeholder="Jump to project, PR, section, or action..." autoFocus />
          </div>

          <Command.List>
            <Command.Empty>No matching commands or systems.</Command.Empty>

            <Command.Group heading="Quick Actions">
              <Command.Item onSelect={() => run(onOpenTerminal)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Terminal size={14} /> Boot Interactive POSIX Shell
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>`</span>
              </Command.Item>
              <Command.Item onSelect={() => run(onToggleTheme)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                  Switch to {theme === 'dark' ? 'Daylight Paper' : 'Obsidian Dark'} Theme
                </span>
                <ArrowRight size={13} />
              </Command.Item>
              <Command.Item onSelect={() => run(onOpenCv)}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <FileText size={14} /> Preview Resume / Download PDF
                </span>
                <ArrowRight size={13} />
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  run(() => {
                    navigator.clipboard?.writeText(profile.email).catch(() => {});
                  })
                }
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Copy size={14} /> Copy Email ({profile.email})
                </span>
                <ArrowRight size={13} />
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Sections">
              {[
                ['hero', 'Overview / Top'],
                ['oss', 'Open-Source Ledger (SciPy & statsmodels)'],
                ['systems', 'Selected Systems'],
                ['lab', 'Active Lab & Archive'],
                ['about', 'Education, Stack & Timeline'],
                ['contact', 'Contact & Links'],
              ].map(([id, label]) => (
                <Command.Item key={id} onSelect={() => run(() => onJump(id))}>
                  <span>{label}</span>
                  <ArrowRight size={13} />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Flagship Systems">
              {flagshipProjects.map((p) => (
                <Command.Item key={p.id} onSelect={() => run(() => onSelectProject(p))}>
                  <span>
                    {p.index} · {p.title} — <span style={{ color: '#7f8796' }}>{p.subtitle}</span>
                  </span>
                  <ArrowRight size={13} />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Open-Source PRs">
              {ossContributions.slice(0, 5).map((o) => (
                <Command.Item
                  key={o.id}
                  onSelect={() => run(() => window.open(o.prUrl, '_blank', 'noreferrer'))}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <GitPullRequest size={13} />
                    {o.repo.split('/')[1]} {o.prNumber} ({o.status})
                  </span>
                  <ExternalLink size={12} />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="3D WebGL Manifold Quality">
              {['high', 'lite', 'off'].map((tier) => (
                <Command.Item key={tier} onSelect={() => run(() => onSetQuality(tier))}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Sparkles size={13} /> Set 3D Shaders: {tier.toUpperCase()}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
