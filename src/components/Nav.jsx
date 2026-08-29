// src/components/Nav.jsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const NAV_LINKS = [
  { href: '#about',    label: 'About'    },
  { href: '#projects', label: 'Projects' },
  { href: '#skills',   label: 'Skills'   },
  { href: '#journey',  label: 'Journey'  },
  { href: '#contact',  label: 'Contact'  },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false)
  }, [location])

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.classList.add('no-scroll')
    } else {
      document.body.classList.remove('no-scroll')
    }
    return () => document.body.classList.remove('no-scroll')
  }, [drawerOpen])

  const handleNavClick = (href) => {
    setDrawerOpen(false)
    if (!isHome) {
      // Navigate home first, then scroll
      window.location.href = `/${href}`
      return
    }
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`} role="banner">
        <div className="container nav__inner">
          {/* Logo */}
          <Link
            to="/"
            className="nav__logo"
            aria-label="Mohith — Home"
          >
            mohith.gr
          </Link>

          {/* Desktop links */}
          <nav aria-label="Primary navigation">
            <ul className="nav__links" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    className="nav__link"
                    onClick={() => handleNavClick(link.href)}
                    aria-label={`Navigate to ${link.label}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resume CTA */}
          <a
            href="#"
            className="nav__cta"
            aria-label="Download resume (coming soon)"
            title="Resume — coming soon"
          >
            Resume ↗
          </a>

          {/* Hamburger */}
          <button
            className={`nav__menu-btn ${drawerOpen ? 'open' : ''}`}
            onClick={() => setDrawerOpen(!drawerOpen)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`nav__drawer ${drawerOpen ? 'open' : ''}`}
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav aria-label="Mobile navigation">
          <ul role="list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <button
                  className="nav__drawer-link"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href="#"
                className="nav__drawer-link"
                style={{ opacity: 0.5 }}
                title="Coming soon"
              >
                Resume ↗
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  )
}
