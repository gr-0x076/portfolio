// src/sections/Journey.jsx  (Flight Log)
// Fix: removed role="list/listitem" wrapper divs — they were harmless for
// the timeline (it's a block layout not grid) but simplifying them prevents
// any potential cascade issues with the flight-log positioning rules.
import { timelineItems } from '../data/timeline'
import useScrollReveal from '../components/useScrollReveal'

function LogEntry({ item, idx }) {
  const ref = useScrollReveal()
  const isActive = item.status === 'active'

  return (
    <article
      ref={ref}
      className={`log-entry d${Math.min(idx + 1, 8)}`}
      aria-label={item.title}
    >
      <div
        className={`log-entry__dot${isActive ? ' log-entry__dot--active' : ''}`}
        aria-hidden="true"
      />
      <p className="log-entry__phase">{item.phase}</p>
      <p className="log-entry__period">{item.period}</p>
      <h3 className="log-entry__title">{item.title}</h3>
      <p className="log-entry__desc">{item.desc}</p>
      {item.tags.length > 0 && (
        <div className="log-entry__tags">
          {item.tags.map((t) => (
            <span key={t} className={`tag${isActive ? ' tag--lit' : ''}`}>{t}</span>
          ))}
        </div>
      )}
    </article>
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

        <div className="flight-log">
          {timelineItems.map((item, i) => (
            <LogEntry key={item.id} item={item} idx={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
