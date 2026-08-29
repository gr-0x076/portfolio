// src/sections/Journey.jsx  (Flight Log — timeline)
import { timelineItems } from '../data/timeline'
import useScrollReveal from '../components/useScrollReveal'

function LogEntry({ item, idx }) {
  const ref = useScrollReveal()
  const isActive = item.status === 'active'

  return (
    <div ref={ref} className={`log-entry d${Math.min(idx + 1, 8)}`}>
      <div
        className={`log-entry__dot${isActive ? ' log-entry__dot--active' : ''}`}
        aria-hidden="true"
      />
      <div className="log-entry__phase">{item.phase}</div>
      <div className="log-entry__period">{item.period}</div>
      <h3 className="log-entry__title">{item.title}</h3>
      <p className="log-entry__desc">{item.desc}</p>
      {item.tags.length > 0 && (
        <div className="log-entry__tags" aria-label={`Tags: ${item.tags.join(', ')}`}>
          {item.tags.map((t) => (
            <span key={t} className={`tag${isActive ? ' tag--lit' : ''}`}>{t}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Journey() {
  const hdrRef = useScrollReveal()

  return (
    <section className="section journey" id="journey" aria-label="Technical journey">
      <div className="container">
        <div className="section-label">
          <span className="section-label__num">05</span>
          <div className="section-label__sep" aria-hidden="true" />
          <span className="section-label__text">Flight Log</span>
        </div>

        <div ref={hdrRef} style={{ marginBottom: 'var(--sp-14)' }}>
          <h2 className="section-header">How I got here</h2>
          <p className="section-sub">
            Real progression — not a highlight reel.
            Learning, building, breaking, debugging, shipping.
          </p>
        </div>

        <div className="flight-log" role="list" aria-label="Technical timeline">
          {timelineItems.map((item, i) => (
            <div key={item.id} role="listitem">
              <LogEntry item={item} idx={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
