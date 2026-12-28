import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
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
import CustomCursor from './components/CustomCursor';
import ScrollRail from './components/ScrollRail';

const ManifoldCanvas = lazy(() => import('./three/ManifoldCanvas'));

function ManifoldFallback() {
  return (
    <div className="manifold-stage is-fallback" aria-hidden="true">
      <div className="manifold-fallback-grid" />
      <div className="manifold-vignette" />
    </div>
  );
}

gsap.registerPlugin(ScrollTrigger);

const QUALITY_ORDER = ['high', 'lite', 'off'];
const SECTION_IDS = ['hero', 'oss', 'systems', 'lab', 'about', 'contact'];
const THEME_ACCENTS = { dark: '#FF5A1F', light: '#C23B12' };

function detectInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  try {
    const saved = window.localStorage.getItem('mg-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function detectInitialQuality() {
  if (typeof window === 'undefined') return 'lite';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off';
  const mobile = window.innerWidth <= 768;
  const cores = navigator.hardwareConcurrency || 4;
  if (mobile || cores <= 4) return 'lite';
  return 'high';
}

export default function App() {
  const [theme, setTheme] = useState(detectInitialTheme);
  const [quality, setQuality] = useState(detectInitialQuality);
  const [accentHex, setAccentHex] = useState(() => THEME_ACCENTS[detectInitialTheme()]);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const lenisRef = useRef(null);
  const scrollStateRef = useRef({ progress: 0, velocity: 0 });
  const anyModalOpen = Boolean(selectedProject || paletteOpen || terminalOpen || cvOpen);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F6F3EC' : '#07080B');
    setAccentHex(THEME_ACCENTS[theme]);
    try {
      window.localStorage.setItem('mg-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger & WebGL manifold uniforms
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const onNativeScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = window.scrollY / max;
        scrollStateRef.current.progress = progress;
        setScrollProgress(progress);
        setScrolled(window.scrollY > 36);
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      const progress = e.progress || 0;
      scrollStateRef.current.progress = progress;
      scrollStateRef.current.velocity = e.velocity || 0;
      setScrollProgress(progress);
      setScrolled((e.scroll || 0) > 36);
    });

    const tickerFn = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll while modal / drawer is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (anyModalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [anyModalOpen]);

  // Kinetic hero entrance + scroll-triggered reveals
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 112,
        duration: 1.0,
        stagger: 0.1,
        ease: 'expo.out',
        clearProps: 'transform',
      });
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.18,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Keep text visible (no opacity: 0 trap for Ctrl+F or pre-scroll previews)
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 20,
          duration: 0.65,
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

  // Active section IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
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

  // Global keyboard shortcuts (Cmd/Ctrl+K for palette, ` for POSIX shell)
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

  const handleCycleQuality = useCallback(() => {
    setQuality((prev) => QUALITY_ORDER[(QUALITY_ORDER.indexOf(prev) + 1) % QUALITY_ORDER.length]);
  }, []);

  return (
    <>
      <Suspense fallback={<ManifoldFallback />}>
        <ManifoldCanvas
          quality={quality}
          theme={theme}
          accentHex={accentHex}
          scrollRef={scrollStateRef}
        />
      </Suspense>
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />

      <div className="app-shell">
        <Navbar
          scrolled={scrolled}
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          quality={quality}
          onCycleQuality={handleCycleQuality}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onJump={handleJump}
        />

        <ScrollRail activeSection={activeSection} progress={scrollProgress} onJump={handleJump} />

        <main>
          <Hero
            onExploreSystems={() => handleJump('systems')}
            onOpenCv={() => setCvOpen(true)}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <VelocityMarquee />
          <OssLedger theme={theme} onAccentHover={setAccentHex} />
          <ProjectsSection
            theme={theme}
            onSelectProject={setSelectedProject}
            onAccentHover={setAccentHex}
          />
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
        onSetQuality={setQuality}
      />

      <TerminalDrawer
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenCv={() => setCvOpen(true)}
        onSetQuality={setQuality}
        onSetTheme={setTheme}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
