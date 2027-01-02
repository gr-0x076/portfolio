import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, GitPullRequest } from 'lucide-react';
import { ossContributions } from '../data/oss';
import { profile } from '../data/profile';
import SlidingFilterTabs from './SlidingFilterTabs';

const FILTERS = ['ALL', 'MERGED', 'IN REVIEW', 'OTHER'];

function getBadgeClass(status) {
  if (status === 'MERGED') return 'badge badge-merged';
  if (status === 'IN REVIEW') return 'badge badge-review';
  return 'badge badge-neutral';
}

export default function OssLedger() {
  const [filter, setFilter] = useState('ALL');
  const [openId, setOpenId] = useState('OSS-003');
  const ledgerRef = useRef(null);
  const [glide, setGlide] = useState({ y: 0, h: 0, show: false });

  const tabItems = useMemo(
    () =>
      FILTERS.map((f) => {
        const count =
          f === 'ALL'
            ? ossContributions.length
            : f === 'MERGED'
              ? ossContributions.filter((o) => o.status === 'MERGED').length
              : f === 'IN REVIEW'
                ? ossContributions.filter((o) => o.status === 'IN REVIEW').length
                : ossContributions.filter((o) => o.status !== 'MERGED' && o.status !== 'IN REVIEW').length;
        return { value: f, label: `${f} (${count})` };
      }),
    []
  );

  const visible = useMemo(() => {
    if (filter === 'ALL') return ossContributions;
    if (filter === 'MERGED') return ossContributions.filter((o) => o.status === 'MERGED');
    if (filter === 'IN REVIEW') return ossContributions.filter((o) => o.status === 'IN REVIEW');
    return ossContributions.filter((o) => o.status !== 'MERGED' && o.status !== 'IN REVIEW');
  }, [filter]);

  const moveGlide = (e) => {
    const container = ledgerRef.current;
    const btn = e.currentTarget;
    if (!container || !btn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    setGlide({ y: bRect.top - cRect.top, h: bRect.height, show: true });
  };

  return (
    <section id="oss" className="section band-elev">
      <div className="container">
        <header className="oss-header" data-reveal>
          <div>
            <div className="section-kicker">01 / Open-Source Ledger</div>
            <h2 className="section-title">
              Upstream fixes in <em>production libraries</em>
            </h2>
            <p className="oss-header-note">
              Credited in the SciPy <code>v2.0.0rc1</code> release author list. Exact diffs pulled
              from GitHub — expand any row to inspect the patch.
            </p>
          </div>
          <div className="oss-watermark" aria-hidden="true">
            <span className="oss-watermark-num">03</span>
            <span className="oss-watermark-lbl">MERGED<br />UPSTREAM</span>
          </div>
        </header>

        <SlidingFilterTabs
          items={tabItems}
          activeValue={filter}
          onChange={(val) => {
            setFilter(val);
            setGlide((g) => ({ ...g, show: false }));
          }}
          ariaLabel="Filter open-source contributions"
        />

        <div
          ref={ledgerRef}
          className="oss-ledger has-glide"
          data-reveal
          onPointerLeave={() => setGlide((g) => ({ ...g, show: false }))}
        >
          <span
            className={`glide-highlight ${glide.show ? 'is-visible' : ''}`}
            style={{
              height: `${glide.h}px`,
              transform: `translate3d(0, ${glide.y}px, 0)`,
            }}
            aria-hidden="true"
          />
          {visible.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`oss-row ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="oss-row-btn"
                  aria-expanded={isOpen}
                  onPointerEnter={moveGlide}
                  onFocus={moveGlide}
                  onClick={() => {
                    setOpenId(isOpen ? null : item.id);
                    setGlide((g) => ({ ...g, show: false }));
                  }}
                >
                  <span className="oss-id">{item.id}</span>
                  <span className="oss-repo">
                    {item.repo.split('/')[1]} <span>{item.prNumber}</span>
                  </span>
                  <div className="oss-title-wrap">
                    <div className="oss-title">{item.title}</div>
                    <div className="oss-sub">
                      {item.subsystem} · {item.milestone} · {item.date}
                    </div>
                  </div>
                  <div className="oss-badge-wrap">
                    <span className={getBadgeClass(item.status)}>
                      <span className="badge-dot" aria-hidden="true" />
                      {item.status}
                    </span>
                  </div>
                  <ChevronDown size={16} className="oss-chevron" aria-hidden="true" />
                </button>

                {/* Smooth CSS grid-row accordion */}
                <div className={`oss-accordion-panel ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
                  <div className="oss-accordion-inner">
                    <div className="oss-expand">
                      <div>
                        <p className="oss-summary">{item.summary}</p>
                        <div className="oss-meta-links">
                          <a
                            href={item.prUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-link"
                            tabIndex={isOpen ? 0 : -1}
                          >
                            <GitPullRequest size={13} />
                            View PR {item.prNumber}
                            <ArrowUpRight size={12} />
                          </a>
                          <a
                            href={item.notesUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-link"
                            tabIndex={isOpen ? 0 : -1}
                          >
                            Engineering Log
                            <ArrowUpRight size={12} />
                          </a>
                        </div>
                      </div>

                      <div className="code-card">
                        <div className="code-card-head">{item.snippetTitle}</div>
                        <pre>
                          <code>{item.snippet}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
          <a
            href={profile.links.ossJournal}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Full debugging notes in Work Journal
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
