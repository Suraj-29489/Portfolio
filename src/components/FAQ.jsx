import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';
import GlassCard from './GlassCard';

function renderInlineCode(text) {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') ? (
      <code
        key={i}
        className="px-1.5 py-0.5 rounded-md font-mono-tech text-[0.82em] font-semibold border"
        style={{
          background: 'var(--pill-bg)',
          borderColor: 'var(--pill-border)',
          color: 'var(--pill-text)',
        }}
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    )
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <h2 className="section-title text-[clamp(2.1rem,4vw,2.75rem)] font-bold leading-tight mb-3">
            FAQ
          </h2>
          <p className="text-[var(--text-secondary)] text-base">
            Quick answers before you email me (or ask Yamada).
          </p>
        </motion.div>

        <div className="flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <GlassCard
                  className="rounded-[20px] relative transition-all duration-300"
                  style={{
                    boxShadow: isOpen
                      ? '0 16px 40px rgba(0,0,0,0.28), 0 0 0 1px rgba(168,85,247,0.45), var(--glass-inner-glow)'
                      : 'var(--glass-shadow), var(--glass-inner-glow)',
                  }}
                >
                  {/* Crisp Left Accent Glow Bar when Open */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-all duration-300"
                    style={{
                      opacity: isOpen ? 1 : 0,
                      transform: isOpen ? 'scaleY(1)' : 'scaleY(0.2)',
                      background:
                        'linear-gradient(to bottom, #a855f7, #ec4899 55%, #38bdf8)',
                      boxShadow: isOpen ? '0 0 14px rgba(168,85,247,0.75)' : 'none',
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4.5 text-left font-display text-[1.02rem] font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.1 : 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                        isOpen
                          ? 'text-white border-transparent'
                          : 'text-[var(--text-secondary)] border-purple-300/20 bg-white/5'
                      }`}
                      style={
                        isOpen
                          ? {
                              background:
                                'linear-gradient(135deg, var(--accent-primary), var(--accent-pink))',
                            }
                          : undefined
                      }
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-6 pb-5 pt-2 text-[0.93rem] leading-relaxed text-[var(--text-secondary)] border-t"
                          style={{ borderColor: 'var(--glass-border)' }}
                        >
                          <p>{renderInlineCode(item.answer)}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
