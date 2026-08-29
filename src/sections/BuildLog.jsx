// src/sections/BuildLog.jsx
// Only real evidence — hackathon that actually happened
import useScrollReveal from '../components/useScrollReveal'

const ENTRIES = [
  {
    id: 'bl-cm',
    type: 'HACKATHON',
    year: '2025',
    title: 'ContextMesh',
    sub: 'Multimodal RAG system built under hackathon constraints.',
    myRole: 'Designed the RAG architecture, implemented audio transcription with timestamp alignment, built the OCR extraction layer, integrated the retrieval and grounding pipeline, and drove the team to a working system.',
    built: 'A functional multimodal retrieval system: video input → transcript + on-screen text → vector index → grounded answers with citations back to the video timeline.',
    lessons: [
      'Metadata at index time determines retrieval quality',
      'Integration is where projects die — clean interfaces between components matter more than individual component quality',
      'Anti-hallucination is an architectural decision, not a prompt-engineering trick',
    ],
    status: 'PROTOTYPE',
    statusCls: 'badge--amber',
  },
]

function Entry({ entry }) {
  const ref = useScrollReveal()

  return (
    <article ref={ref} className="blog-entry" aria-label={`Build log: ${entry.title}`}>
      <div className="blog-entry__head">
        <div>
          <div className="blog-entry__type">{entry.type} · {entry.year}</div>
          <div className="blog-entry__title">{entry.title}</div>
          <div className="blog-entry__sub">{entry.sub}</div>
        </div>
        <span className={`badge ${entry.statusCls}`}>
          <span className="dot" aria-hidden="true" />
          {entry.status}
        </span>
      </div>

      <div className="blog-entry__body">
        <div>
          <div className="blog-col__label">My Role</div>
          <p className="blog-col__text">{entry.myRole}</p>
        </div>
        <div>
          <div className="blog-col__label">What We Built</div>
          <p className="blog-col__text">{entry.built}</p>
        </div>
        <div>
          <div className="blog-col__label">Lessons</div>
          <div className="blog-col__lessons">
            {entry.lessons.map((l) => (
              <div key={l} className="blog-col__lesson">{l}</div>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function BuildLog() {
  const hdrRef = useScrollReveal()

  return (
    <section className="section buildlog" id="buildlog" aria-label="Build log">
      <div className="container">
        <div className="section-label">
          <span className="section-label__num">06</span>
          <div className="section-label__sep" aria-hidden="true" />
          <span className="section-label__text">Build Log</span>
        </div>

        <div ref={hdrRef} style={{ marginBottom: 'var(--sp-8)' }}>
          <h2 className="section-header">What I've shipped</h2>
          <p className="section-sub">
            Real events — what I actually did, what we actually built.
          </p>
        </div>

        <div role="list">
          {ENTRIES.map((e) => (
            <div key={e.id} role="listitem">
              <Entry entry={e} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
