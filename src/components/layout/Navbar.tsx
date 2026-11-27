import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { siteConfig } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import ThemeToggle from './ThemeToggle';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Course', to: '/course' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const direction = useScrollDirection();
  const reduced = useReducedMotion();

  // Track scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const hideNav = direction === 'down' && scrolled && !menuOpen;

  return (
    <>
      {/* Nav */}
      <motion.header
        className={cn(
          'fixed left-1/2 z-40 top-4 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2',
        )}
        animate={{ y: hideNav ? -120 : 0 }}
        transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav
          className={cn(
            'flex items-center justify-between px-4 md:px-6 py-3 rounded-2xl',
            'backdrop-blur-md bg-[var(--color-surface)]/85 border border-[var(--color-border)]',
            'shadow-lg shadow-black/5',
          )}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" aria-label="Staple Trading Academy – home">
            <img src="/bull-logo.jpg" alt="" className="h-8 w-8 rounded-lg object-cover" />
            <span className="flex items-center gap-1 font-serif font-bold text-base sm:text-lg md:text-xl leading-none tracking-[0.04em] whitespace-nowrap text-[var(--color-text)]">
              <span>Staple</span>
              <span className="text-[var(--color-brand)]">Trading</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-[var(--color-brand)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
                  )
                }
                role="listitem"
              >
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-[var(--color-brand)]/10 rounded-lg"
                        style={{ zIndex: -1 }}
                        transition={{ type: 'spring', duration: 0.4 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--color-brand)] text-white text-sm font-semibold hover:opacity-90 transition-opacity duration-200"
              onClick={() => trackEvent('click_cta_navbar')}
            >
              Reserve a seat
            </Link>
            <button
              className="md:hidden p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-alt)] transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-[var(--color-bg)] flex flex-col overflow-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onKeyDown={(e) => { if (e.key === 'Escape') setMenuOpen(false); }}
          >
            <div className="flex items-center justify-between p-6 border-b border-[var(--color-border)]">
              <Link to="/" onClick={() => setMenuOpen(false)} className="inline-flex items-center gap-3 font-serif text-xl text-[var(--color-text)]">
                <img src="/bull-logo.jpg" alt="" className="h-10 w-10 rounded-lg object-cover" />
                Staple <span className="text-[var(--color-brand)]">Trading</span>
              </Link>
              <button onClick={() => setMenuOpen(false)} className="p-2 rounded-lg hover:bg-[var(--color-surface-alt)] transition-colors" aria-label="Close menu">
                <X size={24} />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
              {NAV_LINKS.map(({ label, to }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduced ? 0 : i * 0.08, duration: 0.3 }}
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block py-3 text-4xl font-serif border-b border-[var(--color-border)] transition-colors',
                        isActive ? 'text-[var(--color-brand)]' : 'text-[var(--color-text)]',
                      )
                    }
                  >
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="p-6 flex flex-col gap-3 border-t border-[var(--color-border)]">
              <a href={siteConfig.phone.primaryTel} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-surface-alt)] font-semibold" onClick={() => { trackEvent('click_call_menu'); setMenuOpen(false); }}>
                <Phone size={18} className="text-[var(--color-brand)]" />
                {siteConfig.phone.primaryDisplay}
              </a>
              <a href={siteConfig.whatsapp.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/10 text-[#25D366] font-semibold" onClick={() => { trackEvent('click_whatsapp_menu'); setMenuOpen(false); }}>
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <Link to="/contact" className="text-center p-3 rounded-xl bg-[var(--color-brand)] text-white font-semibold" onClick={() => { trackEvent('click_cta_menu'); setMenuOpen(false); }}>
                Reserve a seat
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky bottom bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md px-[max(1rem,env(safe-area-inset-left))] py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex gap-2">
        <a href={siteConfig.phone.primaryTel} className="min-w-0 min-h-12 flex-1 flex flex-col items-center justify-center gap-1 px-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-brand)] transition-colors" onClick={() => trackEvent('click_call_bottom_bar')}>
          <Phone size={18} />
          Call
        </a>
        <a href={siteConfig.whatsapp.link} target="_blank" rel="noopener noreferrer" className="min-w-0 min-h-12 flex-1 flex flex-col items-center justify-center gap-1 px-1 text-xs text-[var(--color-text-muted)] hover:text-[#25D366] transition-colors" onClick={() => trackEvent('click_whatsapp_bottom_bar')}>
          <MessageCircle size={18} />
          WhatsApp
        </a>
        <Link to="/contact" className="min-w-0 min-h-12 flex-1 flex items-center justify-center px-2 text-xs font-semibold text-white bg-[var(--color-brand)] rounded-xl" onClick={() => trackEvent('click_cta_bottom_bar')}>
          Enrol
        </Link>
      </div>
    </>
  );
}
