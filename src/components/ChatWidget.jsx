import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Send } from 'lucide-react';
import { CHATBOT_SUGGESTIONS } from '../data/portfolioData';
import YamadaMascot from './YamadaMascot';

const WELCOME_MSG = {
  id: 'welcome',
  sender: 'bot',
  text: "Hey! 👋 I'm Yamada, Suraj's AI assistant. Ask me anything about his projects (TradeSync, Candlebook, ToolsFourge), skills, or hiring him — just don't ask me to hack NASA.",
};

function renderBoldText(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function detectSection(text) {
  const q = text.toLowerCase();
  if (/\b(show|go to|where|find|scroll|see|open|check out|point)\b/.test(q) || /\b(projects?|skills?|about|contact|faq|home|hero)\b/.test(q)) {
    if (/\b(projects?|tradesync|candlebook|toolsfourge|portfolio|built|work)\b/.test(q)) return 'projects';
    if (/\b(skills?|stack|tech|toolkit|tools|languages)\b/.test(q)) return 'skills';
    if (/\b(about|bio|background|who is suraj|bca)\b/.test(q)) return 'about';
    if (/\b(contact|email|hire|reach|touch)\b/.test(q)) return 'contact';
    if (/\b(faq|questions?)\b/.test(q)) return 'faq';
    if (/\b(home|top|hero)\b/.test(q)) return 'hero';
  }
  return null;
}

function detectMood(replyText) {
  const r = replyText.toLowerCase();
  if (/\b(hack|fbi|nasa|hoodie|ex's|illegal|jail|arrest|nope|scold|seriously|dream on|bad idea|knocking on)\b/.test(r)) {
    return 'angry';
  }
  if (/\b(nice try|really\?|right in front|scroll up|already on|obvious|lazy|breakfast|alien|robot|sus|bro|chill|blinked|tripped)\b|🙄|😒|🤨|😏/.test(r)) {
    return 'side-eye';
  }
  if (/✨|🎉|🚀|💜|❤️|🥰|\b(love|awesome|amazing|excited|woohoo|check it out)\b/.test(r)) {
    return 'cute';
  }
  return 'happy';
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mood, setMood] = useState('idle');
  const [guideTarget, setGuideTarget] = useState(null);
  const [leftToast, setLeftToast] = useState(false);
  const endRef = useRef(null);
  const moodTimerRef = useRef(null);
  const rageTimerRef = useRef(null);
  const leftToastTimerRef = useRef(null);

  const flashMood = useCallback((nextMood, duration = 5000) => {
    setMood(nextMood);
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    if (nextMood !== 'idle' && nextMood !== 'thinking') {
      moodTimerRef.current = setTimeout(() => setMood('idle'), duration);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (rageTimerRef.current) clearTimeout(rageTimerRef.current);
      if (leftToastTimerRef.current) clearTimeout(leftToastTimerRef.current);
    };
  }, []);

  const handleGuideComplete = useCallback(() => {
    setGuideTarget(null);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, open]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    const nextHistory = [...messages, userMsg];

    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);
    setMood('thinking');

    const section = detectSection(trimmed);
    if (section) {
      setGuideTarget(section);
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== 'welcome')
            .map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach Yamada right now.');
      }

      const shouldClose = /\[\[CLOSE_CHAT\]\]/i.test(data.reply);
      const cleanReply = data.reply.replace(/\[\[CLOSE_CHAT\]\]/gi, '').trim();

      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, sender: 'bot', text: cleanReply },
      ]);

      if (shouldClose) {
        flashMood('angry', 2400);
        if (rageTimerRef.current) clearTimeout(rageTimerRef.current);
        rageTimerRef.current = setTimeout(() => {
          setOpen(false);
          setMood('idle');
          setLeftToast(true);
          if (leftToastTimerRef.current) clearTimeout(leftToastTimerRef.current);
          leftToastTimerRef.current = setTimeout(() => setLeftToast(false), 2600);
        }, 2300);
      } else {
        flashMood(detectMood(cleanReply));
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          sender: 'bot',
          isError: true,
          text:
            err?.message && !err.message.includes('GEMINI_API_KEY')
              ? `Oops — ${err.message} Try again in a moment!`
              : 'Oops, I tripped over a cable and couldn’t reach Gemini right now. Try again in a sec!',
        },
      ]);
      flashMood('side-eye');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MSG]);
    setInput('');
    setIsLoading(false);
    setGuideTarget(null);
    flashMood('happy', 2200);
  };

  return (
    <>
      {/* Animated Floating Yamada Mascot Companion */}
      <YamadaMascot
        mood={mood}
        chatOpen={open}
        isTyping={open && input.trim().length > 0 && !isLoading}
        guideTarget={guideTarget}
        onGuideComplete={handleGuideComplete}
      />

      {/* Playful Rage-Quit Pill Toast */}
      <AnimatePresence>
        {leftToast && !open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[150px] right-5 sm:right-6 z-[1560] pointer-events-none px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-purple-600 border border-white/25 shadow-lg whitespace-nowrap"
          >
            Yamada left the chat 😤
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pixel-Alien Chat Pill Button */}
      <motion.button
        type="button"
        onClick={() => {
          if (rageTimerRef.current) clearTimeout(rageTimerRef.current);
          setLeftToast(false);
          setOpen((o) => {
            const next = !o;
            flashMood(next ? 'happy' : 'idle', 2400);
            return next;
          });
        }}
        aria-label="Ask Yamada AI Assistant"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="apple-glass-pill fixed bottom-6 right-5 sm:right-6 z-[1500] h-12 sm:h-11 px-3.5 sm:px-4 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer overflow-visible"
        style={{
          background: 'var(--chat-trigger-bg)',
          borderColor: 'var(--chat-trigger-border)',
          color: 'var(--chat-trigger-text)',
          boxShadow: 'var(--chat-trigger-shadow)',
        }}
      >
        {open ? (
          <X className="w-4 h-4" />
        ) : (
          <span className="text-base leading-none select-none" aria-hidden="true">
            👾
          </span>
        )}
        <span className="hidden sm:inline font-display text-[0.84rem] font-semibold tracking-tight whitespace-nowrap">
          {open ? 'Close Chat' : 'Ask Yamada'}
        </span>
        {!open && (
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 sm:right-6 z-[1500] w-[min(calc(100vw-32px),385px)] h-[min(72vh,530px)] rounded-2xl border backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden"
            style={{
              background: 'var(--chat-panel-bg)',
              borderColor: 'var(--chat-panel-border)',
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3.5 flex items-center justify-between border-b"
              style={{
                background: 'var(--chat-chrome-bg)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-emerald-400/40 shadow-sm overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  }}
                >
                  <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
                    {/* Ears */}
                    <circle cx="11" cy="12" r="5.5" fill="#1f2937" />
                    <circle cx="29" cy="12" r="5.5" fill="#1f2937" />
                    {/* Head */}
                    <ellipse cx="20" cy="22" rx="13.5" ry="11.5" fill="#ffffff" />
                    {/* Cheeks */}
                    <ellipse cx="10.5" cy="25.5" rx="2.4" ry="1.4" fill="#fda4af" opacity="0.7" />
                    <ellipse cx="29.5" cy="25.5" rx="2.4" ry="1.4" fill="#fda4af" opacity="0.7" />
                    {/* Eye patches */}
                    <ellipse cx="14.5" cy="21" rx="4" ry="4.6" transform="rotate(-12 14.5 21)" fill="#1f2937" />
                    <ellipse cx="25.5" cy="21" rx="4" ry="4.6" transform="rotate(12 25.5 21)" fill="#1f2937" />
                    {/* Eyes */}
                    <circle cx="14.8" cy="20.6" r="1.6" fill="#ffffff" />
                    <circle cx="15.1" cy="20.6" r="0.8" fill="#0f172a" />
                    <circle cx="25.2" cy="20.6" r="1.6" fill="#ffffff" />
                    <circle cx="24.9" cy="20.6" r="0.8" fill="#0f172a" />
                    {/* Nose & smile */}
                    <ellipse cx="20" cy="25.2" rx="1.7" ry="1.1" fill="#1f2937" />
                    <path d="M17.4 27.2 Q20 29.5 22.6 27.2" stroke="#1f2937" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-[var(--text-primary)] leading-tight">
                    Yamada AI
                  </div>
                  <div className="font-mono-tech text-[0.68rem] text-emerald-500">
                    ● Online
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[0.84rem] leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'text-white rounded-br-sm'
                        : msg.isError
                        ? 'border rounded-bl-sm text-rose-500 border-rose-400/40 bg-rose-500/10'
                        : 'text-[var(--text-primary)] border rounded-bl-sm'
                    }`}
                    style={
                      msg.sender === 'user'
                        ? {
                            background: 'linear-gradient(110deg, #a855f7 0%, #ec4899 100%)',
                          }
                        : msg.isError
                        ? undefined
                        : {
                            background: 'var(--chat-bot-bg)',
                            borderColor: 'var(--glass-border)',
                          }
                    }
                  >
                    {msg.sender === 'bot' ? renderBoldText(msg.text) : msg.text}
                  </div>
                </div>
              ))}

              {/* Typing / Loading indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div
                    className="rounded-2xl rounded-bl-sm px-4 py-3 border flex items-center gap-1.5"
                    style={{
                      background: 'var(--chat-bot-bg)',
                      borderColor: 'var(--glass-border)',
                    }}
                    aria-label="Yamada is thinking"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" />
                  </div>
                </div>
              )}

              {/* Starter suggestions when chat is fresh */}
              {messages.length <= 1 && !isLoading && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {CHATBOT_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => sendMessage(s)}
                      className="text-left text-[0.74rem] px-3 py-1.5 rounded-full border text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-purple-400/70 transition-colors cursor-pointer"
                      style={{
                        background: 'var(--btn-ghost-bg)',
                        borderColor: 'var(--pill-border)',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t flex items-center gap-2"
              style={{
                background: 'var(--chat-chrome-bg)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder={isLoading ? 'Yamada is typing...' : 'Ask Yamada anything...'}
                className="flex-1 px-3.5 py-2 rounded-full text-sm border text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-purple-500 disabled:opacity-60"
                style={{
                  background: 'var(--chat-input-bg)',
                  borderColor: 'var(--chat-panel-border)',
                }}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 cursor-pointer transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #ec4899)',
                }}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
