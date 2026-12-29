import { useState } from 'react';
import { Command, Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_ITEMS = [
  { id: 'oss', label: 'OSS', num: '01' },
  { id: 'systems', label: 'Systems', num: '02' },
  { id: 'lab', label: 'Lab', num: '03' },
  { id: 'about', label: 'About', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
];

export default function Navbar({
  scrolled,
  activeSection,
  theme,
  onToggleTheme,
  onOpenPalette,
  onOpenTerminal,
  onJump,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection);
  const chapterText = activeNav ? `${activeNav.num}/05 · ${activeNav.label.toUpperCase()}` : '00/05 · INDEX';

  const handleNav = (id) => {
    setMobileOpen(false);
    onJump(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <div className="nav-brand-group">
            <a
              href="#hero"
              className="nav-brand"
              onClick={(e) => {
                e.preventDefault();
                handleNav('hero');
              }}
            >
              <span className="nav-brand-mark" aria-hidden="true" />
              <span className="nav-brand-handle">{profile.handle}</span>
            </a>
            <span className="nav-chapter nav-desktop-only" aria-live="polite">
              {chapterText}
            </span>
          </div>

          {/* Floating Refractive Frosted Pill (restrained Liquid Glass) */}
          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={theme === 'light' ? 'Switch to Matte Graphite dark theme' : 'Switch to Stone Paper light theme'}
              className={`theme-switch has-tooltip ${theme === 'dark' ? 'is-dark' : ''}`}
              data-tooltip={theme === 'light' ? 'Matte Graphite' : 'Stone Paper'}
              onClick={onToggleTheme}
            >
              <span className="theme-switch-track" aria-hidden="true">
                <Sun size={11} className="theme-switch-icon-l" />
                <Moon size={11} className="theme-switch-icon-r" />
                <span className="theme-switch-thumb" />
              </span>
            </button>

            <button
              type="button"
              className="nav-pill nav-desktop-only has-tooltip"
              data-tooltip="Search projects & PRs"
              onClick={onOpenPalette}
            >
              <Command size={12} />
              <span>Search</span>
              <span className="nav-pill-kbd">⌘K</span>
            </button>

            <button
              type="button"
              className="nav-pill nav-desktop-only has-tooltip"
              data-tooltip="POSIX shell (press `)"
              onClick={onOpenTerminal}
            >
              <Terminal size={12} />
              <span>Shell</span>
            </button>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="mobile-drawer"
          role="dialog"
          aria-label="Mobile navigation"
          data-lenis-prevent
        >
          <div className="mobile-drawer-links">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mobile-drawer-link"
                onClick={() => handleNav(item.id)}
              >
                {item.label}
                <span>{item.num}</span>
              </button>
            ))}
          </div>

          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="nav-pill"
              onClick={() => {
                setMobileOpen(false);
                onOpenTerminal();
              }}
            >
              <Terminal size={12} />
              Open Shell
            </button>
            <button
              type="button"
              className="nav-pill"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
            >
              <Command size={12} />
              Command Menu
            </button>
            <button type="button" className="nav-pill" onClick={onToggleTheme}>
              {theme === 'light' ? <Moon size={12} /> : <Sun size={12} />}
              {theme === 'light' ? 'Matte Graphite' : 'Stone Paper'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
