// src/sections/Missions.jsx  (Projects section)
import { Link } from 'react-router-dom'
import { getFeaturedProject, getOtherProjects } from '../data/projects'
import useScrollReveal from '../components/useScrollReveal'

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7"/>
    <polyline points="7 7 17 7 17 17"/>
  </svg>
)

const STATUS_MAP = {
  prototype: { label: 'PROTOTYPE', cls: 'badge--amber' },
  complete:  { label: 'COMPLETE',  cls: 'badge--green'  },
  learning:  { label: 'LEARNING',  cls: 'badge--muted'  },
  active:    { label: 'ACTIVE',    cls: 'badge--blue'   },
}

// Inline pipeline visualization for ContextMesh
function CMPipeline() {
  const nodes = [
    { l: 'VIDEO INPUT',                   t: 'input'    },
    { l: 'Whisper — Audio + Timestamps',  t: 'process'  },
    { l: 'OCR — On-screen Text',          t: 'process'  },
    { l: 'Embedding + FAISS Index',       t: 'process'  },
    { l: 'Cross-modal Retrieval',         t: 'retrieve' },
    { l: 'Grounded Answer + Citations',   t: 'output'   },
  ]
  return (
    <div className="pipeline" aria-label="ContextMesh architecture pipeline">
      {nodes.map((n, i) => (
        <div key={n.l}>
          <div className={`pipeline__node${n.t === 'output' ? ' pipeline__node--out' : ''}`}>
            {n.l}
          </div>
          {i < nodes.length - 1 && <div className="pipeline__conn" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}

function FeaturedCard({ project }) {
  const ref = useScrollReveal()
  const statusCfg = STATUS_MAP[project.status] || STATUS_MAP.complete

  return (
    <div ref={ref}>
      <Link
        to={`/projects/${project.id}`}
        className="proj-featured"
        aria-label={`View ${project.name} case study`}
        id={`project-${project.id}`}
      >
        <div className="proj-featured__body">
          <div>
            <div className="proj-meta">
              <span className="proj-id mono">{project.missionId}</span>
              <span className={`badge ${statusCfg.cls}`}>
                <span className="dot" aria-hidden="true" />
                {statusCfg.label}
              </span>
              <span className="tag tag--lit">{project.domain}</span>
            </div>

            <div className="proj-name">{project.name}</div>
            <p className="proj-tagline">{project.tagline}</p>
            <p className="proj-desc">{project.shortDesc}</p>
            <div className="proj-tech">
              {project.tech.map((t) => <span key={t} className="tag tag--lit">{t}</span>)}
            </div>
          </div>

          <div className="proj-cta">
            <span>View case study</span>
            <ArrowUpRight />
          </div>
        </div>

        <div className="proj-featured__visual" aria-hidden="true">
          <CMPipeline />
        </div>
      </Link>
    </div>
  )
}

function ProjectCard({ project }) {
  const ref = useScrollReveal()
  const statusCfg = STATUS_MAP[project.status] || STATUS_MAP.complete

  return (
    <div ref={ref}>
      <Link
        to={`/projects/${project.id}`}
        className="proj-card"
        aria-label={`View ${project.name} case study`}
        id={`project-${project.id}`}
      >
        <div>
          <div className="proj-meta" style={{ marginBottom: 'var(--sp-4)' }}>
            <span className="proj-id mono" style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-dim)' }}>
              {project.missionId}
            </span>
            <span className={`badge ${statusCfg.cls}`}>
              <span className="dot" aria-hidden="true" />
              {statusCfg.label}
            </span>
          </div>

          <div className="proj-name--sm">{project.name}</div>
          <p className="proj-tagline" style={{ fontSize: 'var(--text-xs)', marginBottom: 'var(--sp-3)' }}>
            {project.oneLiner}
          </p>

          <div className="proj-tech" style={{ marginBottom: 'var(--sp-4)' }}>
            {project.tech.slice(0, 4).map((t) => <span key={t} className="tag">{t}</span>)}
            {project.tech.length > 4 && (
              <span className="tag">+{project.tech.length - 4}</span>
            )}
          </div>
        </div>

        <div className="proj-cta">
          <span>Case study</span>
          <ArrowUpRight />
        </div>
      </Link>
    </div>
  )
}

export default function Missions() {
  const featured = getFeaturedProject()
  const others   = getOtherProjects()
  const hdrRef   = useScrollReveal()

  return (
    <section className="section projects" id="projects" aria-label="Selected projects">
      <div className="container">
        <div className="section-label">
          <span className="section-label__num">02</span>
          <div className="section-label__sep" aria-hidden="true" />
          <span className="section-label__text">Selected Work</span>
        </div>

        <div ref={hdrRef} style={{ marginBottom: 'var(--sp-10)' }}>
          <h2 className="section-header">Projects</h2>
          <p className="section-sub">
            Four projects. Each one taught something concrete.
            Click any card for the full case study — problem, architecture,
            what actually worked, and what I'd do differently.
          </p>
        </div>

        {/* Featured */}
        {featured && (
          <div style={{ marginBottom: 'var(--sp-4)' }}>
            <FeaturedCard project={featured} />
          </div>
        )}

        {/* Grid */}
        <div className="projects__grid" role="list">
          {others.map((p) => (
            <div key={p.id} role="listitem">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
