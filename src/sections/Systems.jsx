// src/sections/Systems.jsx  (Skills section)
// Fix: removed wrapper divs that broke grid layout.
// Each sys-module is now a direct child of systems__grid.
import { skillDomains } from '../data/skills'
import useScrollReveal from '../components/useScrollReveal'

const ACCENT_CLR = {
  blue:  'var(--blue)',
  green: 'var(--green)',
  amber: 'var(--amber)',
  muted: 'var(--text-secondary)',
}

function SysModule({ domain, delayClass }) {
  const ref = useScrollReveal()
  const accent = ACCENT_CLR[domain.accent] || 'var(--text-secondary)'

  return (
    <article
      ref={ref}
      className={`sys-module ${delayClass}`}
      aria-label={`${domain.title} skills`}
    >
      {/* Header */}
      <div className="sys-module__header">
        <span className="sys-module__name" style={{ color: accent }}>
          {domain.title}
        </span>
        <span className="sys-module__count">{domain.skills.length}</span>
      </div>

      {/* Items */}
      <ul className="sys-module__items">
        {domain.skills.map((skill) => (
          <li key={skill.name} className="sys-item">
            <span className="sys-item__name">{skill.name}</span>
            {skill.note && (
              <span className="sys-item__note">{skill.note}</span>
            )}
            {skill.projects.length > 0 && (
              <div className="sys-item__projs">
                {skill.projects.map((p) => (
                  <span key={p} className="sys-item__proj">{p}</span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Systems() {
  const hdrRef = useScrollReveal()

  return (
    <section className="section systems" id="systems" aria-label="Skills and technologies">
      <div className="container">
        <div className="section-label">
          <span className="section-label__num">03</span>
          <div className="section-label__sep" aria-hidden="true" />
          <span className="section-label__text">Systems</span>
        </div>

        <div ref={hdrRef} style={{ marginBottom: 'var(--sp-10)' }}>
          <h2 className="section-header">What I work with</h2>
          <p className="section-sub">
            Organized by domain. Every technology is tied to
            a project where it was actually used — no percentage bars,
            no proficiency claims.
          </p>
        </div>

        {/* Direct children = grid items. No extra wrapper divs. */}
        <div className="systems__grid">
          {skillDomains.map((domain, i) => (
            <SysModule
              key={domain.id}
              domain={domain}
              delayClass={`d${Math.min(i + 1, 8)}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
