// src/sections/Systems.jsx  (Skills section)
import { skillDomains } from '../data/skills'
import useScrollReveal from '../components/useScrollReveal'

const ACCENT_MAP = {
  blue:  'var(--blue)',
  green: 'var(--green)',
  amber: 'var(--amber)',
  muted: 'var(--text-muted)',
}

function SysModule({ domain, delay }) {
  const ref = useScrollReveal()

  return (
    <div ref={ref} className={`sys-module d${delay}`}>
      <div className="sys-module__header">
        <span
          className="sys-module__name"
          style={{ color: ACCENT_MAP[domain.accent] || 'var(--text-secondary)' }}
        >
          {domain.title}
        </span>
        <span className="sys-module__count">{domain.skills.length}</span>
      </div>

      <div className="sys-module__items" role="list">
        {domain.skills.map((skill) => (
          <div key={skill.name} className="sys-item" role="listitem">
            <div className="sys-item__name">{skill.name}</div>
            {skill.note && <div className="sys-item__note">{skill.note}</div>}
            {skill.projects.length > 0 && (
              <div className="sys-item__projs" aria-label={`Used in: ${skill.projects.join(', ')}`}>
                {skill.projects.map((p) => (
                  <span key={p} className="sys-item__proj">{p}</span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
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
            Organized by domain. Every technology is associated with
            a project where it was actually used — no percentage bars,
            no proficiency claims.
          </p>
        </div>

        <div className="systems__grid" role="list">
          {skillDomains.map((domain, i) => (
            <div key={domain.id} role="listitem">
              <SysModule domain={domain} delay={Math.min(i + 1, 8)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
