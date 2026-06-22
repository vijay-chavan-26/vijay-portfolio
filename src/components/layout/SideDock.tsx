import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, Code2, FolderOpen, Wrench, MessageCircle } from 'lucide-react';

const sections = [
  { id: 'about',      label: 'About',      icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills',     label: 'Skills',     icon: Code2 },
  { id: 'projects',   label: 'Projects',   icon: FolderOpen },
  { id: 'services',   label: 'Services',   icon: Wrench },
  { id: 'contact',    label: 'Contact',    icon: MessageCircle },
];

const SideDock: React.FC = () => {
  const [active, setActive]   = useState('');
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2"
        >
          {sections.map(({ id, label, icon: Icon }) => {
            const isActive  = active === id;
            const isHovered = hovered === id;

            return (
              <div
                key={id}
                className="relative flex items-center justify-end"
                onMouseEnter={() => setHovered(id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Tooltip label */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-12 px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap
                                 bg-dark-800 border border-primary/20 text-primary/80 pointer-events-none"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Dot button */}
                <motion.button
                  onClick={() => scrollTo(id)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`relative w-8 h-8 rounded-full flex items-center justify-center
                              border transition-all duration-200
                              ${isActive
                                ? 'bg-primary/15 border-primary/60 shadow-glow/40'
                                : 'bg-dark-800/60 border-fg/10 hover:border-primary/30 hover:bg-primary/8'
                              }`}
                  title={label}
                >
                  <Icon
                    size={13}
                    className={`transition-colors duration-200 ${isActive ? 'text-primary' : 'text-fg/30'}`}
                  />
                  {isActive && (
                    <motion.span
                      layoutId="dockActive"
                      className="absolute inset-0 rounded-full border border-primary/40"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.button>
              </div>
            );
          })}

          {/* Connecting line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent -z-10" />
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

export default SideDock;
