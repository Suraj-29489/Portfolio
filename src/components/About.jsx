import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Layers, Zap, Activity } from 'lucide-react';
import { ABOUT_BIO, CURRENTLY_ITEMS, ABOUT_TRAITS, STATS } from '../data/portfolioData';
import GlassCard from './GlassCard';

const TRAIT_ICONS = {
  code: Code2,
  layers: Layers,
  zap: Zap,
  activity: Activity,
};

function CountUpStat({ stat }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || stat.value === null) return undefined;
    const duration = 1100;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(stat.value * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  const text = stat.display ? stat.display : `${count}${stat.suffix || ''}`;

  return (
    <span ref={ref} className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-bold tracking-tight leading-none gradient-text-vivid">
      {text}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 className="section-title text-[clamp(2.1rem,4vw,2.75rem)] font-bold leading-tight mb-3">
            About Me
          </h2>
          <p className="text-[var(--text-secondary)] text-base">
            System profile, current focus, and the principles behind how I ship software.
          </p>
        </motion.div>

        {/* System Profile & Specs Bento Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4.5">
          {/* Main Bio Card (~/bio.md) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex"
          >
            <GlassCard tilt className="rounded-[22px] w-full flex flex-col">
              {/* macOS-style file bar */}
              <div
                className="flex items-center justify-between px-5 py-3 border-b"
                style={{ borderColor: 'var(--glass-border)' }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="font-mono-tech text-[0.72rem] text-[var(--text-secondary)]">
                  {ABOUT_BIO.fileLabel}
                </span>
                <span className="font-mono-tech text-[0.62rem] uppercase tracking-wider text-[var(--text-muted)]">
                  markdown
                </span>
              </div>

              <div className="p-7 sm:p-8 flex flex-col justify-center gap-4 flex-1">
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-snug tracking-tight text-[var(--text-primary)]">
                  {ABOUT_BIO.heading}
                </h3>
                <p className="text-[var(--text-secondary)] text-[0.97rem] leading-relaxed">
                  {ABOUT_BIO.body}
                </p>
              </div>
            </GlassCard>
          </motion.div>

          {/* Interactive "Currently" Live Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 flex"
          >
            <GlassCard tilt className="rounded-[22px] w-full flex flex-col">
              <div
                className="flex items-center justify-between px-5 py-3 border-b"
                style={{ borderColor: 'var(--glass-border)' }}
              >
                <span className="font-mono-tech text-[0.72rem] font-semibold text-[var(--text-primary)]">
                  currently.json
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[0.66rem] text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  LIVE
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1 justify-center">
                {CURRENTLY_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 p-3 rounded-xl border transition-transform duration-200 hover:translate-x-1"
                    style={{
                      background: 'var(--skill-pill-bg)',
                      borderColor: 'var(--glass-border)',
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                      style={{
                        backgroundColor: item.color,
                        boxShadow: `0 0 10px ${item.color}`,
                      }}
                    />
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[0.68rem] uppercase tracking-wider text-[var(--text-muted)]">
                        {item.label}
                      </div>
                      <div className="text-[0.88rem] font-medium text-[var(--text-primary)] leading-snug">
                        {item.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* 4 Hover-Reactive Apple-Glass Spec Tiles */}
          {ABOUT_TRAITS.map((trait, idx) => {
            const Icon = TRAIT_ICONS[trait.icon];
            return (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="sm:col-span-1 lg:col-span-3 flex"
              >
                <GlassCard
                  tilt
                  className="rounded-[20px] p-5 flex flex-col gap-2.5 w-full hover:-translate-y-1"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center border mb-1"
                    style={{
                      background: `${trait.accent}1f`,
                      borderColor: `${trait.accent}55`,
                      color: trait.accent,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="font-display text-[1rem] font-bold text-[var(--text-primary)]">
                    {trait.title}
                  </h4>
                  <p className="text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                    {trait.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}

          {/* 4 Animated Count-Up Stat Pills */}
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="sm:col-span-1 lg:col-span-3 flex"
            >
              <GlassCard className="rounded-2xl py-5 px-4 flex flex-col items-center justify-center text-center gap-1.5 w-full hover:-translate-y-0.5">
                <CountUpStat stat={stat} />
                <div className="font-mono-tech text-[0.72rem] tracking-wide text-[var(--text-secondary)]">
                  {stat.label}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
