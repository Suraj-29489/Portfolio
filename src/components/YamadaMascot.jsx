import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Full-body animated kawaii Panda mascot ("Yamada") wearing a bright green t-shirt.
 * - Sits playfully on top of the "Ask Yamada" pill button when chat is closed
 * - Plays a one-time ~3.6s welcome hop + wave + speech bubble on first load
 * - Jumps and floats up beside the chat window when opened
 * - Tilts head & watches the chat input while the user types
 * - Reacts to moods: idle | happy | angry | side-eye | cute | thinking
 * - Roams over to point at sections when requested in chat
 * - Strictly pointer-events: none so it never blocks UI clicks
 */
export default function YamadaMascot({
  mood = 'idle',
  chatOpen = false,
  isTyping = false,
  guideTarget = null,
  onGuideComplete,
}) {
  const mascotRef = useRef(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [welcoming, setWelcoming] = useState(true);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [roamPos, setRoamPos] = useState(null);

  // One-time landing welcome animation (~3.6s)
  useEffect(() => {
    const t = setTimeout(() => setWelcoming(false), 3600);
    return () => clearTimeout(t);
  }, []);

  // Cancel welcome bubble immediately if user opens chat early
  useEffect(() => {
    if (chatOpen && welcoming) {
      setWelcoming(false);
    }
  }, [chatOpen, welcoming]);

  // Responsive viewport tracking
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Natural periodic blinking in calm moods
  useEffect(() => {
    const effectiveMood = welcoming ? 'happy' : mood;
    if (effectiveMood === 'happy' || effectiveMood === 'cute' || effectiveMood === 'angry') {
      setIsBlinking(false);
      return undefined;
    }

    let timeoutId;
    const scheduleBlink = () => {
      const delay = 2800 + Math.random() * 2600;
      timeoutId = setTimeout(() => {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 140);
        scheduleBlink();
      }, delay);
    };

    scheduleBlink();
    return () => clearTimeout(timeoutId);
  }, [mood, welcoming]);

  // Smooth cursor-tracking pupils
  useEffect(() => {
    const onPointerMove = (e) => {
      if (isTyping || mood === 'thinking' || mood === 'side-eye') return;
      const el = mascotRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.36;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxShift = 2.6;
      const factor = Math.min(dist / 220, 1);
      setPupilOffset({
        x: (dx / dist) * maxShift * factor,
        y: (dy / dist) * maxShift * factor,
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [isTyping, mood]);

  // Roam toward a target section when guideTarget changes
  useEffect(() => {
    if (!guideTarget) {
      setRoamPos(null);
      return undefined;
    }

    const section = document.getElementById(guideTarget);
    if (!section) {
      onGuideComplete?.();
      return undefined;
    }

    section.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (window.innerWidth < 768) {
      const mobileTimer = setTimeout(() => onGuideComplete?.(), 2600);
      return () => clearTimeout(mobileTimer);
    }

    const arriveTimer = setTimeout(() => {
      const rect = section.getBoundingClientRect();
      const targetY = Math.max(96, Math.min(window.innerHeight - 180, rect.top + 88));
      const targetX = Math.max(28, Math.min(window.innerWidth - 400, Math.max(36, rect.left + 26)));
      setRoamPos({ x: targetX, y: targetY });
    }, 420);

    const returnTimer = setTimeout(() => {
      setRoamPos(null);
      onGuideComplete?.();
    }, 3900);

    return () => {
      clearTimeout(arriveTimer);
      clearTimeout(returnTimer);
    };
  }, [guideTarget, onGuideComplete]);

  const activeMood = welcoming ? 'happy' : mood;
  const isPointing = Boolean(roamPos);
  const isSleeping = !chatOpen && !welcoming && !isPointing;
  const isWaving = welcoming || (!isSleeping && (activeMood === 'happy' || activeMood === 'cute'));
  const isFlying = chatOpen || isPointing;

  // Compute pupil target offset
  let targetPupil = pupilOffset;
  if (activeMood === 'side-eye') {
    targetPupil = { x: 2.8, y: 0 };
  } else if (activeMood === 'thinking') {
    targetPupil = { x: -1, y: -2.4 };
  } else if (isTyping) {
    targetPupil = { x: -1.4, y: 2.4 };
  }

  // Size & positioning (sits right on top of the "Ask Yamada" pill when closed)
  const width = isMobile ? 64 : 82;
  const height = isMobile ? 76 : 96;

  const positionStyle = roamPos
    ? {
        left: roamPos.x,
        top: roamPos.y,
        right: 'auto',
        bottom: 'auto',
      }
    : chatOpen
    ? {
        right: isMobile ? 20 : 34,
        bottom: isMobile ? 'calc(96px + min(72vh,530px) - 24px)' : 604,
        left: 'auto',
        top: 'auto',
      }
    : {
        // Resting directly on top of the bottom-right Ask Yamada pill
        right: isMobile ? 10 : 54,
        bottom: isMobile ? 64 : 60,
        left: 'auto',
        top: 'auto',
      };

  // Whole-body animation
  // When sleeping: smoothly tips onto its side (~-84deg) lying horizontally along the button's top edge
  const bodyAnimate = isPointing
    ? { x: 0, y: [0, -7, 0], rotate: [0, 3, 0], scaleX: 1, scaleY: 1 }
    : welcoming
    ? { x: 0, y: [0, -10, 0, -5, 0], rotate: 0, scaleX: 1, scaleY: 1 }
    : isSleeping
    ? {
        x: 0,
        y: [18, 16.5, 18],
        rotate: -84,
        scaleX: [1, 1.028, 1],
        scaleY: [1, 0.985, 1],
      }
    : activeMood === 'angry'
    ? { x: [0, -3.5, 3.5, -2.5, 2.5, 0], y: 0, rotate: [0, -3, 3, -2, 2, 0], scaleX: 1, scaleY: 1 }
    : activeMood === 'happy' || activeMood === 'cute'
    ? { x: 0, y: [0, -8, 0], rotate: 0, scale: [1, 1.03, 1] }
    : activeMood === 'thinking'
    ? { x: 0, y: [0, -4, 0], rotate: [0, -2.5, 2.5, 0], scaleX: 1, scaleY: 1 }
    : isTyping
    ? { x: 0, y: [0, -2, 0], rotate: -6, scaleX: 1, scaleY: 1 }
    : isFlying
    ? { x: 0, y: [0, -6, 0], rotate: [0, -1.5, 1.5, 0], scaleX: 1, scaleY: 1 }
    : { x: 0, y: [0, -1.5, 0], rotate: 0, scaleY: [1, 1.018, 1] };

  const bodyTransition =
    activeMood === 'angry'
      ? { duration: 0.45, repeat: 2, ease: 'easeInOut' }
      : welcoming
      ? { duration: 1.4, repeat: 1, ease: 'easeInOut' }
      : isSleeping
      ? {
          rotate: { type: 'spring', stiffness: 120, damping: 16 },
          y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
          scaleX: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
          scaleY: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
        }
      : activeMood === 'happy' || activeMood === 'cute'
      ? { duration: 0.85, repeat: Infinity, ease: 'easeInOut' }
      : isTyping
      ? { duration: 0.4, ease: 'easeOut' }
      : isFlying
      ? {
          rotate: { type: 'spring', stiffness: 200, damping: 18 },
          y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
        }
      : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' };

  // Arm animations (kept calm and resting during idle/sleep!)
  const rightArmAnimate = isPointing
    ? { rotate: [-72, -88, -72] }
    : isWaving
    ? { rotate: [-110, -148, -104, -146, -110] }
    : isSleeping
    ? { rotate: 10 }
    : activeMood === 'thinking'
    ? { rotate: -55 }
    : activeMood === 'angry'
    ? { rotate: [-28, -42, -28] }
    : { rotate: 0 };

  const leftArmAnimate = isSleeping
    ? { rotate: -10 }
    : activeMood === 'side-eye'
    ? { rotate: 38 }
    : activeMood === 'angry'
    ? { rotate: [28, 42, 28] }
    : activeMood === 'cute'
    ? { rotate: [35, 50, 35] }
    : { rotate: 0 };

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[1550] pointer-events-none"
    >
      <motion.div
        ref={mascotRef}
        layout
        transition={{ type: 'spring', stiffness: 115, damping: 17, mass: 0.9 }}
        className="fixed flex items-end justify-center overflow-visible"
        style={{
          ...positionStyle,
          width,
          height,
          overflow: 'visible',
        }}
      >
        {/* Floating z / Z / zz (kept outside rotated body so letters always float straight UP!) */}
        <AnimatePresence>
          {isSleeping && (
            <div className="absolute top-2 -left-4 w-10 h-14 pointer-events-none z-20">
              {[
                { label: 'z', delay: 0, x: 0, size: 'text-[0.68rem]' },
                { label: 'Z', delay: 0.9, x: 8, size: 'text-[0.84rem]' },
                { label: 'zz', delay: 1.8, x: 15, size: 'text-[0.64rem]' },
              ].map((z) => (
                <motion.span
                  key={z.label}
                  initial={{ opacity: 0, y: 18, x: z.x, scale: 0.7 }}
                  animate={{ opacity: [0, 0.95, 0], y: -20, x: z.x + 6, scale: 1.08 }}
                  transition={{
                    duration: 2.6,
                    delay: z.delay,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                  className={`absolute bottom-0 left-0 font-mono-tech font-bold ${z.size} text-emerald-400 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]`}
                >
                  {z.label}
                </motion.span>
              ))}
            </div>
          )}
        </AnimatePresence>

        <motion.div
          animate={bodyAnimate}
          transition={bodyTransition}
          className="relative flex items-end justify-center overflow-visible"
          style={{ width, height, transformOrigin: '50% 62%', overflow: 'visible' }}
        >
          {/* One-time Welcome Speech Bubble */}
          <AnimatePresence>
            {welcoming && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.85 }}
                transition={{ duration: 0.25 }}
                className="absolute -top-8 right-1 whitespace-nowrap px-3 py-1 rounded-full text-[0.7rem] font-semibold border backdrop-blur-xl shadow-lg"
                style={{
                  background: 'var(--glass-bg-strong)',
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-primary)',
                }}
              >
                Hi! I&apos;m Yamada 👋
              </motion.div>
            )}
          </AnimatePresence>

          {/* Thinking floating dots */}
          <AnimatePresence>
            {activeMood === 'thinking' && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.8 }}
                className="absolute -top-5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-emerald-600/95 border border-emerald-200/50 flex items-center gap-1 shadow-md"
              >
                <span className="w-1 h-1 rounded-full bg-white animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1 h-1 rounded-full bg-white animate-bounce [animation-delay:-0.1s]" />
                <span className="w-1 h-1 rounded-full bg-white animate-bounce" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Angry pop mark */}
          <AnimatePresence>
            {activeMood === 'angry' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: [1, 1.2, 1] }}
                exit={{ opacity: 0, scale: 0.4 }}
                className="absolute -top-2 right-0 text-sm drop-shadow"
              >
                💢
              </motion.div>
            )}
          </AnimatePresence>

          {/* Roaming Guide Tag */}
          <AnimatePresence>
            {isPointing && guideTarget && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.9 }}
                className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full text-[0.66rem] font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-600 border border-white/25 shadow-lg"
              >
                Over here! →
              </motion.div>
            )}
          </AnimatePresence>

          {/* Full-Body Kawaii Panda SVG (expanded viewBox + overflow visible so waving arm is never clipped) */}
          <svg
            viewBox="-18 -10 136 132"
            className="w-full h-full drop-shadow-[0_8px_18px_rgba(15,23,42,0.32)] overflow-visible"
            style={{ overflow: 'visible' }}
            fill="none"
          >
            <defs>
              <linearGradient id="pandaShirtGrad" x1="25" y1="62" x2="75" y2="96" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="55%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
              <linearGradient id="pandaFurGrad" x1="20" y1="12" x2="80" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f1f5f9" />
              </linearGradient>
            </defs>

            {/* Feet / Legs (dangling slightly over the button when seated!) */}
            <g>
              <ellipse cx="38" cy="101" rx="10" ry="8.5" fill="#1f2937" />
              <ellipse cx="38" cy="102.5" rx="4.2" ry="3.2" fill="#fda4af" opacity="0.82" />
              <ellipse cx="62" cy="101" rx="10" ry="8.5" fill="#1f2937" />
              <ellipse cx="62" cy="102.5" rx="4.2" ry="3.2" fill="#fda4af" opacity="0.82" />
            </g>

            {/* Plump Panda Lower Belly */}
            <ellipse cx="50" cy="86" rx="22" ry="16" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />

            {/* Bright Green T-Shirt Torso */}
            <path
              d="M28 66 Q50 58 72 66 L75 90 Q50 96 25 90 Z"
              fill="url(#pandaShirtGrad)"
              stroke="#15803d"
              strokeWidth="1.2"
            />
            {/* Shirt neckline */}
            <path
              d="M39 63 Q50 70 61 63"
              stroke="#15803d"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Subtle cute shirt emblem */}
            <circle cx="50" cy="79" r="3.5" fill="rgba(255,255,255,0.45)" />

            {/* Panda Ears */}
            <circle cx="28" cy="24" r="11" fill="#1f2937" />
            <circle cx="28" cy="24" r="5.5" fill="#374151" />
            <circle cx="72" cy="24" r="11" fill="#1f2937" />
            <circle cx="72" cy="24" r="5.5" fill="#374151" />

            {/* Head */}
            <ellipse
              cx="50"
              cy="42"
              rx="30"
              ry="26"
              fill="url(#pandaFurGrad)"
              stroke="#cbd5e1"
              strokeWidth="1.2"
            />

            {/* Rosy Cheeks */}
            <ellipse
              cx="27"
              cy="49"
              rx="5.2"
              ry="3"
              fill="#fda4af"
              opacity={isSleeping || activeMood === 'happy' || activeMood === 'cute' ? 0.85 : 0.45}
            />
            <ellipse
              cx="73"
              cy="49"
              rx="5.2"
              ry="3"
              fill="#fda4af"
              opacity={isSleeping || activeMood === 'happy' || activeMood === 'cute' ? 0.85 : 0.45}
            />

            {/* Iconic Charcoal Eye Patches */}
            <ellipse cx="37" cy="41" rx="8.8" ry="10.2" transform="rotate(-12 37 41)" fill="#1f2937" />
            <ellipse cx="63" cy="41" rx="8.8" ry="10.2" transform="rotate(12 63 41)" fill="#1f2937" />

            {/* Eyes */}
            {isSleeping ? (
              <>
                <path d="M32.5 39.5 Q37 45.5 41.5 39.5" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M58.5 39.5 Q63 45.5 67.5 39.5" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
              </>
            ) : activeMood === 'happy' ? (
              <>
                <path d="M33 41 Q37 35 41 41" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M59 41 Q63 35 67 41" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
              </>
            ) : isBlinking ? (
              <>
                <line x1="33" y1="41" x2="41" y2="41" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
                <line x1="59" y1="41" x2="67" y2="41" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
              </>
            ) : (
              <>
                <g transform={`translate(${targetPupil.x}, ${targetPupil.y})`}>
                  <circle cx="37.5" cy="40.5" r={activeMood === 'cute' ? 4.3 : 3.5} fill="#ffffff" />
                  <circle cx="38.2" cy="40.5" r={activeMood === 'cute' ? 2.1 : 1.7} fill="#0f172a" />
                  <circle cx="36.6" cy="39" r={activeMood === 'cute' ? 1.4 : 1} fill="#ffffff" />
                </g>
                <g transform={`translate(${targetPupil.x}, ${targetPupil.y})`}>
                  <circle cx="62.5" cy="40.5" r={activeMood === 'cute' ? 4.3 : 3.5} fill="#ffffff" />
                  <circle cx="61.8" cy="40.5" r={activeMood === 'cute' ? 2.1 : 1.7} fill="#0f172a" />
                  <circle cx="61.1" cy="39" r={activeMood === 'cute' ? 1.4 : 1} fill="#ffffff" />
                </g>
              </>
            )}

            {/* Angry furrowed brows */}
            {!isSleeping && activeMood === 'angry' && (
              <>
                <line x1="30" y1="30" x2="42" y2="34.5" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="70" y1="30" x2="58" y2="34.5" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
              </>
            )}

            {/* Side-eye flat brows */}
            {!isSleeping && activeMood === 'side-eye' && (
              <>
                <line x1="31" y1="32" x2="42" y2="32" stroke="#94a3b8" strokeWidth="2.3" strokeLinecap="round" />
                <line x1="58" y1="32" x2="69" y2="32" stroke="#94a3b8" strokeWidth="2.3" strokeLinecap="round" />
              </>
            )}

            {/* Tiny cute nose */}
            <ellipse cx="50" cy="49" rx="3.4" ry="2.3" fill="#1f2937" />

            {/* Mouth based on mood */}
            {isSleeping ? (
              <ellipse cx="50" cy="54" rx="2.4" ry="1.8" fill="#fda4af" stroke="#1f2937" strokeWidth="1.2" />
            ) : activeMood === 'happy' || activeMood === 'cute' ? (
              <path
                d="M44 52.5 Q50 58 56 52.5"
                stroke="#1f2937"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            ) : activeMood === 'angry' ? (
              <path
                d="M44.5 55 Q50 51.5 55.5 55"
                stroke="#1f2937"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            ) : activeMood === 'side-eye' ? (
              <line x1="46" y1="54" x2="54" y2="54" stroke="#1f2937" strokeWidth="2.2" strokeLinecap="round" />
            ) : activeMood === 'thinking' ? (
              <circle cx="50" cy="54.2" r="2" fill="#1f2937" />
            ) : (
              <path
                d="M46 52.8 Q48 55 50 52.8 Q52 55 54 52.8"
                stroke="#1f2937"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            )}

            {/* Left Arm (rendered ABOVE torso & head so gestures are always crisp & visible!) */}
            <motion.g
              style={{ transformOrigin: '28px 69px' }}
              animate={leftArmAnimate}
              transition={
                activeMood === 'angry' || activeMood === 'cute'
                  ? { duration: 0.7, repeat: Infinity, ease: 'easeInOut' }
                  : { type: 'spring', stiffness: 260, damping: 18 }
              }
            >
              <path d="M29 66 L19 72 L24 80 L34 74 Z" fill="#16a34a" />
              <ellipse cx="18" cy="80" rx="7.5" ry="11.5" transform="rotate(24 18 80)" fill="#1f2937" />
              <circle cx="15" cy="87" r="3" fill="#fda4af" opacity="0.85" />
            </motion.g>

            {/* Right Arm (waves / points ABOVE torso & head so never hidden or clipped!) */}
            <motion.g
              style={{ transformOrigin: '72px 69px' }}
              animate={rightArmAnimate}
              transition={
                isWaving || isPointing || activeMood === 'angry'
                  ? { duration: 0.72, repeat: Infinity, ease: 'easeInOut' }
                  : { type: 'spring', stiffness: 260, damping: 18 }
              }
            >
              <path d="M71 66 L81 72 L76 80 L66 74 Z" fill="#22c55e" />
              <ellipse cx="82" cy="80" rx="7.5" ry="11.5" transform="rotate(-24 82 80)" fill="#1f2937" />
              <circle cx="85" cy="87" r="3" fill="#fda4af" opacity="0.85" />
            </motion.g>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
