import { useState } from 'react';
import { Command, Menu, Moon, Sparkles, Sun, Terminal, X } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_ITEMS = [
  { id: 'oss', label: 'OSS' },
  { id: 'systems', label: 'Systems' },
  { id: 'lab', label: 'Lab' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  scrolled,
  activeSection,
  theme,
  onToggleTheme,
  quality,
  onCycleQuality,
  onOpenPalette,
  onOpenTerminal,
  onJump,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setMobileOpen(false);
    onJump(id);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a
            href="#hero"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              handleNav('hero');
            }}
            data-cursor="TOP"
          >
            <span className="nav-brand-dot" aria-hidden="true" />
            <span className="nav-brand-handle">{profile.handle}</span>
            <span className="nav-brand-tag">/ BLR</span>
          </a>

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
              className="nav-pill nav-icon-pill"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Daylight Paper theme' : 'Switch to Obsidian Dark theme'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              data-cursor={theme === 'dark' ? 'PAPER' : 'DARK'}
            >
              {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
            </button>

            <button
              type="button"
              className="nav-pill nav-desktop-only"
              onClick={onCycleQuality}
              title="Toggle 3D WebGL manifold quality (High / Lite / Off)"
              data-cursor="3D"
            >
              <Sparkles size={12} />
              <span>3D: {quality.toUpperCase()}</span>
            </button>

            <button
              type="button"
              className="nav-pill nav-desktop-only"
              onClick={onOpenPalette}
              title="Open command palette"
              data-cursor="⌘K"
            >
              <Command size={12} />
              <span>Search</span>
              <span className="nav-pill-kbd">⌘K</span>
            </button>

            <button
              type="button"
              className="nav-pill nav-pill-accent nav-desktop-only"
              onClick={onOpenTerminal}
              title="Open interactive POSIX shell (`)"
              data-cursor="RUN"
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
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-drawer-links">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="mobile-drawer-link"
                onClick={() => handleNav(item.id)}
              >
                {item.label}
                <span>0{idx + 1}</span>
              </button>
            ))}
          </div>

          <div className="mobile-drawer-actions">
            <button
              type="button"
              className="nav-pill nav-pill-accent"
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
              {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
              {theme === 'dark' ? 'Daylight Paper' : 'Obsidian Dark'}
            </button>
            <button type="button" className="nav-pill" onClick={onCycleQuality}>
              <Sparkles size={12} />
              3D: {quality.toUpperCase()}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
