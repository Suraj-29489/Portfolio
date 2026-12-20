import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  User,
  Zap,
  Monitor,
  Mail,
  HelpCircle,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

const ICONS = {
  home: Home,
  user: User,
  zap: Zap,
  monitor: Monitor,
  mail: Mail,
  help: HelpCircle,
};

export default function Navbar({ theme, onToggleTheme }) {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 140;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveId(item.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-3.5 left-1/2 -translate-x-1/2 z-[1000] w-[min(calc(100%-24px),880px)]">
      <div
        className={`apple-glass-pill flex items-center justify-between h-[60px] px-3.5 sm:px-4 rounded-full transition-all duration-300 ${
          scrolled ? 'shadow-2xl' : ''
        }`}
      >
        {/* Desktop nav pills */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.icon];
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[0.87rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{
                      background: 'linear-gradient(95deg, var(--accent-primary), var(--accent-pink))',
                      boxShadow:
                        '0 4px 20px rgba(168, 85, 247, 0.38), 0 0 12px rgba(56, 189, 248, 0.18)',
                    }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Mobile brand label */}
        <a
          href="#hero"
          className="md:hidden font-display font-bold text-sm tracking-tight gradient-text-vivid px-2"
        >
          SK // DEV
        </a>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark/light mode"
            title="Toggle Theme"
            className="w-9 h-9 rounded-full flex items-center justify-center border border-purple-300/20 hover:border-sky-400/50 text-[var(--text-primary)] bg-white/5 hover:bg-purple-500/15 transition-all cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center border border-purple-300/20 text-[var(--text-primary)] bg-white/5 cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 p-2.5 rounded-2xl border border-purple-300/20 backdrop-blur-2xl shadow-2xl flex flex-col gap-1"
            style={{ background: 'var(--glass-bg-strong)' }}
          >
            {NAV_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]'
                  }`}
                  style={
                    isActive
                      ? {
                          background:
                            'linear-gradient(95deg, var(--accent-primary), var(--accent-pink))',
                        }
                      : undefined
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
