import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, Send } from 'lucide-react';
import { profile } from '../data/profile';

export default function ContactSection({ onOpenCv, onOpenTerminal }) {
  const [copied, setCopied] = useState(false);
  const [sender, setSender] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const s = encodeURIComponent(subject.trim() || `Hello Mohith — Internship / Collaboration`);
    const body = encodeURIComponent(`${message.trim()}\n\n— ${sender.trim() || 'Sent from portfolio'}`);
    window.location.href = `mailto:${profile.email}?subject=${s}&body=${body}`;
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: 24 }}>
      <div className="container">
        <div className="contact-panel" data-reveal>
          <div>
            <div className="section-kicker">05 / Contact</div>
            <h2 className="contact-headline">
              Let&apos;s build systems that <em>hold up.</em>
            </h2>
            <p className="contact-sub">
              Currently seeking paid Software Engineering / Backend Engineering internships
              (Remote alongside college, or Bengaluru full-time). Happy to talk SciPy internals,
              backend architecture, or applied ML evaluations.
            </p>

            <div className="contact-direct-list">
              <div className="contact-direct-row">
                <Mail size={15} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={handleCopyEmail}
                  data-cursor="COPY"
                >
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
                data-cursor="OPEN"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
                data-cursor="OPEN"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                href={profile.links.workJournal}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
                data-cursor="OPEN"
              >
                Work Journal <ArrowUpRight size={13} />
              </a>
              <a
                href={profile.resumePdf}
                download="Mohith_GR_Resume.pdf"
                className="btn btn-primary btn-sm"
                data-cursor="PDF"
              >
                <Download size={13} />
                Resume PDF
              </a>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={onOpenCv}
                data-cursor="CV"
              >
                <FileText size={13} />
                Preview CV
              </button>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleMailtoSubmit}>
            <div className="field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Priya Nair"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="SWE Intern opportunity / Collaboration"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                placeholder="Tell me about the team, problem, or role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" data-cursor="SEND">
              <Send size={14} />
              Open in Mail Client
            </button>
            <p className="form-hint">
              No backend trackers — composes directly to {profile.email}.
            </p>
          </form>
        </div>

        <footer className="site-footer">
          <div className="footer-inner">
            <span>© 2026 {profile.name} ({profile.handle}) · {profile.location}</span>
            <div className="footer-links">
              <button
                type="button"
                onClick={onOpenTerminal}
                style={{ fontFamily: 'inherit', fontSize: 'inherit', color: 'inherit' }}
              >
                &gt;_ Shell
              </button>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.links.archiveV1} target="_blank" rel="noreferrer">
                v1 Archive (2025)
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
