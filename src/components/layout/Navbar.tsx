import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/portfolio';
import { Sun, Moon, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#about',      label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills',     label: 'Skills' },
  { href: '#projects',   label: 'Projects' },
  { href: '#services',   label: 'Services' },
  { href: '#contact',    label: 'Contact' },
];

const Navbar: React.FC = () => {
  const { toggleTheme, isDark } = useTheme();
  const [scrolled, setScrolled]         = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen]           = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(`#${e.target.id}`); });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navBg = scrolled
    ? isDark
      ? 'bg-dark-950/85 backdrop-blur-xl border-b border-fg/5'
      : 'bg-white/90 backdrop-blur-xl border-b border-black/8 shadow-sm'
    : 'bg-transparent';

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 py-4 ${navBg}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <motion.a href="#" className="flex items-center gap-3 group" whileHover={{ scale: 1.02 }}>
            <div className={`relative w-9 h-9 flex items-center justify-center rounded-lg border transition-all duration-300
              ${isDark
                ? 'bg-primary/10 border-primary/30 group-hover:border-primary/60'
                : 'bg-primary/15 border-primary/40 group-hover:border-primary/70'
              }`}
            >
              <span className="font-display font-bold text-primary text-sm">VC</span>
            </div>
            <div>
              <div className={`font-display font-bold text-sm leading-tight ${isDark ? 'text-fg' : 'text-gray-900'}`}>
                {personalInfo.name}
              </div>
              <div className="font-mono text-xs text-primary/60 leading-tight">{personalInfo.title}</div>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-4 py-2 text-sm font-body rounded-lg transition-all duration-200
                  ${activeSection === link.href
                    ? 'text-primary'
                    : isDark ? 'text-fg/50 hover:text-fg/80' : 'text-gray-500 hover:text-gray-900'
                  }`}
              >
                {link.label}
                {activeSection === link.href && (
                  <motion.div
                    layoutId="navActive"
                    className="absolute inset-0 rounded-lg bg-primary/8 border border-primary/20"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* ── Theme Toggle ── */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative flex items-center justify-center w-9 h-9 rounded-xl border transition-all duration-300
                ${isDark
                  ? 'bg-fg/5 border-fg/10 text-fg/60 hover:text-primary hover:border-primary/30'
                  : 'bg-gray-100 border-gray-200 text-gray-600 hover:text-primary hover:border-primary/40'
                }`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={15} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Hire me */}
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-ink text-sm font-semibold font-body"
              whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0,217,255,0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute h-full w-full rounded-full bg-ink opacity-75" />
                <span className="relative rounded-full h-1.5 w-1.5 bg-ink" />
              </span>
              Hire Me
            </motion.a>

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${isDark ? 'text-fg/60 hover:text-fg' : 'text-gray-600 hover:text-gray-900'}`}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className={`fixed top-16 inset-x-0 z-40 mx-4 rounded-2xl border overflow-hidden
              ${isDark
                ? 'bg-dark-800/95 backdrop-blur-xl border-fg/10'
                : 'bg-white/95 backdrop-blur-xl border-gray-200 shadow-xl'
              }`}
          >
            <div className="p-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-body transition-all
                    ${activeSection === link.href
                      ? 'text-primary bg-primary/8 border border-primary/20'
                      : isDark
                        ? 'text-fg/60 hover:text-fg hover:bg-fg/5'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="pt-2 mt-2 border-t border-fg/5">
                <a
                  href="#contact"
                  onClick={() => handleNavClick('#contact')}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-primary text-ink font-semibold text-sm"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
