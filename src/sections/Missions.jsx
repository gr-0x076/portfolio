// src/sections/Missions.jsx
import { Link } from 'react-router-dom'
import { ArrowUpRight, GitBranch } from 'lucide-react'
import { getFeaturedProject, getOtherProjects } from '../data/projects'
import useScrollReveal from '../components/useScrollReveal'

const STATUS_CONFIG = {
  prototype: { label: 'PROTOTYPE', cls: 'badge--amber' },
  complete:  { label: 'COMPLETE',  cls: 'badge--green'  },
  learning:  { label: 'LEARNING BUILD', cls: 'badge--muted' },
  active:    { label: 'ACTIVE',    cls: 'badge--cyan'   },
}

// Inline pipeline visualization for the featured card
function ContextMeshPipeline() {
  const steps = [
    'VIDEO INPUT',
    'AUDIO TRANSCRIPTION',
    'OCR / VISUAL EXTRACTION',
    'DOCUMENT PROCESSING',
    'EMBEDDING + INDEXING',
    'CROSS-MODAL RETRIEVAL',
    'GROUNDED ANSWER',
  ]
  return (
    <div className="pipeline" aria-label="ContextMesh pipeline visualization">
      {steps.map((step, i) => (
        <div key={step}>
          <div className={`pipeline__node ${i === steps.length - 1 ? 'pipeline__node--active' : ''}`}>
            {step}
          </div>
          {i < steps.length - 1 && <div className="pipeline__conn" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}

function ProjectCard({ project, featured = false }) {
  const statusCfg = STATUS_CONFIG[project.status] || STATUS_CONFIG.complete
  const ref = useScrollReveal()

  return (
    <div ref={ref} className="anim-fade-up">
      <Link
        to={`/projects/${project.id}`}
        className={`project-card ${featured ? 'project-card--featured' : ''}`}
        aria-label={`View ${project.name} case study`}
        id={`project-${project.id}`}
      >
        <div className={featured ? 'project-card__featured-body' : 'project-card__body'}>
          <div className="project-card__meta">
            <span className="project-card__id font-mono">{project.num}</span>
            <span className={`badge ${statusCfg.cls}`}>
              <span className="status-dot" aria-hidden="true" />
              {statusCfg.label}
            </span>
            <span className="tag tag--active">{project.domain}</span>
          </div>

          <h3 className="project-card__name">{project.name}</h3>
          <p className="project-card__tagline">{project.tagline}</p>
          <p className="project-card__desc">{project.shortDesc}</p>

          <div className="project-card__tech" aria-label="Technologies used">
            {project.tech.slice(0, featured ? 8 : 4).map((t) => (
              <span key={t} className="tag tag--active">{t}</span>
            ))}
            {project.tech.length > (featured ? 8 : 4) && (
              <span className="tag">+{project.tech.length - (featured ? 8 : 4)}</span>
            )}
          </div>

          <div className="project-card__cta" aria-hidden="true">
            <span>View case study</span>
            <ArrowUpRight size={12} />
          </div>
        </div>

        {/* Visual panel — only for featured */}
        {featured && (
          <div className="project-card__visual" aria-hidden="true">
            <ContextMeshPipeline />
          </div>
        )}
      </Link>
    </div>
  )
}

export default function Missions() {
  const featured = getFeaturedProject()
  const others = getOtherProjects()
  const headerRef = useScrollReveal()

  return (
    <section className="section projects" id="projects" aria-label="Projects">
      <div className="container">
        <div className="section-label" aria-hidden="true">
          <span className="section-label__index">02</span>
          <div className="section-label__line" />
          <span className="section-label__text">Projects</span>
        </div>

        <div ref={headerRef} className="anim-fade-up" style={{ marginBottom: 'var(--sp-12)' }}>
          <h2 className="section-header">Things I've built</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginTop: 'var(--sp-4)', maxWidth: 560 }}>
            Each project represents a distinct engineering problem.
            Click any card for the full case study — problem, approach,
            architecture, challenges, and what I actually learned.
          </p>
        </div>

        {/* Featured project */}
        {featured && (
          <div className="projects__featured">
            <ProjectCard project={featured} featured />
          </div>
        )}

        {/* Grid of other projects */}
        <div className="projects__grid" role="list">
          {others.map((project, i) => (
            <div key={project.id} role="listitem">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
