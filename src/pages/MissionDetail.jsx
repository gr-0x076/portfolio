// src/pages/MissionDetail.jsx
import { useParams, Link } from 'react-router-dom'
import { useEffect } from 'react'
import { getProjectById } from '../data/projects'
import OrbitalBackground from '../components/OrbitalBackground'
import Footer from '../components/Footer'

const ArrowLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
)

const GithubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

const STATUS_MAP = {
  prototype: { label: 'PROTOTYPE', cls: 'badge--amber' },
  complete:  { label: 'COMPLETE',  cls: 'badge--green'  },
  learning:  { label: 'LEARNING',  cls: 'badge--muted'  },
  active:    { label: 'ACTIVE',    cls: 'badge--blue'   },
}

function ArchFlow({ steps }) {
  if (!steps?.length) return null
  const TYPE_MAP = {
    input:    'arch-node--input',
    retrieve: 'arch-node--retrieve',
    output:   'arch-node--output',
    process:  '',
  }
  return (
    <div className="arch-flow" role="img" aria-label="Architecture diagram">
      {steps.map((step, i) => (
        <div key={step.label}>
          <div className={`arch-node ${TYPE_MAP[step.type] || ''}`}>{step.label}</div>
          {i < steps.length - 1 && <div className="arch-conn" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}

function CaseSection({ num, title, id, children }) {
  return (
    <section className="case__section" aria-labelledby={id}>
      <div className="case__section-label">{num}</div>
      <h2 className="case__section-title" id={id}>{title}</h2>
      {children}
    </section>
  )
}

export default function MissionDetail() {
  const { id } = useParams()
  const project = getProjectById(id)

  useEffect(() => { window.scrollTo(0, 0) }, [id])

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — Mohith`
    }
    return () => { document.title = 'Mohith — Software & AI Engineer' }
  }, [project])

  if (!project) {
    return (
      <main style={{ paddingTop: 'calc(58px + 4rem)', paddingBottom: '8rem' }}>
        <div className="container">
          <h1 style={{ color: 'var(--text-primary)', marginBottom: '1.5rem' }}>Project not found</h1>
          <Link to="/" className="case__back"><ArrowLeft /> All Projects</Link>
        </div>
      </main>
    )
  }

  const statusCfg = STATUS_MAP[project.status] || STATUS_MAP.complete

  return (
    <>
      <OrbitalBackground />
      <main className="case" id="main-content">
        <div className="container" style={{ maxWidth: 840 }}>

          {/* Back */}
          <Link
            to="/"
            className="case__back"
            id="case-back"
            aria-label="Return to all projects"
          >
            <ArrowLeft />
            All Projects
          </Link>

          {/* Header */}
          <header>
            <div className="case__mission-id">{project.missionId}</div>
            <h1 className="case__title">{project.name}</h1>
            <p className="case__tagline">{project.tagline}</p>

            {/* Metadata chips */}
            <div className="case__meta">
              <div className="case__meta-chip">
                <div className="case__meta-key">Status</div>
                <span className={`badge ${statusCfg.cls}`} style={{ display: 'inline-flex' }}>
                  <span className="dot" aria-hidden="true" />
                  {statusCfg.label}
                </span>
              </div>
              <div className="case__meta-chip">
                <div className="case__meta-key">Domain</div>
                <div className="case__meta-val">{project.domain}</div>
              </div>
              <div className="case__meta-chip">
                <div className="case__meta-key">Year</div>
                <div className="case__meta-val">{project.year}</div>
              </div>
              <div className="case__meta-chip">
                <div className="case__meta-key">Context</div>
                <div className="case__meta-val">{project.context}</div>
              </div>
            </div>

            {/* Tech stack */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)', marginBottom: 'var(--sp-6)' }}>
              {project.tech.map((t) => <span key={t} className="tag tag--lit">{t}</span>)}
            </div>

            {/* Links — only real ones */}
            {(project.links.github || project.links.demo) && (
              <div className="case__links">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                    id={`case-${project.id}-github`}
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <GithubIcon />
                    GitHub
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                    aria-label={`View live demo of ${project.name}`}
                  >
                    <ExternalIcon />
                    Live Demo
                  </a>
                )}
              </div>
            )}
          </header>

          {/* 01 — Problem */}
          <CaseSection num="01 — PROBLEM" title="What problem were we solving?" id="section-problem">
            <div className="case__body"><p>{project.problem}</p></div>
          </CaseSection>

          {/* 02 — Goal */}
          {project.goal && (
            <CaseSection num="02 — GOAL" title="What was the system supposed to achieve?" id="section-goal">
              <div className="case__body"><p>{project.goal}</p></div>
            </CaseSection>
          )}

          {/* 03 — Architecture */}
          {project.architecture?.length > 0 && (
            <CaseSection num="03 — ARCHITECTURE" title="System pipeline" id="section-arch">
              <ArchFlow steps={project.architecture} />
            </CaseSection>
          )}

          {/* 04 — Approach */}
          <CaseSection num="04 — APPROACH" title="How did we build it?" id="section-approach">
            <div className="case__body"><p>{project.approach}</p></div>
          </CaseSection>

          {/* 05 — My contribution */}
          <CaseSection num="05 — CONTRIBUTION" title="What I personally did" id="section-contribution">
            <div className="case__body"><p>{project.myContribution}</p></div>
          </CaseSection>

          {/* 06 — Challenges */}
          {project.challenges?.length > 0 && (
            <CaseSection num="06 — CHALLENGES" title="What was hard" id="section-challenges">
              <div className="challenges">
                {project.challenges.map((c) => (
                  <div key={c.title} className="challenge">
                    <div className="challenge__title">{c.title}</div>
                    <div className="challenge__desc">{c.desc}</div>
                  </div>
                ))}
              </div>
            </CaseSection>
          )}

          {/* 07 — Outcome */}
          <CaseSection num="07 — OUTCOME" title="What actually worked" id="section-outcome">
            <div className="case__body"><p>{project.outcome}</p></div>
          </CaseSection>

          {/* 08 — Lessons */}
          {project.lessons?.length > 0 && (
            <CaseSection num="08 — LESSONS" title="What I'd do differently" id="section-lessons">
              <div className="lessons">
                {project.lessons.map((l) => (
                  <div key={l} className="lesson">{l}</div>
                ))}
              </div>
            </CaseSection>
          )}

          {/* Bottom nav */}
          <div className="case__nav">
            <Link to="/" className="btn btn--outline" id="case-back-bottom" aria-label="Return to all projects">
              <ArrowLeft />
              All Projects
            </Link>
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                aria-label={`View ${project.name} source code`}
              >
                <GithubIcon />
                Source Code
              </a>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
