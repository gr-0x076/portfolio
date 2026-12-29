import { ArrowUpRight } from 'lucide-react';
import { labArchive } from '../data/projects';
import { profile } from '../data/profile';

export default function LabArchive() {
  return (
    <section id="lab" className="section band-elev">
      <div className="container">
        <div className="archive-head" data-reveal>
          <span className="section-kicker" style={{ marginBottom: 0 }}>
            03 / Index Archive
          </span>
          <span className="archive-count">
            0{labArchive.length} ENTRIES · EXPERIMENTS &amp; HACKATHON PROTOTYPES
          </span>
        </div>

        <div className="archive-table" data-reveal>
          {labArchive.map((item, idx) => (
            <a
              key={item.name}
              href={item.live || item.url}
              target="_blank"
              rel="noreferrer"
              className="archive-row"
            >
              <span className="archive-num">0{idx + 1}</span>
              <div>
                <div className="archive-name">{item.name}</div>
                <div className="archive-tech">{item.tech}</div>
              </div>
              <div className="archive-tag">{item.tag}</div>
              <div className="archive-desc">{item.desc}</div>
              <div className="archive-metric">{item.metric}</div>
              <div className="archive-arrow">
                <ArrowUpRight size={15} />
              </div>
            </a>
          ))}
        </div>

        <div className="archive-foot">
          <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-link">
            All repositories on github.com/{profile.handle}
            <ArrowUpRight size={13} />
          </a>
          <a href={profile.links.archiveV1} target="_blank" rel="noreferrer" className="text-link">
            Original hand-coded HTML/CSS portfolio (Oct 2025)
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
