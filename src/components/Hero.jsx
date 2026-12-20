import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Terminal,
  Activity,
  BookOpen,
  Wrench,
  ChevronDown,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  mail: Mail,
};

const INTRO_COMMANDS = [
  { cmd: 'whoami', out: 'Suraj Koley — Full Stack & AI Builder' },
  { cmd: 'ls projects/', out: 'TradeSync  Candlebook  ToolsFourge' },
  { cmd: 'status', out: 'Open to internships & freelance' },
];

const QUICK_COMMANDS = [
  { id: 'about', label: 'about', reply: 'Navigating to #about — BCA student & builder in Kolkata.' },
  { id: 'skills', label: 'skills', reply: 'Opening #skills — React, Next.js, Flutter, Node, Python, AI.' },
  { id: 'projects', label: 'projects', reply: 'Jumping to #projects — TradeSync, Candlebook, ToolsFourge.' },
  { id: 'contact', label: 'contact', reply: 'Opening #contact — surajkoley009@gmail.com' },
];

const PROJECT_APPS = [
  { id: 'tradesync', name: 'TradeSync', icon: Activity, color: 'text-purple-400' },
  { id: 'candlebook', name: 'Candlebook', icon: BookOpen, color: 'text-amber-400' },
  { id: 'toolsfourge', name: 'ToolsFourge', icon: Wrench, color: 'text-sky-400' },
];

function WindowTitleBar({ title, badge, focused }) {
  return (
    <div
      className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b select-none"
      style={{
        borderColor: 'var(--glass-border)',
        background: focused ? 'rgba(168, 85, 247, 0.08)' : 'rgba(255, 255, 255, 0.03)',
      }}
    >
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
      </div>
      <span className="font-mono-tech text-[0.72rem] font-medium text-[var(--text-secondary)] truncate">
        {title}
      </span>
      <span className="font-mono-tech text-[0.62rem] uppercase tracking-wider text-[var(--text-muted)] whitespace-nowrap shrink-0 text-right">
        {badge || ''}
      </span>
    </div>
  );
}

export default function Hero() {
  const workspaceRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [focusedWindow, setFocusedWindow] = useState('profile');
  const [zOrder, setZOrder] = useState(['dock', 'terminal', 'profile']);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [pausedWindow, setPausedWindow] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Rotating role inside profile.app
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Live terminal typing state
  const [termLines, setTermLines] = useState([]);
  const [activeCmdIdx, setActiveCmdIdx] = useState(0);
  const [typedCmd, setTypedCmd] = useState('');

  // Responsive check (disable free dragging on mobile/tablet so scroll stays smooth)
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Subtle mouse parallax depth across the Hero workspace
  useEffect(() => {
    if (!isDesktop) return undefined;
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isDesktop]);

  // Role typewriter
  useEffect(() => {
    const currentRole = PROFILE.rotatingRoles[roleIndex];
    let timeout;
    if (!isDeleting && displayedRole === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedRole === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
      }, 360);
    } else {
      const next = isDeleting
        ? currentRole.slice(0, displayedRole.length - 1)
        : currentRole.slice(0, displayedRole.length + 1);
      timeout = setTimeout(() => setDisplayedRole(next), isDeleting ? 45 : 90);
    }
    return () => clearTimeout(timeout);
  }, [displayedRole, isDeleting, roleIndex]);

  // Auto-typing terminal intro sequence
  useEffect(() => {
    if (activeCmdIdx >= INTRO_COMMANDS.length) return undefined;
    const current = INTRO_COMMANDS[activeCmdIdx];

    if (typedCmd.length < current.cmd.length) {
      const t = setTimeout(() => {
        setTypedCmd(current.cmd.slice(0, typedCmd.length + 1));
      }, 65);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setTermLines((prev) => [...prev, current]);
      setTypedCmd('');
      setActiveCmdIdx((i) => i + 1);
    }, 380);
    return () => clearTimeout(t);
  }, [activeCmdIdx, typedCmd]);

  const bringToFront = (id) => {
    setFocusedWindow(id);
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const getZ = (id) => 10 + zOrder.indexOf(id) * 5;

  const focusRingStyle = (id) => ({
    boxShadow:
      focusedWindow === id
        ? '0 24px 60px rgba(0,0,0,0.42), 0 0 0 1px rgba(168,85,247,0.55), 0 0 28px rgba(56,189,248,0.18), var(--glass-inner-glow)'
        : 'var(--glass-shadow), var(--glass-inner-glow)',
  });

  const handleQuickCommand = (item) => {
    bringToFront('terminal');
    setTermLines((prev) => [
      ...prev.slice(-4),
      { cmd: `cd #${item.id}`, out: item.reply },
    ]);
    const el = document.getElementById(item.id);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={workspaceRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 overflow-x-clip"
    >
      {/* Spatial OS Desktop Area */}
      <div
        className={`relative w-full max-w-6xl mx-auto ${
          isDesktop
            ? 'h-[610px] my-auto'
            : 'flex flex-col gap-5 py-6'
        }`}
      >
        {/* Window 1: profile.app (Main Identity Window) */}
        <motion.div
          drag={isDesktop}
          dragConstraints={workspaceRef}
          dragMomentum={false}
          dragElastic={0.08}
          onPointerDown={() => bringToFront('profile')}
          onHoverStart={() => setPausedWindow('profile')}
          onHoverEnd={() => setPausedWindow((w) => (w === 'profile' ? null : w))}
          onDragStart={() => setPausedWindow('profile')}
          onDragEnd={() => setPausedWindow((w) => (w === 'profile' ? null : w))}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: isDesktop ? parallax.y * -10 : 0,
            x: isDesktop ? parallax.x * -10 : 0,
            scale: 1,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={
            isDesktop
              ? 'absolute left-[6%] top-[44px] w-[390px] cursor-grab active:cursor-grabbing'
              : 'w-full'
          }
          style={{ zIndex: getZ('profile') }}
        >
          <motion.div
            animate={
              reducedMotion || pausedWindow === 'profile'
                ? { x: 0, y: 0, rotate: 0 }
                : isDesktop
                ? { y: [0, -14, 0, 10, 0], x: [0, 6, 0, -6, 0], rotate: [0, 1.2, 0, -1, 0] }
                : { y: [0, -5, 0] }
            }
            transition={
              reducedMotion || pausedWindow === 'profile'
                ? { duration: 0.35, ease: 'easeOut' }
                : { duration: isDesktop ? 7 : 5.5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="apple-glass rounded-2xl overflow-hidden"
            style={focusRingStyle('profile')}
          >
          <WindowTitleBar
            title="suraj_koley.dev"
            badge="profile.app"
            focused={focusedWindow === 'profile'}
          />

          <div className="p-5 flex flex-col gap-4">
            {/* Portrait + Identity Row */}
            <div className="flex items-center gap-4">
              <div
                className="w-20 h-20 rounded-2xl p-[1.5px] shrink-0"
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #ec4899 55%, #38bdf8)',
                }}
              >
                <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-900">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
                  {PROFILE.name}
                </h1>
                <div className="font-mono-tech text-xs text-[var(--text-secondary)] mt-1 flex items-center gap-1 min-h-[1.2rem]">
                  <span className="gradient-text-vivid font-semibold truncate">
                    {displayedRole || 'Full Stack Developer'}
                  </span>
                  <span className="typed-cursor" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Status Pill */}
            <div
              className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full border text-[0.72rem] font-medium text-[var(--text-primary)]"
              style={{
                background: 'var(--skill-pill-bg)',
                borderColor: 'var(--pill-border)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Work &bull; Kolkata / Remote</span>
            </div>

            <p className="text-[var(--text-secondary)] text-[0.86rem] leading-relaxed">
              Building modern web applications, AI-powered solutions, and crisp developer tools.
            </p>

            {/* Compact CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="#projects"
                onPointerDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  background: 'var(--cta-solid-bg)',
                  color: 'var(--cta-solid-text)',
                  boxShadow: 'var(--cta-solid-shadow)',
                }}
              >
                <span>View Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#contact"
                onPointerDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] border hover:border-purple-400/60 transition-all hover:-translate-y-0.5"
                style={{
                  background: 'var(--btn-ghost-bg)',
                  borderColor: 'var(--btn-ghost-border)',
                }}
              >
                <span>Get In Touch</span>
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          </motion.div>
        </motion.div>

        {/* Window 2: terminal.sh (Live Interactive Terminal Window) */}
        <motion.div
          drag={isDesktop}
          dragConstraints={workspaceRef}
          dragMomentum={false}
          dragElastic={0.08}
          onPointerDown={() => bringToFront('terminal')}
          onHoverStart={() => setPausedWindow('terminal')}
          onHoverEnd={() => setPausedWindow((w) => (w === 'terminal' ? null : w))}
          onDragStart={() => setPausedWindow('terminal')}
          onDragEnd={() => setPausedWindow((w) => (w === 'terminal' ? null : w))}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: isDesktop ? parallax.y * 12 : 0,
            x: isDesktop ? parallax.x * 12 : 0,
            scale: 1,
          }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={
            isDesktop
              ? 'absolute right-[5%] top-[118px] w-[470px] cursor-grab active:cursor-grabbing'
              : 'w-full'
          }
          style={{ zIndex: getZ('terminal') }}
        >
          <motion.div
            animate={
              reducedMotion || pausedWindow === 'terminal'
                ? { x: 0, y: 0, rotate: 0 }
                : isDesktop
                ? { y: [0, 12, 0, -14, 0], x: [0, -8, 0, 6, 0], rotate: [0, -1.2, 0, 1, 0] }
                : { y: [0, -5, 0] }
            }
            transition={
              reducedMotion || pausedWindow === 'terminal'
                ? { duration: 0.35, ease: 'easeOut' }
                : { duration: isDesktop ? 8.5 : 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }
            }
            className="apple-glass rounded-2xl overflow-hidden"
            style={focusRingStyle('terminal')}
          >
          <WindowTitleBar
            title="terminal.sh"
            badge="zsh"
            focused={focusedWindow === 'terminal'}
          />

          <div className="p-5 font-mono-tech text-[0.78rem] sm:text-[0.81rem] leading-relaxed flex flex-col gap-2.5 min-h-[225px]">
            <div className="flex items-center gap-1.5 text-[var(--text-muted)] text-[0.7rem] mb-0.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>suraj@yamada-os ~ %</span>
            </div>

            {termLines.map((line, i) => (
              <div key={`${line.cmd}-${i}`} className="flex flex-col gap-0.5">
                <div className="text-[var(--text-primary)]">
                  <span className="text-emerald-400 mr-1.5">&gt;</span>
                  <span>{line.cmd}</span>
                </div>
                <div className="text-[var(--text-secondary)] pl-3.5">
                  {line.out}
                </div>
              </div>
            ))}

            {/* Active typing line */}
            {activeCmdIdx < INTRO_COMMANDS.length ? (
              <div className="text-[var(--text-primary)]">
                <span className="text-emerald-400 mr-1.5">&gt;</span>
                <span>{typedCmd}</span>
                <span className="typed-cursor" aria-hidden="true" />
              </div>
            ) : (
              <div className="text-[var(--text-primary)]">
                <span className="text-emerald-400 mr-1.5">&gt;</span>
                <span className="typed-cursor" aria-hidden="true" />
              </div>
            )}

            {/* Quick Command Chips */}
            <div
              className="mt-auto pt-3 border-t flex flex-wrap items-center gap-1.5"
              style={{ borderColor: 'var(--glass-border)' }}
            >
              <span className="text-[0.65rem] uppercase tracking-wider text-[var(--text-muted)] mr-1">
                Quick run:
              </span>
              {QUICK_COMMANDS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => handleQuickCommand(item)}
                  className="px-2.5 py-1 rounded-full text-[0.7rem] font-medium border hover:border-sky-400/60 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  style={{
                    background: 'var(--pill-bg)',
                    borderColor: 'var(--pill-border)',
                    color: 'var(--pill-text)',
                  }}
                >
                  ./{item.label}
                </button>
              ))}
            </div>
          </div>
          </motion.div>
        </motion.div>

        {/* Window 3: socials.dock (Compact Glass Socials & Quick Project Links) */}
        <motion.div
          drag={isDesktop}
          dragConstraints={workspaceRef}
          dragMomentum={false}
          dragElastic={0.08}
          onPointerDown={() => bringToFront('dock')}
          onHoverStart={() => setPausedWindow('dock')}
          onHoverEnd={() => setPausedWindow((w) => (w === 'dock' ? null : w))}
          onDragStart={() => setPausedWindow('dock')}
          onDragEnd={() => setPausedWindow((w) => (w === 'dock' ? null : w))}
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: isDesktop ? parallax.y * 6 : 0,
            x: isDesktop ? parallax.x * -6 : 0,
            scale: 1,
          }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={
            isDesktop
              ? 'absolute left-[50%] -translate-x-1/2 bottom-[24px] w-auto cursor-grab active:cursor-grabbing'
              : 'w-full'
          }
          style={{ zIndex: getZ('dock') }}
        >
          <motion.div
            animate={
              reducedMotion || pausedWindow === 'dock'
                ? { y: 0 }
                : { y: [0, isDesktop ? -7 : -4, 0] }
            }
            transition={
              reducedMotion || pausedWindow === 'dock'
                ? { duration: 0.3, ease: 'easeOut' }
                : { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
            }
            className="apple-glass rounded-2xl overflow-hidden"
            style={focusRingStyle('dock')}
          >
          <div className="px-3.5 py-2.5 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {/* Social Icons */}
            <div className="flex items-center gap-1">
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.icon === 'mail' ? undefined : '_blank'}
                    rel={social.icon === 'mail' ? undefined : 'noopener noreferrer'}
                    onPointerDown={(e) => e.stopPropagation()}
                    aria-label={social.label}
                    title={social.name}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-purple-500/15 hover:-translate-y-0.5 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:block w-px h-6"
              style={{ background: 'var(--glass-border)' }}
            />

            {/* Mini Project App Icons */}
            <div className="flex items-center gap-1.5">
              {PROJECT_APPS.map((app) => {
                const AppIcon = app.icon;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={scrollToProjects}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[0.72rem] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <AppIcon className={`w-3.5 h-3.5 ${app.color}`} />
                    <span>{app.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Bottom Hint */}
      <a
        href="#about"
        className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-[0.7rem] tracking-[0.12em] uppercase text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
      >
        <span>{isDesktop ? 'Drag windows • Scroll to explore' : 'Scroll to explore'}</span>
        <motion.span
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </motion.span>
      </a>
    </section>
  );
}
