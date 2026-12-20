import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import GlassCard from './GlassCard';

const CONFETTI_PARTICLES = [
  { x: -64, y: -42, color: '#a855f7', size: 7, shape: 'rounded-full' },
  { x: -42, y: -58, color: '#38bdf8', size: 6, shape: 'rounded-sm rotate-45' },
  { x: -16, y: -64, color: '#ec4899', size: 7, shape: 'rounded-full' },
  { x: 14, y: -66, color: '#10b981', size: 6, shape: 'rounded-sm rotate-12' },
  { x: 44, y: -56, color: '#f59e0b', size: 7, shape: 'rounded-full' },
  { x: 66, y: -38, color: '#c084fc', size: 6, shape: 'rounded-sm rotate-45' },
  { x: -58, y: 18, color: '#38bdf8', size: 5, shape: 'rounded-full' },
  { x: 56, y: 22, color: '#ec4899', size: 5, shape: 'rounded-full' },
  { x: -28, y: -36, color: '#fde047', size: 6, shape: 'rounded-full' },
  { x: 30, y: -34, color: '#34d399', size: 6, shape: 'rounded-sm rotate-45' },
];

export default function Contact({ onNotify }) {
  const [copied, setCopied] = useState(false);
  const [burstId, setBurstId] = useState(0);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = PROFILE.email;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      setBurstId((id) => id + 1);
      onNotify?.(`📋 Copied! Slide into my inbox: ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify?.(`⚠️ Could not copy automatically. Email: ${PROFILE.email}`);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="section-title text-[clamp(2.1rem,4vw,2.75rem)] font-bold leading-tight mb-3">
            Let&apos;s Work Together
          </h2>
          <p className="text-[var(--text-secondary)] text-base">
            For projects, employment opportunities, freelance work, or collaborations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <GlassCard className="rounded-[26px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 items-center">
            {/* Left */}
            <div className="flex flex-col gap-4">
              <div
                className="inline-flex items-center gap-2 font-mono-tech text-[0.72rem] font-semibold tracking-[0.12em] uppercase"
                style={{ color: 'var(--eyebrow-color)' }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ background: 'var(--eyebrow-dot)' }}
                  />
                </span>
                <span>AVAILABLE FOR WORK</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug tracking-tight text-[var(--text-primary)]">
                Have an idea or role in mind? Let&apos;s build something crisp.
              </h3>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {[
                  `📍 ${PROFILE.location}`,
                  `⚡ ${PROFILE.responseTime}`,
                  `💼 ${PROFILE.availability}`,
                ].map((label) => (
                  <motion.span
                    key={label}
                    whileHover={{ y: -3, scale: 1.04 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-[0.82rem] font-medium border cursor-default"
                    style={{
                      background: 'var(--skill-pill-bg)',
                      borderColor: 'var(--pill-border)',
                      color: 'var(--skill-pill-text)',
                    }}
                  >
                    {label}
                  </motion.span>
                ))}
              </div>

              {/* Fun Interactive Status Pill */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-flex self-start items-center gap-2.5 mt-1 px-3.5 py-2 rounded-2xl border text-[0.76rem] font-medium text-[var(--text-secondary)]"
                style={{
                  background: 'var(--panel-inset-bg)',
                  borderColor: 'var(--glass-border)',
                }}
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Replies fast (unless I&apos;m watching charts or debugging at 2 AM)</span>
              </motion.div>
            </div>

            {/* Right */}
            <div
              className="p-6 rounded-2xl border flex flex-col gap-3"
              style={{
                background: 'var(--panel-inset-bg)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <span className="font-mono-tech text-[0.7rem] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                DIRECT EMAIL
              </span>

              {/* Primary Email Button with magnetic hover lift & sweeping shimmer */}
              <motion.a
                href={`mailto:${PROFILE.email}`}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-sm sm:text-[0.95rem] font-semibold text-white hover:shadow-[0_12px_32px_rgba(168,85,247,0.45)] transition-shadow"
                style={{
                  background: 'linear-gradient(110deg, #a855f7 0%, #c084fc 50%, #ec4899 100%)',
                  boxShadow: '0 8px 26px rgba(168, 85, 247, 0.32)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.38) 50%, transparent 75%)',
                  }}
                />
                <Mail className="w-4 h-4 shrink-0 relative z-10" />
                <span className="truncate relative z-10">{PROFILE.email}</span>
              </motion.a>

              {/* Copy Email Button with Micro Confetti Burst */}
              <div className="relative">
                <AnimatePresence>
                  {burstId > 0 && copied && (
                    <div
                      key={burstId}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                    >
                      {CONFETTI_PARTICLES.map((p, i) => (
                        <motion.span
                          key={i}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                          animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.15 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                          className={`absolute block ${p.shape}`}
                          style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                            boxShadow: `0 0 8px ${p.color}`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleCopy}
                  whileHover={{ y: -1, scale: 1.015 }}
                  whileTap={{ scale: 0.96 }}
                  animate={copied ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 18 }}
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono-tech text-xs sm:text-[0.8rem] font-medium border transition-colors cursor-pointer ${
                    copied
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-500'
                      : 'text-[var(--text-primary)] hover:border-purple-400/70'
                  }`}
                  style={
                    copied
                      ? undefined
                      : {
                          background: 'var(--btn-ghost-bg)',
                          borderColor: 'var(--btn-ghost-border)',
                        }
                  }
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2 font-semibold"
                      >
                        <Check className="w-4 h-4" />
                        <span>Copied! Slide into my inbox</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy className="w-4 h-4" />
                        <span>Copy Email Address</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
