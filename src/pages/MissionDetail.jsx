// src/pages/MissionDetail.jsx
// Full case study page for each project
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { ArrowLeft, ExternalLink, ArrowUpRight } from 'lucide-react'
import { getProjectById } from '../data/projects'
import GridBackground from '../components/GridBackground'
import Footer from '../components/Footer'

const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)


// Architecture pipeline component
function ArchPipeline({ steps }) {
  const TYPE_STYLES = {
    input:    { border: 'var(--border-active)', color: 'var(--text-secondary)' },
    process:  { border: 'var(--border-default)', color: 'var(--text-secondary)' },
    retrieve: { border: 'var(--cyan)', color: 'var(--cyan)', background: 'var(--cyan-dim)' },
    output:   { border: 'var(--green)', color: 'var(--green)', background: 'var(--green-dim)' },
  }

  return (
    <div
      className="arch-pipeline"
      role="img"
      aria-label="Architecture pipeline diagram"
    >
      {steps.map((step, i) => {
        const styles = TYPE_STYLES[step.type] || TYPE_STYLES.process
        return (
          <div key={step.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
            <div
              className="arch-node"
              style={{
                borderColor: styles.border,
                color: styles.color,
                background: styles.background || 'var(--bg-panel)',
              }}
            >
              {step.label}
            </div>
            {i < steps.length - 1 && (
              <div
                aria-hidden="true"
                style={{
                  width: 1,
                  height: 16,
                  background: 'var(--border-default)',
                  flexShrink: 0,
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// Challenge cards
function ChallengeList({ challenges }) {
  return (
    <div className="challenge-list">
      {challenges.map((c) => (
        <div key={c.title} className="challenge-item">
          <div className="challenge-item__title">{c.title}</div>
          <div className="challenge-item__desc">{c.desc}</div>
        </div>
      ))}
    </div>
  )
}

// Lessons list
function Lessons({ lessons }) {
  return (
    <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)', marginTop: 'var(--sp-4)' }}>
      {lessons.map((l) => (
        <li
          key={l}
          style={{
            display: 'flex',
            gap: 'var(--sp-3)',
            alignItems: 'flex-start',
            fontSize: 'var(--text-sm)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: 'var(--green)', flexShrink: 0, fontFamily: 'var(--font-mono)', marginTop: 2 }}>→</span>
          {l}
        </li>
      ))}
    </ul>
  )
}

const STATUS_CONFIG = {
  prototype: { label: 'PROTOTYPE', cls: 'badge--amber' },
  complete:  { label: 'COMPLETE',  cls: 'badge--green'  },
  learning:  { label: 'LEARNING BUILD', cls: 'badge--muted' },
  active:    { label: 'ACTIVE',    cls: 'badge--cyan'   },
}

export default function MissionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = getProjectById(id)

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  // Update document title
  useEffect(() => {
    if (project) {
      document.title = `${project.name} — Mohith Portfolio`
    }
    return () => {
      document.title = 'Mohith — Engineering Student | AI / ML / Full Stack'
    }
  }, [project])

  if (!project) {
    return (
      <main style={{ paddingTop: 'calc(60px + 4rem)', paddingBottom: '8rem' }}>
        <div className="container">
          <h1 style={{ fontSize: 'var(--text-3xl)', color: 'var(--text-primary)', marginBottom: 'var(--sp-4)' }}>
            Project not found
          </h1>
          <Link to="/" className="case-study__back">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </main>
    )
  }

  const statusCfg = STATUS_CONFIG[project.status] || STATUS_CONFIG.complete

  return (
    <>
      <GridBackground />
      <main className="case-study" id="main-content">
        <div className="container">

          {/* Back link */}
          <Link
            to="/"
            className="case-study__back"
            aria-label="Return to home"
            id="case-study-back"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All Projects
          </Link>

          {/* Hero */}
          <header className="case-study__hero">
            <div className="case-study__project-id font-mono">{project.num}</div>
            <h1 className="case-study__title">{project.name}</h1>
            <p className="case-study__tagline">{project.tagline}</p>

            <div className="case-study__meta-row" role="list" aria-label="Project metadata">
              <div className="case-study__meta-item" role="listitem">
                <span className="case-study__meta-key">Status</span>
                <span className={`badge ${statusCfg.cls}`} style={{ width: 'fit-content' }}>
                  <span className="status-dot" aria-hidden="true" />
                  {statusCfg.label}
                </span>
              </div>
              <div className="case-study__meta-item" role="listitem">
                <span className="case-study__meta-key">Domain</span>
                <span className="case-study__meta-val">{project.domain}</span>
              </div>
              <div className="case-study__meta-item" role="listitem">
                <span className="case-study__meta-key">Year</span>
                <span className="case-study__meta-val">{project.year}</span>
              </div>
              <div className="case-study__meta-item" role="listitem">
                <span className="case-study__meta-key">Context</span>
                <span className="case-study__meta-val">{project.context}</span>
              </div>
            </div>

            {/* Tech stack */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)', marginBottom: 'var(--sp-6)' }}>
              {project.tech.map((t) => (
                <span key={t} className="tag tag--active">{t}</span>
              ))}
            </div>

            {/* Links */}
            <div className="case-study__links">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                  aria-label={`View ${project.name} on GitHub`}
                  id={`case-${project.id}-github`}
                >
                  <GithubIcon size={13} aria-hidden="true" />
                  GitHub
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                  aria-label={`View ${project.name} live demo`}
                  id={`case-${project.id}-demo`}
                >
                  <ExternalLink size={13} aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {project.links.video && (
                <a
                  href={project.links.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--sm"
                  aria-label={`Watch ${project.name} walkthrough video`}
                >
                  <ArrowUpRight size={13} aria-hidden="true" />
                  Video
                </a>
              )}
            </div>
          </header>

          {/* ─── 01. PROBLEM ───────────────────────────────────────────────── */}
          <section className="case-study__section" aria-labelledby="section-problem">
            <div className="case-study__section-num font-mono">01 — PROBLEM</div>
            <h2 className="case-study__section-title" id="section-problem">What problem were we solving?</h2>
            <div className="case-study__body">
              <p>{project.problem}</p>
            </div>
          </section>

          {/* ─── 02. APPROACH ──────────────────────────────────────────────── */}
          <section className="case-study__section" aria-labelledby="section-approach">
            <div className="case-study__section-num font-mono">02 — APPROACH</div>
            <h2 className="case-study__section-title" id="section-approach">How did we approach it?</h2>
            <div className="case-study__body">
              <p>{project.approach}</p>
            </div>
          </section>

          {/* ─── 03. ARCHITECTURE ──────────────────────────────────────────── */}
          {project.architecture && project.architecture.length > 0 && (
            <section className="case-study__section" aria-labelledby="section-arch">
              <div className="case-study__section-num font-mono">03 — ARCHITECTURE</div>
              <h2 className="case-study__section-title" id="section-arch">System pipeline</h2>
              <ArchPipeline steps={project.architecture} />
            </section>
          )}

          {/* ─── 04. MY CONTRIBUTION ───────────────────────────────────────── */}
          <section className="case-study__section" aria-labelledby="section-contribution">
            <div className="case-study__section-num font-mono">04 — CONTRIBUTION</div>
            <h2 className="case-study__section-title" id="section-contribution">What I personally did</h2>
            <div className="case-study__body">
              <p>{project.myContribution}</p>
            </div>
          </section>

          {/* ─── 05. CHALLENGES ────────────────────────────────────────────── */}
          {project.challenges && project.challenges.length > 0 && (
            <section className="case-study__section" aria-labelledby="section-challenges">
              <div className="case-study__section-num font-mono">05 — CHALLENGES</div>
              <h2 className="case-study__section-title" id="section-challenges">What was hard</h2>
              <ChallengeList challenges={project.challenges} />
            </section>
          )}

          {/* ─── 06. OUTCOME ───────────────────────────────────────────────── */}
          <section className="case-study__section" aria-labelledby="section-outcome">
            <div className="case-study__section-num font-mono">06 — OUTCOME</div>
            <h2 className="case-study__section-title" id="section-outcome">What actually worked</h2>
            <div className="case-study__body">
              <p>{project.outcome}</p>
            </div>
          </section>

          {/* ─── 07. LESSONS ───────────────────────────────────────────────── */}
          {project.lessons && project.lessons.length > 0 && (
            <section className="case-study__section" aria-labelledby="section-lessons">
              <div className="case-study__section-num font-mono">07 — LESSONS</div>
              <h2 className="case-study__section-title" id="section-lessons">What I'd do differently</h2>
              <Lessons lessons={project.lessons} />
            </section>
          )}

          {/* ─── NAVIGATION ─────────────────────────────────────────────────── */}
          <div style={{
            paddingTop: 'var(--sp-16)',
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border-subtle)',
            marginTop: 'var(--sp-10)',
          }}>
            <Link
              to="/"
              className="btn btn--outline"
              id="case-study-back-bottom"
              aria-label="Back to all projects"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              All Projects
            </Link>

            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
                aria-label={`View ${project.name} source on GitHub`}
              >
                <GithubIcon size={14} aria-hidden="true" />
                View Source
              </a>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
