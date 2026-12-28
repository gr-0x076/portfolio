import { ArrowUpRight } from 'lucide-react';
import { labArchive } from '../data/projects';
import { profile } from '../data/profile';

export default function LabArchive() {
  return (
    <section id="lab" className="section">
      <div className="container">
        <header className="section-header" data-reveal>
          <div>
            <div className="section-kicker">03 / Active Lab &amp; Archive</div>
            <h2 className="section-title">
              Experiments, benchmarks &amp; <em>notes</em>
            </h2>
          </div>
          <p className="section-note">
            Additional public work across agent memory, recommender systems, tabular ML ablations,
            and from-scratch numerical algorithms.
          </p>
        </header>

        <div className="archive-table" data-reveal>
          {labArchive.map((item) => (
            <a
              key={item.name}
              href={item.live || item.url}
              target="_blank"
              rel="noreferrer"
              className="archive-row"
              data-cursor="OPEN"
            >
              <div>
                <div className="archive-name">{item.name}</div>
                <div className="archive-tech">{item.tech}</div>
              </div>
              <div className="archive-tag">{item.tag}</div>
              <div className="archive-desc">{item.desc}</div>
              <div className="archive-metric">{item.metric}</div>
              <div className="archive-arrow">
                <ArrowUpRight size={16} />
              </div>
            </a>
          ))}
        </div>

        <div style={{ marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 22, justifyContent: 'space-between' }}>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-link"
            data-cursor="GITHUB"
          >
            Browse all repositories on github.com/{profile.handle}
            <ArrowUpRight size={13} />
          </a>
          <a
            href={profile.links.archiveV1}
            target="_blank"
            rel="noreferrer"
            className="text-link"
            data-cursor="V1"
          >
            Original hand-coded HTML/CSS portfolio (Oct 2025)
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
