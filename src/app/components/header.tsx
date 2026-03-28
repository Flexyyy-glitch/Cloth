import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Sun, Moon, Menu, X, ChevronRight } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  isDark,
  onToggleTheme,
  onOpenCart,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  // Auto-hide on scroll down, reveal on scroll up — all devices
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 10);

      if (currentY > lastScrollY.current && currentY > 100) {
        setIsHidden(true);
        setIsMobileMenuOpen(false);
      } else if (currentY < lastScrollY.current) {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      animate={{ y: isHidden ? '-100%' : 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="sticky top-0 z-40 backdrop-blur-lg"
      style={{
        backgroundColor: isDark
          ? `rgba(26, 26, 46, ${isScrolled ? 0.96 : 0.88})`
          : `rgba(245, 240, 232, ${isScrolled ? 0.96 : 0.88})`,
        borderBottom: `1px solid var(--border-subtle)`,
        boxShadow: isScrolled ? '0 1px 12px rgba(0,0,0,0.05)' : 'none',
        transition: 'background-color 0.3s, box-shadow 0.3s',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Left: Hamburger (mobile) + Logo */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 -ml-2 rounded-lg transition-colors"
              style={{ color: 'var(--text-primary)' }}
              aria-label="Menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="m" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <a
              href="#"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '20px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                letterSpacing: '-0.02em',
              }}
            >
              Fabric Studio
            </a>
          </div>

          {/* Center: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Collections', 'New Arrivals', 'Sale'].map((item) => (
              <a
                key={item}
                href="#"
                className="relative group py-1"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '14px',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {item}
                <span
                  className="absolute bottom-0 left-0 w-0 h-0.5 rounded-full group-hover:w-full transition-all duration-300"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </a>
            ))}
          </nav>

          {/* Right: Theme + Cart */}
          <div className="flex items-center gap-1">
            <button
              onClick={onToggleTheme}
              className="p-2 md:p-2.5 rounded-full transition-all duration-200"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              title={isDark ? 'Light mode' : 'Dark mode'}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Sun className="w-[18px] h-[18px] md:w-5 md:h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Moon className="w-[18px] h-[18px] md:w-5 md:h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={onOpenCart}
              className="relative p-2 md:p-2.5 rounded-full transition-all duration-200"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.04)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              title="Cart"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-[18px] h-[18px] md:w-5 md:h-5" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[17px] min-h-[17px] rounded-full text-white text-[9px] font-bold"
                  style={{ backgroundColor: '#d4183d' }}
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden"
          >
            <div
              className="px-4 py-3 border-t flex flex-col"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {['Collections', 'New Arrivals', 'Sale'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex items-center justify-between py-3.5 rounded-lg"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '16px',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                  }}
                >
                  {item}
                  <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
                </a>
              ))}

              <div
                className="flex items-center justify-between py-3.5 mt-1 border-t"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                  }}
                >
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </span>
                <button
                  onClick={onToggleTheme}
                  className="relative w-11 h-6 rounded-full transition-colors duration-200"
                  style={{ backgroundColor: isDark ? 'var(--accent)' : 'rgba(0,0,0,0.15)' }}
                  aria-label="Toggle theme"
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm"
                    animate={{ left: isDark ? '22px' : '2px' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
