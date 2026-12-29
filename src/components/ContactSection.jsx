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
    <section id="contact" className="section band-elev" style={{ paddingBottom: 32 }}>
      <div className="container">
        {/* Bold Inverted Monolith Card */}
        <div className="contact-monolith" data-reveal>
          <div>
            <div className="monolith-kicker">05 / Contact</div>
            <h2 className="monolith-headline">
              Let&apos;s build systems that <em>hold up.</em>
            </h2>
            <p className="monolith-sub">
              Currently seeking paid Software Engineering / Backend Engineering internships
              (Remote alongside college, or Bengaluru full-time). Happy to talk SciPy internals,
              backend architecture, or applied ML evaluations.
            </p>

            <div className="contact-direct-list">
              <div className="monolith-direct-row">
                <Mail size={15} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" className="monolith-copy-btn" onClick={handleCopyEmail}>
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="contact-socials">
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="monolith-btn-ghost">
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="monolith-btn-ghost">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={profile.links.workJournal} target="_blank" rel="noreferrer" className="monolith-btn-ghost">
                Work Journal <ArrowUpRight size={13} />
              </a>
              <a href={profile.resumePdf} download="Mohith_GR_Resume.pdf" className="monolith-btn-primary">
                <Download size={13} />
                Resume PDF
              </a>
              <button type="button" className="monolith-btn-ghost" onClick={onOpenCv}>
                <FileText size={13} />
                Preview CV
              </button>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleMailtoSubmit}>
            <div className="monolith-field">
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
            <div className="monolith-field">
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
            <div className="monolith-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                placeholder="Tell me about the team, problem, or role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="monolith-btn-primary monolith-submit">
              <Send size={14} />
              Open in Mail Client
            </button>
            <p className="monolith-hint">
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
