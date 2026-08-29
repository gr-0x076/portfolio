// src/sections/Hero.jsx
import { Mail } from 'lucide-react'

const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)

const LinkedinIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

export default function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="container">
        <div className="hero__inner">

          {/* Main content */}
          <div className="hero__content">
            <div className="hero__eyebrow">
              <div className="hero__eyebrow-line" aria-hidden="true" />
              <span className="hero__eyebrow-text">Engineering Student</span>
            </div>

            <h1 className="hero__name">Mohith</h1>

            <p className="hero__descriptor">
              Building <strong>intelligent systems</strong>, full-stack products,
              and <strong>AI-powered applications</strong> — from RAG pipelines
              to backend services to the models that power them.
            </p>

            <div className="hero__actions">
              <button
                className="btn btn--primary"
                onClick={scrollToProjects}
                id="hero-view-work"
                aria-label="View my projects"
              >
                View Projects
              </button>
              <button
                className="btn btn--outline"
                onClick={scrollToContact}
                id="hero-contact"
                aria-label="Get in touch"
              >
                Get in Touch
              </button>
              <a
                href="#"
                className="btn btn--outline"
                id="hero-resume"
                aria-label="Download resume (coming soon)"
                title="Resume — coming soon"
              >
                Resume ↗
              </a>
            </div>

            <div className="hero__links" aria-label="Social links">
              <a
                href="https://github.com/gr-0x076"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__link"
                aria-label="GitHub profile"
                id="hero-github"
              >
                <GithubIcon size={14} />
                GitHub
              </a>
              <div className="hero__link-sep" aria-hidden="true" />
              <a
                href="https://www.linkedin.com/in/mohith-gr-b25a6a34b"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__link"
                aria-label="LinkedIn profile"
                id="hero-linkedin"
              >
                <LinkedinIcon size={14} />
                LinkedIn
              </a>
              <div className="hero__link-sep" aria-hidden="true" />
              <a
                href="mailto:grmohith06@gmail.com"
                className="hero__link"
                aria-label="Send email"
                id="hero-email"
              >
                <Mail size={14} aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Status panel */}
          <aside className="hero__panel" aria-label="Current status">
            <div className="hero__panel-header">
              <span>// STATUS</span>
            </div>

            <div className="hero__panel-row">
              <span className="hero__panel-key">STATUS</span>
              <span className="hero__panel-val hero__panel-val--green">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span className="status-dot status-dot--pulse" aria-hidden="true" style={{ background: 'var(--green)', width: 5, height: 5, borderRadius: '50%', display: 'inline-block' }} />
                  ACTIVE
                </span>
              </span>
            </div>

            <div className="hero__panel-row">
              <span className="hero__panel-key">FOCUS</span>
              <span className="hero__panel-val">AI / ML / RAG</span>
            </div>

            <div className="hero__panel-row">
              <span className="hero__panel-key">STACK</span>
              <span className="hero__panel-val">Python · React · Flask</span>
            </div>

            <div className="hero__panel-row">
              <span className="hero__panel-key">LOCATION</span>
              <span className="hero__panel-val">India</span>
            </div>

            <div className="hero__panel-row">
              <span className="hero__panel-key">MODE</span>
              <span className="hero__panel-val">LEARNING → BUILDING → SHIPPING</span>
            </div>

            <div className="hero__panel-row" style={{ borderBottom: 'none', paddingTop: 'var(--sp-3)' }}>
              <span className="hero__panel-key">EDUCATION</span>
              <span className="hero__panel-val" style={{ textAlign: 'right', lineHeight: 1.5 }}>
                Scaler SoT<br />
                IIT Madras BS
              </span>
            </div>
          </aside>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">scroll</span>
      </div>
    </section>
  )
}
