// src/components/Nav.jsx
import { useState, useEffect } from 'react'

const NAV_ITEMS = [
  { label: 'Projects', target: '#projects' },
  { label: 'Systems',  target: '#systems'  },
  { label: 'About',    target: '#about'    },
  { label: 'Journey',  target: '#journey'  },
  { label: 'Contact',  target: '#contact'  },
]

function scrollTo(selector) {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Nav() {
  const [scrolled, setScrolled]     = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', drawerOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [drawerOpen])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleNav = (target) => {
    setDrawerOpen(false)
    setTimeout(() => scrollTo(target), drawerOpen ? 320 : 0)
  }

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <div className="container nav__inner">
          {/* Logo */}
          <button
            className="nav__logo"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            id="nav-logo"
          >
            mohith<span>.</span>gr
          </button>

          {/* Desktop links */}
          <div className="nav__links" role="list">
            {NAV_ITEMS.map(({ label, target }) => (
              <button
                key={label}
                className="nav__link"
                onClick={() => handleNav(target)}
                role="listitem"
                id={`nav-${label.toLowerCase()}`}
                aria-label={`Navigate to ${label} section`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Resume — placeholder, disabled until PDF exists */}
          <span
            className="nav__resume"
            style={{ opacity: 0.4, cursor: 'not-allowed' }}
            title="Resume — coming soon"
            aria-disabled="true"
          >
            Resume
          </span>

          {/* Mobile burger */}
          <button
            className={`nav__burger${drawerOpen ? ' open' : ''}`}
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            id="nav-burger"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <nav
        className={`nav__drawer${drawerOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        {NAV_ITEMS.map(({ label, target }) => (
          <button
            key={label}
            className="nav__drawer-link"
            onClick={() => handleNav(target)}
            tabIndex={drawerOpen ? 0 : -1}
          >
            {label}
          </button>
        ))}
      </nav>
    </>
  )
}
