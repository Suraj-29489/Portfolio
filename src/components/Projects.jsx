import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  Calculator,
  ArrowLeftRight,
  Palette,
  Braces,
  Timer,
  Hash,
  Sparkles,
} from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';

/* --------------------------------------------------------------------------
   Live Animated Mini-Previews (replacing static empty icon boxes)
   -------------------------------------------------------------------------- */
function TradeSyncPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0b0d18] via-[#13112b] to-[#0a1929] p-4 flex flex-col justify-between">
      {/* Subtle terminal grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(168,85,247,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.25) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Top mini KPI row */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5">
        <span className="px-2 py-0.5 rounded-full font-mono-tech text-[0.62rem] font-semibold bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
          Win 64.2%
        </span>
        <span className="px-2 py-0.5 rounded-full font-mono-tech text-[0.62rem] font-semibold bg-purple-500/20 border border-purple-400/35 text-purple-200">
          PF 2.4
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono-tech text-[0.62rem] font-semibold bg-sky-500/15 border border-sky-400/35 text-sky-200">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          AI Sync
        </span>
      </div>

      {/* Animated Glowing SVG Equity Curve */}
      <svg
        viewBox="0 0 260 92"
        className="relative z-10 w-full h-24 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tsCurveStroke" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="55%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="tsCurveFill" x1="0" y1="0" x2="0" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d="M4 76 L34 68 L56 72 L86 52 L112 58 L142 36 L168 42 L198 20 L226 26 L256 8 L256 90 L4 90 Z"
          fill="url(#tsCurveFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.25 }}
        />

        <motion.path
          d="M4 76 L34 68 L56 72 L86 52 L112 58 L142 36 L168 42 L198 20 L226 26 L256 8"
          stroke="url(#tsCurveStroke)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: 'drop-shadow(0 0 8px rgba(168,85,247,0.7))' }}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />

        <motion.circle
          cx="256"
          cy="8"
          r="4"
          fill="#38bdf8"
          animate={{ scale: [1, 1.5, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ filter: 'drop-shadow(0 0 8px #38bdf8)' }}
        />
      </svg>

      {/* Bottom mini axis label */}
      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[0.6rem] text-slate-400">
        <span>EQUITY CURVE</span>
        <span className="text-emerald-300 font-semibold">+28.4%</span>
      </div>
    </div>
  );
}

function CandlebookPreview() {
  const lines = [
    { w: '72%', delay: 0.1 },
    { w: '88%', delay: 0.35 },
    { w: '56%', delay: 0.6 },
    { w: '82%', delay: 0.85 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#fdf6e7] via-[#f7ebd3] to-[#efe0c2] p-4 flex flex-col justify-between">
      {/* Soft warm vintage glow */}
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl bg-amber-300/45 pointer-events-none"
      />

      {/* Ruled notebook lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-65"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0px, transparent 22px, rgba(180, 140, 92, 0.24) 23px)',
        }}
      />

      {/* Vintage vertical red margin line */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-9 w-px bg-rose-400/45 pointer-events-none"
      />

      {/* Mini notebook header */}
      <div className="relative z-10 pl-8 flex items-center justify-between">
        <span className="font-serif italic text-xs font-semibold text-amber-950/85">
          Trading Journal • Ch. 04
        </span>
        <span className="font-mono-tech text-[0.58rem] px-1.5 py-0.5 rounded bg-amber-900/10 text-amber-900">
          SQLite + Cloud
        </span>
      </div>

      {/* Animated handwriting strokes */}
      <div className="relative z-10 pl-8 flex flex-col gap-3.5 my-auto py-2">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="h-2 rounded-full bg-amber-950/35"
            initial={{ width: '0%', opacity: 0.3 }}
            animate={{ width: line.w, opacity: [0.45, 0.8, 0.45] }}
            transition={{
              width: { duration: 1.2, delay: line.delay, ease: 'easeOut' },
              opacity: { duration: 3.2, delay: line.delay, repeat: Infinity, ease: 'easeInOut' },
            }}
          />
        ))}
      </div>

      {/* Bottom stamp */}
      <div className="relative z-10 pl-8 flex items-center justify-between font-mono-tech text-[0.6rem] text-amber-900/75">
        <span>Synced • Offline-first</span>
        <Sparkles className="w-3 h-3 text-amber-600" />
      </div>
    </div>
  );
}

function ToolsFourgePreview() {
  const tiles = [
    { icon: Calculator, label: 'Calc', color: 'text-purple-400', delay: 0 },
    { icon: ArrowLeftRight, label: 'Unit', color: 'text-sky-400', delay: 0.2 },
    { icon: Palette, label: 'Color', color: 'text-pink-400', delay: 0.4 },
    { icon: Braces, label: 'JSON', color: 'text-emerald-400', delay: 0.6 },
    { icon: Timer, label: 'Timer', color: 'text-amber-400', delay: 0.8 },
    { icon: Hash, label: 'Hash', color: 'text-indigo-400', delay: 1.0 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e1b4b]/80 to-[#0c4a6e]/65 p-4 flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.22),transparent_60%)] pointer-events-none"
      />
      <div className="relative z-10 grid grid-cols-3 gap-2.5 w-full max-w-[230px]">
        {tiles.map((t) => {
          const TileIcon = t.icon;
          return (
            <motion.div
              key={t.label}
              animate={{ y: [0, -4, 0] }}
              transition={{
                duration: 3.4,
                delay: t.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={{ scale: 1.12, y: -5 }}
              className="rounded-xl p-2.5 flex flex-col items-center gap-1 border border-white/15 bg-white/10 backdrop-blur-md shadow-lg hover:border-sky-300/60 hover:bg-white/20 transition-colors"
            >
              <TileIcon className={`w-4 h-4 ${t.color}`} />
              <span className="font-mono-tech text-[0.58rem] font-medium text-white/85">
                {t.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectMiniPreview({ project }) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(project.video) && !videoFailed;

  const renderAnimatedPreview = () => {
    if (project.id === 'tradesync') return <TradeSyncPreview />;
    if (project.id === 'candlebook') return <CandlebookPreview />;
    return <ToolsFourgePreview />;
  };

  return (
    <div
      className="relative h-48 w-full overflow-hidden border-b shrink-0"
      style={{ borderColor: 'var(--glass-border)' }}
    >
      {/* Live Animated Mini UI Preview */}
      <div className={`w-full h-full transition-opacity duration-500 ${videoReady ? 'opacity-0' : 'opacity-100'}`}>
        {renderAnimatedPreview()}
      </div>

      {/* Optional Looping Video Override when present in public/videos/ */}
      {showVideo && (
        <video
          src={project.video}
          poster={project.poster || undefined}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Badge */}
      <span
        className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full font-mono-tech text-[0.62rem] font-semibold uppercase tracking-wider border backdrop-blur-md shadow-sm"
        style={{
          background: 'var(--badge-pill-bg)',
          color: 'var(--badge-pill-text)',
          borderColor: 'var(--badge-pill-border)',
        }}
      >
        {project.badge}
      </span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Holographic 3D Spotlight Showcase Card (GPU-smooth CSS flex transition)
   -------------------------------------------------------------------------- */
function HoloProjectCard({ project, isExpanded, isDimmed, isResizing, onHoverIntent, onClickActivate }) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Reset tilt whenever the deck starts resizing so 3D rotation never fights horizontal slide
  useEffect(() => {
    if (isResizing) {
      setTilt({ rx: 0, ry: 0 });
    }
  }, [isResizing]);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    // Update holographic sheen via direct DOM style to avoid React re-render jitter on every mouse pixel
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0.36';
      sheenRef.current.style.background = `radial-gradient(380px circle at ${px}% ${py}%, rgba(168,85,247,0.36), rgba(56,189,248,0.22) 32%, rgba(236,72,153,0.18) 54%, transparent 72%)`;
    }

    if (
      !isResizing &&
      isExpanded &&
      window.innerWidth >= 1024 &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTilt({
        rx: (50 - py) * 0.08,
        ry: (px - 50) * 0.08,
      });
    }
  };

  const handlePointerLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = '0';
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={onHoverIntent}
      onClick={onClickActivate}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative rounded-[24px] flex flex-col overflow-hidden cursor-pointer lg:min-w-0"
      style={{
        flex: isExpanded ? '2.15 1 0%' : '1 1 0%',
        opacity: isDimmed ? 0.8 : 1,
        willChange: 'flex-grow, transform',
        transform: `translateZ(0) perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
          isDimmed ? 0.985 : 1
        })`,
        transition:
          'flex 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 360ms ease',
        boxShadow: isExpanded
          ? '0 22px 54px rgba(0,0,0,0.32), 0 0 0 1px rgba(168,85,247,0.45), 0 0 28px rgba(56,189,248,0.14), var(--glass-inner-glow)'
          : 'var(--glass-shadow), var(--glass-inner-glow)',
      }}
    >
      {/* Dedicated GPU-composited glass layer (lighter blur(14px) prevents repaint stutter during resize) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[24px]"
        style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(14px) saturate(165%)',
          WebkitBackdropFilter: 'blur(14px) saturate(165%)',
          border: '1px solid var(--glass-border)',
          transform: 'translateZ(0)',
        }}
      />

      {/* Mouse-tracking Holographic Foil Sheen (updated directly without React re-renders) */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 rounded-[24px] transition-opacity duration-300"
        style={{
          opacity: 0,
          mixBlendMode: 'screen',
        }}
      />

      {/* Live Animated Mini-Preview */}
      <div className="relative z-10">
        <ProjectMiniPreview project={project} />
      </div>

      {/* Content wrapper with min-width to prevent text/pill reflow jitter mid-slide */}
      <div
        className="relative z-10 p-5 sm:p-6 flex flex-col flex-1 gap-3 lg:min-w-[270px] transition-opacity duration-300"
        style={{ opacity: isDimmed ? 0.88 : 1 }}
      >
        <div>
          {project.subtitle && (
            <div
              className="font-mono-tech text-[0.68rem] font-semibold uppercase tracking-wider mb-1 whitespace-nowrap"
              style={{ color: 'var(--eyebrow-color)' }}
            >
              {project.subtitle}
            </div>
          )}
          <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] leading-tight whitespace-nowrap">
            {project.title}
          </h3>
        </div>

        <p className="text-[var(--text-secondary)] text-[0.88rem] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-0.5 rounded-full font-mono-tech text-[0.66rem] font-semibold border whitespace-nowrap"
              style={{
                background: 'var(--pill-bg)',
                borderColor: 'var(--pill-border)',
                color: 'var(--pill-text)',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div
          className="flex flex-wrap items-center gap-2.5 pt-3.5 mt-auto border-t"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95 hover:shadow-[0_0_24px_rgba(168,85,247,0.45)]"
            style={{
              background: 'linear-gradient(95deg, var(--accent-primary), var(--accent-pink))',
              boxShadow: '0 4px 16px rgba(168, 85, 247, 0.28)',
            }}
          >
            <span>{project.demoLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] border hover:border-purple-400/70 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 active:scale-95"
            style={{
              background: 'var(--btn-ghost-bg)',
              borderColor: 'var(--btn-ghost-border)',
            }}
          >
            <Github className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </article>
  );
}

/* --------------------------------------------------------------------------
   Main Projects Section
   -------------------------------------------------------------------------- */
export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState('tradesync');
  const [isResizing, setIsResizing] = useState(false);
  const hoverTimerRef = useRef(null);
  const resizeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
    };
  }, []);

  const triggerActivate = (id) => {
    if (id === activeId) return;
    setActiveId(id);
    setIsResizing(true);
    if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
    resizeTimerRef.current = setTimeout(() => setIsResizing(false), 520);
  };

  const handleHoverIntent = (id) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => triggerActivate(id), 50);
  };

  const handleDeckLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <h2 className="section-title text-[clamp(2.1rem,4vw,2.75rem)] font-bold leading-tight mb-3">
            Featured Projects
          </h2>
          <p className="text-[var(--text-secondary)] text-base">
            Hover or tap any card to expand its live showcase preview.
          </p>
        </motion.div>

        {/* Sliding Apple-Glass Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {PROJECT_FILTERS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  const next =
                    tab.id === 'all'
                      ? PROJECTS
                      : PROJECTS.filter((p) => p.category === tab.id);
                  if (next[0]) setActiveId(next[0].id);
                }}
                className={`relative px-4 py-2 rounded-full font-mono-tech text-[0.78rem] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'apple-glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{
                      background:
                        'linear-gradient(95deg, var(--accent-primary), var(--accent-pink))',
                      boxShadow:
                        '0 6px 22px rgba(168, 85, 247, 0.36), 0 0 12px rgba(56, 189, 248, 0.18)',
                    }}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Soft Zero-Gravity Ambient Float Wrapper */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Interactive Expanding Horizontal Spotlight Deck (desktop) / Clean Stack (mobile) */}
          <div
            onMouseLeave={handleDeckLeave}
            className="flex flex-col lg:flex-row gap-5 lg:min-h-[475px] items-stretch"
          >
            {visibleProjects.map((project) => {
              const isExpanded =
                visibleProjects.length > 1 && activeId === project.id;
              const isDimmed =
                visibleProjects.length > 1 && activeId !== project.id;

              return (
                <HoloProjectCard
                  key={project.id}
                  project={project}
                  isExpanded={isExpanded}
                  isDimmed={isDimmed}
                  isResizing={isResizing}
                  onHoverIntent={() => handleHoverIntent(project.id)}
                  onClickActivate={() => triggerActivate(project.id)}
                />
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
