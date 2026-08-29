// src/sections/BuildLog.jsx
import useScrollReveal from '../components/useScrollReveal'

const buildLogEntries = [
  {
    id: 'bl-1',
    event: 'Hackathon',
    year: '2025',
    title: 'ContextMesh',
    tagline: 'Multimodal RAG system for video, speech, images, and documents.',
    status: 'prototype',
    statusLabel: 'PROTOTYPE',
    what_i_did: 'Led system architecture and integration. Implemented audio transcription pipeline with timestamps, OCR extraction, retrieval grounding, and drove the project to a working state under time pressure.',
    what_we_built: 'A working multimodal RAG system that could answer questions about video content with provenance — citing exactly where in the video the answer came from.',
    outcome: 'Functioning prototype delivered within the hackathon window. The retrieval and grounding pipeline worked. Learned more about system integration in those hours than in months of isolated building.',
    lessons: [
      'Integration is harder than individual component quality',
      'Metadata design at index time determines retrieval quality',
      'Grounding (refusing hallucination) requires explicit architectural decisions',
    ],
  },
  {
    id: 'bl-2',
    event: 'Academic Project',
    year: '2024',
    title: 'Trekking Management App',
    tagline: 'Multi-role web application with Flask, SQLite, and Jinja2.',
    status: 'complete',
    statusLabel: 'COMPLETE',
    what_i_did: 'Sole developer. Designed the database schema, implemented all three roles (Admin, Trek Staff, User), built authentication, and created all Jinja2 templates.',
    what_we_built: 'A complete web application with role-based access control, trek booking, and administration — server-rendered using Flask and Jinja2.',
    outcome: 'Fully functional multi-role application. First experience building a backend system with real authentication and database design from scratch.',
    lessons: [
      'Role-based access control must be designed before writing routes',
      'Schema design decisions on day one echo through the entire project',
    ],
  },
]

function BuildEntry({ entry }) {
  const ref = useScrollReveal()
  const statusColors = {
    prototype: 'var(--amber)',
    complete: 'var(--green)',
    active: 'var(--cyan)',
  }

  return (
    <article
      ref={ref}
      className="buildlog-entry anim-fade-up"
      aria-label={`Build log entry: ${entry.title}`}
    >
      <div className="buildlog-entry__header">
        <div>
          <div className="buildlog-entry__event font-mono">
            {entry.event} · {entry.year}
          </div>
          <h3 className="buildlog-entry__title">{entry.title}</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 'var(--sp-1)' }}>
            {entry.tagline}
          </p>
        </div>
        <span
          className="badge"
          style={{
            color: statusColors[entry.status] || 'var(--text-secondary)',
            background: `${statusColors[entry.status] || 'var(--text-secondary)'}1a`,
            borderColor: `${statusColors[entry.status] || 'var(--text-secondary)'}33`,
            flexShrink: 0,
          }}
        >
          <span className="status-dot" aria-hidden="true" />
          {entry.statusLabel}
        </span>
      </div>

      <div className="buildlog-entry__body">
        <div>
          <div className="buildlog-entry__col-label">What I Did</div>
          <p className="buildlog-entry__col-text">{entry.what_i_did}</p>
        </div>
        <div>
          <div className="buildlog-entry__col-label">What We Built</div>
          <p className="buildlog-entry__col-text">{entry.what_we_built}</p>
        </div>
        <div>
          <div className="buildlog-entry__col-label">Outcome</div>
          <p className="buildlog-entry__col-text">{entry.outcome}</p>
          <ul style={{ marginTop: 'var(--sp-3)', display: 'flex', flexDirection: 'column', gap: 'var(--sp-1)' }}>
            {entry.lessons.map((l) => (
              <li key={l} style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', display: 'flex', gap: 'var(--sp-2)', alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--green)', flexShrink: 0 }}>→</span>
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}

export default function BuildLog() {
  const headerRef = useScrollReveal()

  return (
    <section className="section buildlog" id="buildlog" aria-label="Build log">
      <div className="container">
        <div className="section-label" aria-hidden="true">
          <span className="section-label__index">05</span>
          <div className="section-label__line" />
          <span className="section-label__text">Build Log</span>
        </div>

        <div ref={headerRef} className="anim-fade-up" style={{ marginBottom: 'var(--sp-12)' }}>
          <h2 className="section-header">What I've shipped</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginTop: 'var(--sp-4)', maxWidth: 560 }}>
            Hackathons, academic projects, and notable builds —
            what I actually did, what we actually built, and what I learned.
          </p>
        </div>

        <div className="buildlog__entries" role="list">
          {buildLogEntries.map((entry) => (
            <div key={entry.id} role="listitem">
              <BuildEntry entry={entry} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
