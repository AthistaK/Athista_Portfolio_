import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  RotateCcw,
  SkipForward,
  Sparkles,
  Sun,
  Sunset,
  TrainFront,
  ZapOff,
} from 'lucide-react';
import {
  OWNER,
  STATIONS,
  type ProjectItem,
  type SkillGroup,
  type StationId,
  type StationMeta,
} from './data/portfolioData';
import type { EnvironmentTheme } from './data/environmentThemes';
import { RailwayScene } from './three/RailwayScene';
import { DetailDrawer, type DrawerPayload } from './components/DetailDrawer';
import { Editorial3DCard } from './components/Editorial3DCard';
import { StationLayouts } from './components/StationLayouts';
import { StationMenu } from './components/StationMenu';
import { WebGLErrorBoundary } from './components/ErrorBoundary';

gsap.registerPlugin(ScrollTrigger);

function findNearestStation(progress: number): StationMeta {
  let best = STATIONS[0];
  let bestDist = Infinity;
  for (const s of STATIONS) {
    const d = Math.abs(s.progress - progress);
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return best;
}

export default function App() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const arrivalRef = useRef(1.0); // 1 = approaching, 0 = docked at origin
  const speedRef = useRef(0);

  const [ready, setReady] = useState(false);
  const [loadPct, setLoadPct] = useState(18);
  const [hasBoarded, setHasBoarded] = useState(false);
  const [uiProgress, setUiProgress] = useState(0);
  const [displaySpeed, setDisplaySpeed] = useState(0);
  const [drivePhase, setDrivePhase] = useState<'DOCKED' | 'DEPARTING' | 'CRUISING' | 'ARRIVING'>('DOCKED');
  const prevSpeedRef = useRef(0);
  const [activeStation, setActiveStation] = useState<StationMeta>(STATIONS[0]);
  const [displayedStation, setDisplayedStation] = useState<StationMeta>(STATIONS[0]);
  const [cardPhase, setCardPhase] = useState<'visible' | 'exiting'>('visible');
  const transitionTimerRef = useRef<number | null>(null);
  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawer, setDrawer] = useState<DrawerPayload>(null);
  const [linkedinHint, setLinkedinHint] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [theme, setTheme] = useState<EnvironmentTheme>(() => {
    if (typeof window === 'undefined') return 'sunset';
    const saved = window.localStorage.getItem('athista-env-theme');
    return saved === 'morning' || saved === 'sunset' || saved === 'night' ? saved : 'sunset';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('athista-env-theme', theme);
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [theme]);

  // Smooth loader bar progression
  useEffect(() => {
    if (ready) {
      setLoadPct(100);
      return;
    }
    const timer = window.setInterval(() => {
      setLoadPct((prev) => (prev < 88 ? prev + 9 : prev));
    }, 160);
    return () => window.clearInterval(timer);
  }, [ready]);

  // Safety timeout so loader never gets stuck if an environment stalls
  useEffect(() => {
    const fallback = window.setTimeout(() => setReady(true), 4500);
    return () => window.clearTimeout(fallback);
  }, []);

  // Viewport responsiveness
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Sync reduced-motion preference dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Brisk cinematic arrival glide once scene finishes loading
  useEffect(() => {
    if (!ready) return;
    if (reducedMotion) {
      arrivalRef.current = 0;
      return;
    }
    gsap.to(arrivalRef, {
      current: 0,
      duration: 1.85,
      ease: 'power2.out',
    });
  }, [ready, reducedMotion]);

  // Responsive ScrollTrigger tying vertical scroll progress directly to the 3D rail spline
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track) return;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.22,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        setUiProgress(self.progress);
        // Never fight programmatic navigation while GSAP is gliding between stations
        if (isProgrammaticScrollRef.current) return;
        const nearest = findNearestStation(self.progress);
        setActiveStation((prev) => (prev.id === nearest.id ? prev : nearest));
        setHasBoarded(nearest.index > 0 || self.progress > 0.025);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Telemetry readout with distinct departure, cruise, and arrival phases
  useEffect(() => {
    const id = window.setInterval(() => {
      const spd = Math.round(speedRef.current);
      const prev = prevSpeedRef.current;
      prevSpeedRef.current = spd;
      setDisplaySpeed(spd);

      if (spd < 12) {
        setDrivePhase('DOCKED');
      } else if (spd > 135) {
        setDrivePhase('CRUISING');
      } else if (spd >= prev) {
        setDrivePhase('DEPARTING');
      } else {
        setDrivePhase('ARRIVING');
      }
    }, 100);
    return () => window.clearInterval(id);
  }, []);

  // Close overlays cleanly on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawer(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Sync displayedStation cleanly when scrolling manually (zero ghosting)
  useEffect(() => {
    if (isProgrammaticScrollRef.current || transitionTimerRef.current !== null) return;
    if (activeStation.id !== displayedStation.id) {
      if (reducedMotion) {
        setDisplayedStation(activeStation);
        return;
      }
      setCardPhase('exiting');
      const tid = window.setTimeout(() => {
        setDisplayedStation(activeStation);
        setCardPhase('visible');
      }, 190);
      return () => window.clearTimeout(tid);
    }
  }, [activeStation, displayedStation.id, reducedMotion]);

  /**
   * SINGLE AUTHORITATIVE STATION NAVIGATION FUNCTION.
   * Used identically by:
   * - Top Stations menu
   * - Bottom journey progress checkpoints (01–07)
   * - Previous / Next buttons
   * - Origin / Return to Origin controls
   * - Board the Train / Skip Intro buttons
   */
  const goToStation = useCallback(
    (target: StationMeta | number, instant = false) => {
      const idx = typeof target === 'number' ? target : target.index;
      const safeIdx = Math.max(0, Math.min(STATIONS.length - 1, idx));
      const dest = STATIONS[safeIdx];
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = dest.progress * maxScroll;

      // Cancel any in-flight transition cleanly
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      if (scrollTweenRef.current) {
        scrollTweenRef.current.kill();
        scrollTweenRef.current = null;
      }

      setDrawer(null);
      setMenuOpen(false);
      arrivalRef.current = 0;

      // Update station identity & counter immediately for consistent UI feedback
      setActiveStation(dest);

      if (instant || reducedMotion) {
        isProgrammaticScrollRef.current = false;
        window.scrollTo({ top: targetY, behavior: 'auto' });
        progressRef.current = dest.progress;
        setUiProgress(dest.progress);
        setDisplayedStation(dest);
        setHasBoarded(dest.index > 0);
        setCardPhase('visible');
        return;
      }

      // Coordinated Exit -> Train Travel -> Camera Glide -> Enter
      isProgrammaticScrollRef.current = true;
      setCardPhase('exiting');
      const proxy = { y: window.scrollY };

      transitionTimerRef.current = window.setTimeout(() => {
        transitionTimerRef.current = null;
        scrollTweenRef.current = gsap.to(proxy, {
          y: targetY,
          duration: Math.max(0.55, Math.min(1.05, Math.abs(targetY - window.scrollY) / maxScroll * 1.45 || 0.6)),
          ease: 'power2.inOut',
          onUpdate: () => {
            window.scrollTo(0, proxy.y);
          },
          onComplete: () => {
            scrollTweenRef.current = null;
            progressRef.current = dest.progress;
            setUiProgress(dest.progress);
            setActiveStation(dest);
            setDisplayedStation(dest);
            setHasBoarded(dest.index > 0);
            setCardPhase('visible');
            // Release programmatic lock on next tick so ScrollTrigger settles cleanly
            window.requestAnimationFrame(() => {
              isProgrammaticScrollRef.current = false;
            });
          },
        });
      }, 190);
    },
    [reducedMotion]
  );

  const handleBoard = useCallback(() => {
    goToStation(1);
  }, [goToStation]);

  const handleSkipIntro = useCallback(() => {
    goToStation(1, true);
  }, [goToStation]);

  const handleReturnStart = useCallback(() => {
    goToStation(0);
  }, [goToStation]);

  const handleSelectStation = useCallback(
    (stn: StationMeta) => {
      goToStation(stn);
    },
    [goToStation]
  );

  const handleOpenStationDrawer = useCallback((id: StationId) => {
    setDrawer({ type: 'station', id });
  }, []);

  const handleSelectSkill = useCallback((skill: SkillGroup) => {
    setDrawer({ type: 'skill', skill });
  }, []);

  const handleSelectProject = useCallback((project: ProjectItem) => {
    setDrawer({ type: 'project', project });
  }, []);

  const atIntro = !hasBoarded && displayedStation.index === 0 && uiProgress < 0.04;
  const atContact = displayedStation.index === 6 && uiProgress >= 0.92;
  const showStationCard = hasBoarded && !atIntro && !atContact && !drawer && !menuOpen;

  return (
    <>
      {/* Initial Loading Experience */}
      <div className={`loader-screen ${ready ? 'is-hidden' : ''}`} aria-hidden={ready}>
        <TrainFront size={34} color="#C97857" strokeWidth={1.5} />
        <div className="loader-emblem">{OWNER.name}</div>
        <div className="loader-track">
          <div className="loader-fill" style={{ width: `${loadPct}%` }} />
        </div>
        <div className="loader-meta">
          {loadPct < 100 ? 'Preparing 3D Railway Corridor…' : 'Departure Ready'}
        </div>
      </div>

      {/* Fixed Interactive 3D Viewport */}
      <div className="canvas-shell">
        <WebGLErrorBoundary>
          <RailwayScene
            progressRef={progressRef}
            arrivalRef={arrivalRef}
            speedRef={speedRef}
            activeStationId={activeStation.id}
            hasBoarded={hasBoarded}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            theme={theme}
            onOpenStation={handleOpenStationDrawer}
            onSelectSkill={handleSelectSkill}
            onSelectProject={handleSelectProject}
            onReady={() => setReady(true)}
          />
        </WebGLErrorBoundary>
      </div>

      <div className="cinematic-vignette" aria-hidden="true" />

      {/* Minimal Persistent Top Navigation Chrome */}
      <header className="top-hud">
        <button
          type="button"
          className="brand-mark"
          onClick={handleReturnStart}
          title="Return to Origin Terminal"
        >
          <span className="brand-dot" />
          <span className="brand-text">
            <span className="brand-name">{OWNER.name}</span>
            <span className="brand-sub">THE JOURNEY</span>
          </span>
        </button>

        <div className="hud-actions">
          <div className="theme-switcher" role="radiogroup" aria-label="Environment lighting theme">
            {(
              [
                { id: 'morning', label: 'Morning', icon: Sun },
                { id: 'sunset', label: 'Sunset', icon: Sunset },
                { id: 'night', label: 'Night', icon: Moon },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={theme === id}
                aria-label={`${label} environment`}
                title={`${label} lighting`}
                className={`theme-btn ${theme === id ? 'is-active' : ''}`}
                onClick={() => setTheme(id)}
              >
                <Icon size={13} />
                <span className="hide-md">{label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="hud-pill hud-motion-btn"
            onClick={() => setReducedMotion((v) => !v)}
            title="Toggle Reduced Motion"
            aria-label="Toggle Reduced Motion"
          >
            <ZapOff size={14} color={reducedMotion ? '#C97857' : '#6E544B'} />
            <span className="hide-sm">{reducedMotion ? 'Motion Off' : 'Motion On'}</span>
          </button>

          {!atIntro && (
            <button
              type="button"
              className="hud-pill hud-origin-btn"
              onClick={handleReturnStart}
              title="Return to Start"
              aria-label="Return to Origin"
            >
              <RotateCcw size={13} />
              <span className="hide-sm">Origin</span>
            </button>
          )}

          <div className="hud-pill hud-counter" aria-label="Current station number">
            <span className="hud-index">0{activeStation.index + 1}</span>
            <span style={{ color: '#64748b' }}>/ 07</span>
          </div>

          <button
            type="button"
            className="hud-pill is-accent hud-menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open station menu"
          >
            <Menu size={14} />
            <span className="hide-sm">Stations</span>
          </button>
        </div>
      </header>

      {/* SCENE 01 — HERO ARRIVAL OVERLAY */}
      <section className={`intro-overlay ${!atIntro ? 'is-hidden' : ''}`} aria-hidden={!atIntro}>
        <div className="intro-content">
          <div className="intro-eyebrow">Station 01 · A Digital World</div>
          <h1 className="intro-title">{OWNER.name}</h1>
          <div className="intro-subline">{OWNER.tagline}</div>
          <p className="intro-role">{OWNER.role}</p>

          <div className="intro-cta-row">
            <button type="button" className="btn-primary-cinematic" onClick={handleBoard}>
              <span>Board the Train</span>
              <ArrowRight size={15} />
            </button>
            <button type="button" className="btn-ghost-cinematic" onClick={handleSkipIntro}>
              <SkipForward size={14} />
              <span>Skip Intro</span>
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Station-Specific Editorial Layouts (Stations 02–06) */}
      {showStationCard && (
        <StationLayouts
          station={displayedStation}
          phase={cardPhase}
          reducedMotion={reducedMotion}
          onExploreStation={handleOpenStationDrawer}
          onSelectStation={handleSelectStation}
          onSelectSkill={handleSelectSkill}
          onSelectProject={handleSelectProject}
        />
      )}

      {/* Scroll Hint hidden when right side holds a card */}
      <div
        className={`scroll-hint ${
          !showStationCard ||
          displayedStation.id === 'about' ||
          displayedStation.id === 'projects' ||
          displayedStation.id === 'experience'
            ? 'is-hidden'
            : ''
        }`}
      >
        <span>Scroll to travel</span>
        <ChevronDown size={14} />
      </div>

      {/* STATION 07 — CENTERED CLOSING DESTINATION COMPOSITION (Special Exception!) */}
      {atContact && !drawer && !menuOpen && (
        <Editorial3DCard
          key="contact-slot"
          side="center"
          phase={cardPhase}
          reducedMotion={reducedMotion}
        >
          <div className="sp-header stagger-1" style={{ justifyContent: 'center', gap: 18 }}>
            <span className="sp-code">Station 07 · Final Destination</span>
            <span className="sp-km">KM 136.0</span>
          </div>
          <h2 className="sp-title stagger-2" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.1rem)', lineHeight: 1.06 }}>
            Thank you for taking the journey.
          </h2>
          <p className="sp-subtitle stagger-2" style={{ fontSize: '1.45rem', marginTop: 8 }}>
            Let&apos;s connect.
          </p>

          <div className="contact-btn-row stagger-3">
            <a className="btn-primary-cinematic" href={`mailto:${OWNER.email}`}>
              <Mail size={15} />
              <span>Contact via Email</span>
            </a>
            <a
              className="btn-ghost-cinematic"
              href={OWNER.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={14} />
              <span>Visit GitHub</span>
            </a>
            {OWNER.linkedinUrl ? (
              <a
                className="btn-ghost-cinematic"
                href={OWNER.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={14} />
                <span>Visit LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn-ghost-cinematic"
                onClick={() => setLinkedinHint((v) => !v)}
              >
                <Linkedin size={14} />
                <span>Visit LinkedIn</span>
              </button>
            )}
          </div>

          {linkedinHint && !OWNER.linkedinUrl && (
            <p className="sp-body" style={{ fontSize: '0.82rem', marginTop: 10 }}>
              <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              LinkedIn profile link coming soon.
            </p>
          )}

          <div
            className="chapter-actions stagger-4"
            style={{ justifyContent: 'center', gap: 12, marginTop: 22 }}
          >
            <button
              type="button"
              className="btn-ghost-cinematic btn-sm"
              onClick={() => goToStation(5)}
            >
              <ChevronDown size={14} style={{ transform: 'rotate(90deg)' }} />
              <span>Previous Station</span>
            </button>
            <button type="button" className="btn-ghost-cinematic btn-sm" onClick={handleReturnStart}>
              <RotateCcw size={13} />
              <span>Return to Origin</span>
            </button>
          </div>
        </Editorial3DCard>
      )}

      {/* Bottom Interactive Railway Progress Bar */}
      <nav className="journey-rail" aria-label="Journey progress">
        <div className="rail-track-wrap">
          <div className="rail-line-bg" />
          <div className="rail-line-fill" style={{ width: `${uiProgress * 100}%` }} />
          {STATIONS.map((stn) => {
            const isActive = stn.id === activeStation.id;
            const isVisited = uiProgress >= stn.progress - 0.02;
            return (
              <button
                key={stn.id}
                type="button"
                className={`rail-stop-btn ${isActive ? 'is-active' : ''} ${
                  isVisited ? 'is-visited' : ''
                }`}
                style={{ left: `${stn.progress * 100}%` }}
                onClick={(e) => {
                  e.stopPropagation();
                  goToStation(stn);
                }}
                title={`${stn.code} — ${stn.label}`}
                aria-label={`Travel to ${stn.code}: ${stn.label}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="rail-stop-dot" />
              </button>
            );
          })}
        </div>
        <div className="rail-status-group">
          <span className={`rail-phase ${displaySpeed >= 12 ? 'is-moving' : ''}`}>
            {drivePhase}
          </span>
          <div className="rail-telemetry">
            <span className="rail-speed">{displaySpeed}</span> KM/H
          </div>
        </div>
      </nav>

      {/* Interactive Modals / Drawers */}
      <StationMenu
        open={menuOpen}
        activeIndex={activeStation.index}
        onSelect={handleSelectStation}
        onClose={() => setMenuOpen(false)}
      />
      <DetailDrawer payload={drawer} onClose={() => setDrawer(null)} />

      {/* Virtual Scroll Track driving ScrollTrigger */}
      <div ref={scrollTrackRef} className="scroll-track" aria-hidden="true" />
    </>
  );
}
