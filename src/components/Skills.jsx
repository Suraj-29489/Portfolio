import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_FILTERS, SKILL_MODULES } from '../data/portfolioData';
import GlassCard from './GlassCard';

export default function Skills() {
  const [filter, setFilter] = useState('all');

  const visibleModules =
    filter === 'all'
      ? SKILL_MODULES
      : SKILL_MODULES.filter((m) => m.category === filter);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6">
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
            Skills &amp; Toolkit
          </h2>
          <p className="text-[var(--text-secondary)] text-base">
            Interactive module deck spanning full-stack web, mobile, databases, quant trading, and AI.
          </p>
        </motion.div>

        {/* Sliding Apple-Glass Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {SKILL_FILTERS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative px-4 py-2 rounded-full font-mono-tech text-[0.78rem] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'apple-glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-active-pill"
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

        {/* Magnetic Micro-Module Deck */}
        <motion.div
          layout
          className="flex flex-wrap justify-center gap-3.5 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {visibleModules.map((mod, idx) => (
              <motion.div
                layout
                key={mod.name}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, idx % 2 === 0 ? -4 : 4, 0],
                }}
                exit={{ opacity: 0, scale: 0.88 }}
                whileHover={{ y: -7, scale: 1.05 }}
                transition={{
                  layout: { type: 'spring', stiffness: 320, damping: 28 },
                  y: {
                    duration: 4.4 + (idx % 4) * 0.65,
                    delay: (idx % 5) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  opacity: { duration: 0.25 },
                  scale: { type: 'spring', stiffness: 360, damping: 22 },
                }}
              >
                <GlassCard
                  className="rounded-2xl px-4 py-3 flex items-center gap-3 cursor-default group"
                  style={{
                    boxShadow: `0 8px 26px rgba(0,0,0,0.16), 0 0 0 1px ${mod.color}28, var(--glass-inner-glow)`,
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-200 group-hover:scale-125"
                    style={{
                      backgroundColor: mod.color,
                      boxShadow: `0 0 12px ${mod.color}`,
                    }}
                  />
                  <div className="flex flex-col leading-tight">
                    <span className="font-display text-[0.92rem] font-bold text-[var(--text-primary)] whitespace-nowrap">
                      {mod.name}
                    </span>
                    <span className="font-mono-tech text-[0.62rem] uppercase tracking-wider text-[var(--text-muted)]">
                      {mod.tag}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
