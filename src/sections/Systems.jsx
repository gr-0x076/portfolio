// src/sections/Systems.jsx
import { skillDomains } from '../data/skills'
import useScrollReveal from '../components/useScrollReveal'

const COLOR_MAP = {
  green: 'var(--green)',
  cyan:  'var(--cyan)',
  amber: 'var(--amber)',
  muted: 'var(--text-muted)',
}

function SkillDomain({ domain, delay }) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`skill-domain anim-fade-up delay-${delay}`}
      role="region"
      aria-label={`${domain.title} skills`}
    >
      <div className="skill-domain__header">
        <span
          className="skill-domain__title"
          style={{ color: COLOR_MAP[domain.color] || 'var(--text-secondary)' }}
        >
          {domain.title}
        </span>
        <span className="skill-domain__count font-mono">
          {domain.skills.length} items
        </span>
      </div>

      <ul className="skill-domain__list" role="list">
        {domain.skills.map((skill) => (
          <li key={skill.name} className="skill-item">
            <span className="skill-item__name">{skill.name}</span>
            {skill.projects.length > 0 && (
              <div className="skill-item__projects" aria-label={`Used in: ${skill.projects.join(', ')}`}>
                {skill.projects.map((proj) => (
                  <span key={proj} className="skill-item__proj">{proj}</span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Systems() {
  const headerRef = useScrollReveal()

  return (
    <section className="section skills" id="skills" aria-label="Skills and technologies">
      <div className="container">
        <div className="section-label" aria-hidden="true">
          <span className="section-label__index">03</span>
          <div className="section-label__line" />
          <span className="section-label__text">Skills</span>
        </div>

        <div ref={headerRef} className="anim-fade-up" style={{ marginBottom: 'var(--sp-12)' }}>
          <h2 className="section-header">What I work with</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginTop: 'var(--sp-4)', maxWidth: 560 }}>
            Organized by domain. Each skill is shown alongside the projects
            where it was actually used — no arbitrary proficiency scores.
          </p>
        </div>

        <div className="skills__grid" role="list">
          {skillDomains.map((domain, i) => (
            <div key={domain.id} role="listitem">
              <SkillDomain domain={domain} delay={Math.min(i + 1, 8)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
