import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import StarfieldBackground from './components/StarfieldBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import ChatWidget from './components/ChatWidget';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  return (
    <div className="relative min-h-screen">
      {/* Minecraft End Credits Parallax Starfield Canvas */}
      <StarfieldBackground />

      {/* Floating Pill Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact onNotify={showToast} />
        <FAQ />
      </main>

      {/* Footer */}
      <footer
        className="relative z-10 mt-10 py-7 px-4 text-center border-t backdrop-blur-xl"
        style={{
          background: 'var(--footer-bg)',
          borderColor: 'var(--glass-border)',
        }}
      >
        <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
          &copy; {new Date().getFullYear()} {PROFILE.name} | {PROFILE.role}
        </p>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="apple-glass-pill fixed bottom-6 left-6 z-[1400] w-11 h-11 rounded-full flex items-center justify-center text-[var(--text-primary)] hover:border-purple-400/70 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[2000] px-5 py-2.5 rounded-full text-sm font-medium text-[var(--text-primary)] border border-purple-300/30 backdrop-blur-2xl shadow-2xl"
            style={{ background: 'var(--glass-bg-strong)' }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Yamada AI Chat Widget */}
      <ChatWidget />
    </div>
  );
}
