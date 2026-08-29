// src/sections/Hero.jsx
import { useState } from 'react'

const GithubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const MailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
    <polyline points="22,6 12,13 2,6"/>
  </svg>
)

const ArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7"/>
    <polyline points="7 7 17 7 17 17"/>
  </svg>
)

// The one memorable interaction: status rows with hover detail
const STATUS_ROWS = [
  {
    key:     'STATUS',
    val:     'ACTIVE',
    color:   'green',
    tooltip: 'Available for internships and hackathons',
  },
  {
    key:     'DEGREE',
    val:     'B.Eng CS · BS Data Sci',
    color:   null,
    tooltip: 'Scaler SoT · IIT Madras',
  },
  {
    key:     'FOCUS',
    val:     'AI / ML / RAG',
    color:   'blue',
    tooltip: 'Retrieval, agents, backend systems',
  },
  {
    key:     'STACK',
    val:     'Python · React · Flask',
    color:   null,
    tooltip: 'And the libraries that do the actual work',
  },
  {
    key:     'LOCATION',
    val:     'India',
    color:   null,
    tooltip: null,
  },
  {
    key:     'MODE',
    val:     'LEARNING  →  BUILDING  →  SHIPPING',
    color:   null,
    tooltip: 'In that order, usually at the same time',
  },
]

function HeroPanel() {
  const [hoveredRow, setHoveredRow] = useState(null)

  return (
    <aside className="hero__panel" aria-label="Current status">
      <div className="hero__panel-title">
        <span className="hero__panel-title-text">SYSTEM STATUS</span>
        <span className="hero__panel-title-dot" aria-hidden="true" />
      </div>
      <div className="hero__panel-rows">
        {STATUS_ROWS.map(({ key, val, color, tooltip }) => (
          <div
            key={key}
            className="hero__row"
            onMouseEnter={() => setHoveredRow(key)}
            onMouseLeave={() => setHoveredRow(null)}
            role="row"
          >
            <span className="hero__row-key">{key}</span>
            <span
              className={`hero__row-val${color === 'green' ? ' hero__row-val--green' : color === 'blue' ? ' hero__row-val--blue' : ''}`}
            >
              {key === 'STATUS' && (
                <span
                  className="dot dot--pulse"
                  style={{ background: 'var(--green)', display: 'inline-block', marginRight: 6 }}
                  aria-hidden="true"
                />
              )}
              {val}
            </span>
            {tooltip && hoveredRow === key && (
              <div className="hero__row-tooltip" role="tooltip">
                {tooltip}
              </div>
            )}
          </div>
        ))}
      </div>
    </aside>
  )
}

// Orbital SVG — thin ellipse with slow-moving telemetry dot
function OrbitalSVG() {
  return (
    <div className="hero__orbital-wrap" aria-hidden="true">
      <svg
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
      >
        {/* Outer orbital ellipse */}
        <ellipse
          cx="260" cy="260"
          rx="240" ry="120"
          stroke="rgba(74, 158, 255, 0.35)"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          transform="rotate(-20 260 260)"
        />
        {/* Inner orbital ellipse */}
        <ellipse
          cx="260" cy="260"
          rx="160" ry="80"
          stroke="rgba(74, 158, 255, 0.2)"
          strokeWidth="0.5"
          transform="rotate(-20 260 260)"
        />
        {/* Crosshair center */}
        <line x1="250" y1="260" x2="270" y2="260" stroke="rgba(74,158,255,0.4)" strokeWidth="0.5"/>
        <line x1="260" y1="250" x2="260" y2="270" stroke="rgba(74,158,255,0.4)" strokeWidth="0.5"/>
        {/* Telemetry tick marks */}
        <line x1="500" y1="255" x2="500" y2="265" stroke="rgba(74,158,255,0.3)" strokeWidth="0.5"/>
        <line x1="20"  y1="255" x2="20"  y2="265" stroke="rgba(74,158,255,0.3)" strokeWidth="0.5"/>
        <line x1="255" y1="20"  x2="265" y2="20"  stroke="rgba(74,158,255,0.3)" strokeWidth="0.5"/>
        <line x1="255" y1="500" x2="265" y2="500" stroke="rgba(74,158,255,0.3)" strokeWidth="0.5"/>
        {/* Coordinate labels */}
        <text x="505" y="263" fontSize="6" fill="rgba(74,158,255,0.35)" fontFamily="monospace">090°</text>
        <text x="4"   y="263" fontSize="6" fill="rgba(74,158,255,0.35)" fontFamily="monospace">270°</text>
        <text x="255" y="14"  fontSize="6" fill="rgba(74,158,255,0.35)" fontFamily="monospace">000°</text>
        <text x="255" y="514" fontSize="6" fill="rgba(74,158,255,0.35)" fontFamily="monospace">180°</text>

        {/* Moving telemetry dot — animated along outer ellipse via CSS */}
        <circle
          r="4"
          fill="rgba(74,158,255,0.9)"
          style={{
            offsetPath: 'ellipse(240px 120px at 260px 260px)',
            transform: 'rotate(-20deg)',
            transformOrigin: '260px 260px',
            animation: 'orbit-travel 28s linear infinite',
          }}
        />
        {/* Glow on dot */}
        <circle
          r="8"
          fill="rgba(74,158,255,0.15)"
          style={{
            offsetPath: 'ellipse(240px 120px at 260px 260px)',
            transform: 'rotate(-20deg)',
            transformOrigin: '260px 260px',
            animation: 'orbit-travel 28s linear infinite',
          }}
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (sel) => document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <OrbitalSVG />
      <div className="container">
        <div className="hero__grid">
          {/* Left — primary content */}
          <div className="hero__content">
            <div className="hero__mission-id">
              <div className="hero__mission-line" aria-hidden="true" />
              <span className="hero__mission-text">MISSION CONTROL — ACTIVE</span>
            </div>

            <h1 className="hero__name">MOHITH</h1>

            <p className="hero__role">
              Software and <strong>AI/ML engineer</strong> in training —
              building retrieval systems, classifiers, and backend
              applications with <strong>Python</strong>, <strong>React</strong>, and
              the tools that actually ship.
            </p>

            <div className="hero__actions">
              <button
                className="btn btn--primary"
                onClick={() => scrollTo('#projects')}
                id="hero-view-projects"
                aria-label="View selected projects"
              >
                View Projects
              </button>
              <a
                href="https://github.com/gr-0x076"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                id="hero-github"
                aria-label="View GitHub profile"
              >
                <GithubIcon />
                GitHub
              </a>
            </div>

            <div className="hero__externals" aria-label="Contact links">
              <a
                href="https://www.linkedin.com/in/mohith-gr-b25a6a34b"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__ext-link"
                aria-label="LinkedIn profile"
                id="hero-linkedin"
              >
                <LinkedinIcon />
                LinkedIn
              </a>
              <div className="hero__ext-sep" aria-hidden="true" />
              <a
                href="mailto:grmohith06@gmail.com"
                className="hero__ext-link"
                aria-label="Email"
                id="hero-email"
              >
                <MailIcon />
                grmohith06@gmail.com
              </a>
            </div>
          </div>

          {/* Right — status panel */}
          <HeroPanel />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-label">scroll</span>
      </div>
    </section>
  )
}
