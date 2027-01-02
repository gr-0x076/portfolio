import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VelocityMarquee from './components/VelocityMarquee';
import OssLedger from './components/OssLedger';
import ProjectsSection from './components/ProjectsSection';
import LabArchive from './components/LabArchive';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import ProjectDrawer from './components/ProjectDrawer';
import CommandPalette from './components/CommandPalette';
import TerminalDrawer from './components/TerminalDrawer';
import CvModal from './components/CvModal';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['hero', 'oss', 'systems', 'lab', 'about', 'contact'];

function detectInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  try {
    const saved = window.localStorage.getItem('mg-theme-v2');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState(detectInitialTheme);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const lenisRef = useRef(null);
  const anyModalOpen = Boolean(selectedProject || paletteOpen || terminalOpen || cvOpen);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#121417' : '#F4F1EA');
    try {
      window.localStorage.setItem('mg-theme-v2', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Circular Theme Pour via native View Transitions API (graceful instant fallback)
  const applyThemeWithPour = useCallback((nextThemeOrFn, origin) => {
    const next = typeof nextThemeOrFn === 'function' ? nextThemeOrFn(theme) : nextThemeOrFn;
    if (next === theme) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof document.startViewTransition !== 'function') {
      setTheme(next);
      return;
    }

    const fallbackX = window.innerWidth - 160;
    const fallbackY = 36;
    const x = origin?.x ?? fallbackX;
    const y = origin?.y ?? fallbackY;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(next);
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 440,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});
  }, [theme]);

  const handleToggleTheme = useCallback((e) => {
    const rect = e?.currentTarget?.getBoundingClientRect?.();
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : undefined;
    applyThemeWithPour(theme === 'light' ? 'dark' : 'light', origin);
  }, [applyThemeWithPour, theme]);

  const handleSetTheme = useCallback((next) => {
    applyThemeWithPour(next);
  }, [applyThemeWithPour]);

  // Calm smooth scroll via Lenis, explicitly yielding wheel/touch inside [data-lenis-prevent] modals
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const onNativeScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(window.scrollY / max);
        setScrolled(window.scrollY > 36);
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      prevent: (node) => Boolean(node?.closest?.('[data-lenis-prevent]')),
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const s = e.scroll || 0;
      setScrollProgress(e.progress || 0);
      setScrolled(s > 36);
      // Calm scroll-linked horizontal kinetic drift on hero display lines (clamped, GPU transform only)
      const shift = Math.min(s, 700) * 0.065;
      document.documentElement.style.setProperty('--hero-shift', `${shift.toFixed(1)}px`);
    });

    const tickerFn = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background page scroll while modal/drawer is open without blocking inner touch scroll
  useEffect(() => {
    if (anyModalOpen) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [anyModalOpen]);

  // Subtle masked hero entrance & non-hidden section glide
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 108,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform',
      });
      gsap.from('.hero-stagger', {
        y: 16,
        duration: 0.7,
        stagger: 0.06,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (!typing && e.key === '`' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleJump = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === 'hero' ? 0 : -52 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <div className="drafting-backdrop" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${Math.min(Math.max(scrollProgress, 0), 1)})` }}
        aria-hidden="true"
      />

      <div className="app-shell">
        <Navbar
          scrolled={scrolled}
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onJump={handleJump}
        />

        <main>
          <Hero
            onExploreSystems={() => handleJump('systems')}
            onJumpOss={() => handleJump('oss')}
            onOpenCv={() => setCvOpen(true)}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <VelocityMarquee />
          <OssLedger />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <LabArchive />
          <AboutSection />
          <ContactSection onOpenCv={() => setCvOpen(true)} onOpenTerminal={() => setTerminalOpen(true)} />
        </main>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onClose={() => setPaletteOpen(false)}
        onJump={handleJump}
        onSelectProject={setSelectedProject}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenCv={() => setCvOpen(true)}
      />

      <TerminalDrawer
        open={terminalOpen}
        theme={theme}
        onClose={() => setTerminalOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenCv={() => setCvOpen(true)}
        onSetTheme={handleSetTheme}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
