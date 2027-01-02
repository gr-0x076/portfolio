import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { profile } from '../data/profile';
import { flagshipProjects } from '../data/projects';
import { ossContributions } from '../data/oss';

const COMMANDS = [
  'help',
  'whoami',
  'ls',
  'ls projects',
  'ls oss',
  'cat cassava',
  'cat exam-portal',
  'cat posix-shell',
  'cat contextmesh',
  'cat intent-rec',
  'cat pulse',
  'open cassava',
  'open exam-portal',
  'open posix-shell',
  'open contextmesh',
  'open intent-rec',
  'open pulse',
  'skills',
  'edu',
  'contact',
  'cv',
  'theme dark',
  'theme light',
  'clear',
  'exit',
];

function longestCommonPrefix(list) {
  if (!list.length) return '';
  let prefix = list[0];
  for (let i = 1; i < list.length; i++) {
    while (!list[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
}

export default function TerminalDrawer({
  open,
  theme = 'light',
  onClose,
  onSelectProject,
  onOpenCv,
  onSetTheme,
}) {
  const [input, setInput] = useState('');
  const [mutedOlive, setMutedOlive] = useState(false);
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState([
    { type: 'dim', text: 'gr-0x076 POSIX Shell (web tribute to 934-LOC Java Main.java)' },
    { type: 'dim', text: 'Type `help` for commands. Supports Tab LCP completion & Up/Down history.' },
  ]);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  if (!open) return null;

  const push = (entries) => setLines((prev) => [...prev, ...entries]);

  const exec = (raw) => {
    const cmd = raw.trim();
    const promptLine = { type: 'prompt', text: `mohith@blr:~$ ${cmd}` };
    if (!cmd) {
      push([promptLine]);
      return;
    }

    setHistory((h) => [cmd, ...h.slice(0, 30)]);
    setHistIdx(-1);

    const lower = cmd.toLowerCase();
    const [head, ...rest] = lower.split(/\s+/);
    const arg = rest.join(' ');

    if (head === 'clear') {
      setLines([]);
      return;
    }
    if (head === 'exit') {
      onClose();
      return;
    }
    if (head === 'help') {
      push([
        promptLine,
        {
          type: 'out',
          text: [
            'whoami                  — short engineering bio',
            'ls [projects|oss]       — list flagship systems or upstream PRs',
            'cat <project-id>        — print architecture summary',
            'open <project-id>       — open interactive case-study drawer',
            'skills | edu | contact  — inspect verified profile sections',
            'cv                      — open printable resume modal',
            'theme <light|dark>      — switch Stone Paper / Matte Graphite',
            'clear | exit            — clear output or close shell',
          ].join('\n'),
        },
      ]);
      return;
    }
    if (head === 'whoami') {
      push([
        promptLine,
        {
          type: 'out',
          text: `${profile.name} (${profile.handle}) · ${profile.location}\nCS @ Scaler School of Technology | BS Data Science @ IIT Madras\nCredited in SciPy v2.0.0rc1 author list (3 commits) & statsmodels.\nStatus: ${profile.availability}.`,
        },
      ]);
      return;
    }
    if (head === 'ls') {
      if (arg === 'oss') {
        push([
          promptLine,
          {
            type: 'out',
            text: ossContributions
              .map((o) => `${o.status.padEnd(13)} ${o.repo}${o.prNumber.padEnd(8)} ${o.title}`)
              .join('\n'),
          },
        ]);
        return;
      }
      push([
        promptLine,
        {
          type: 'out',
          text: flagshipProjects
            .map((p) => `${p.index}  ${p.id.padEnd(14)} ${p.title} — ${p.subtitle}`)
            .join('\n'),
        },
      ]);
      return;
    }
    if (head === 'cat') {
      const p = flagshipProjects.find((item) => item.id === arg);
      if (!p) {
        push([
          promptLine,
          {
            type: 'dim',
            text: `cat: ${arg || '(missing id)'}: try ${flagshipProjects.map((x) => x.id).join(', ')}`,
          },
        ]);
        return;
      }
      push([
        promptLine,
        {
          type: 'out',
          text: `${p.title} [${p.category}] (${p.year})\n${p.summary}\nStack: ${p.stack.join(', ')}\nMetrics: ${p.metrics.map((m) => `${m.value} ${m.label}`).join(' · ')}`,
        },
      ]);
      return;
    }
    if (head === 'open') {
      const p = flagshipProjects.find((item) => item.id === arg);
      if (!p) {
        push([promptLine, { type: 'dim', text: `open: unknown project '${arg}'. Run \`ls\` first.` }]);
        return;
      }
      push([promptLine, { type: 'out', text: `Opening dossier for ${p.title}...` }]);
      onClose();
      onSelectProject(p);
      return;
    }
    if (head === 'skills') {
      push([
        promptLine,
        {
          type: 'out',
          text: profile.skills.map((g) => `${g.group}: ${g.items.join(', ')}`).join('\n'),
        },
      ]);
      return;
    }
    if (head === 'edu') {
      push([
        promptLine,
        {
          type: 'out',
          text: profile.education
            .map((e) => `${e.school} (${e.period})\n  ${e.degree} — ${e.score}`)
            .join('\n\n'),
        },
      ]);
      return;
    }
    if (head === 'contact') {
      push([
        promptLine,
        {
          type: 'out',
          text: `Email:    ${profile.email}\nGitHub:   ${profile.links.github}\nLinkedIn: ${profile.links.linkedin}\nResume:   ${window.location.origin}${profile.resumePdf}`,
        },
      ]);
      return;
    }
    if (head === 'cv') {
      onClose();
      onOpenCv();
      return;
    }
    if (head === 'theme') {
      if (arg === 'dark' || arg === 'light') {
        onSetTheme(arg);
        push([promptLine, { type: 'out', text: `Site theme set to ${arg === 'light' ? 'Stone Paper' : 'Matte Graphite'}.` }]);
        return;
      }
      push([promptLine, { type: 'dim', text: 'Usage: theme <light|dark>' }]);
      return;
    }

    push([
      promptLine,
      { type: 'dim', text: `command not found: ${head}. Type \`help\` for available commands.` },
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.toLowerCase();
      if (!val) return;
      const matches = COMMANDS.filter((c) => c.startsWith(val));
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        const lcp = longestCommonPrefix(matches);
        if (lcp.length > val.length) {
          setInput(lcp);
        } else {
          push([{ type: 'dim', text: matches.join('   ') }]);
        }
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div
      className="terminal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Shell"
      data-lenis-prevent
      onClick={onClose}
    >
      <div
        className={`terminal-window ${mutedOlive ? 'is-sage' : ''}`}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        <div className="terminal-head">
          <div className="terminal-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span>gr-0x076@portfolio — POSIX Shell (Tab LCP)</span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="contact-copy-btn"
              style={{ padding: '2px 8px', fontSize: 10, color: '#C2C6CE', borderColor: 'rgba(255,255,255,0.2)' }}
              onClick={() => setMutedOlive((v) => !v)}
            >
              {mutedOlive ? 'INK: SAGE' : 'INK: BRASS'}
            </button>
            <button
              type="button"
              className="icon-close"
              style={{ width: 26, height: 26, color: '#cbd5e1', borderColor: 'rgba(255,255,255,0.22)' }}
              onClick={onClose}
              aria-label="Close terminal"
            >
              <X size={13} />
            </button>
          </div>
        </div>

        <div ref={bodyRef} className="terminal-body" onClick={() => inputRef.current?.focus()}>
          {lines.map((line, i) => (
            <div key={i} className={`term-line term-${line.type}`}>
              {line.text}
            </div>
          ))}
        </div>

        {/* Clickable matte Chalk keycap shortcuts */}
        <div className="term-keycaps" role="group" aria-label="Quick shell commands">
          {[
            'whoami',
            'ls oss',
            'cat cassava',
            'skills',
            theme === 'light' ? 'theme dark' : 'theme light',
            'cv',
            'clear',
          ].map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="term-keycap"
              onClick={() => {
                exec(cmd);
                setInput('');
                inputRef.current?.focus();
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        <form
          className="term-input-row"
          onSubmit={(e) => {
            e.preventDefault();
            exec(input);
            setInput('');
          }}
        >
          <span className="term-prompt">mohith@blr:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help' or press Tab..."
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}
