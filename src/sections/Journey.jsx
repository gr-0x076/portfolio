// src/sections/Journey.jsx
import { timelineItems } from '../data/timeline'
import useScrollReveal from '../components/useScrollReveal'

function TimelineItem({ item, index }) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`timeline-item anim-fade-up delay-${Math.min(index + 1, 8)}`}
      role="article"
      aria-label={item.title}
    >
      <div
        className={`timeline-item__dot ${item.status === 'active' ? 'timeline-item__dot--active' : ''}`}
        aria-hidden="true"
      />
      <div className="timeline-item__date font-mono">{item.date}</div>
      <h3 className="timeline-item__title">{item.title}</h3>
      <p className="timeline-item__desc">{item.desc}</p>
      {item.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)', marginTop: 'var(--sp-3)' }}>
          {item.tags.map((tag) => (
            <span key={tag} className="tag tag--active">{tag}</span>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Journey() {
  const headerRef = useScrollReveal()

  return (
    <section className="section journey" id="journey" aria-label="Technical journey">
      <div className="container">
        <div className="section-label" aria-hidden="true">
          <span className="section-label__index">04</span>
          <div className="section-label__line" />
          <span className="section-label__text">Journey</span>
        </div>

        <div ref={headerRef} className="anim-fade-up" style={{ marginBottom: 'var(--sp-16)' }}>
          <h2 className="section-header">How I got here</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-lg)', marginTop: 'var(--sp-4)', maxWidth: 560 }}>
            Not a highlight reel — a real progression.
            Learning → Experimenting → Building → Debugging → Shipping.
          </p>
        </div>

        <div
          className="timeline"
          role="list"
          aria-label="Technical timeline"
          style={{ maxWidth: 720 }}
        >
          {timelineItems.map((item, i) => (
            <div key={item.id} role="listitem">
              <TimelineItem item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
