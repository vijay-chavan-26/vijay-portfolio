import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Section } from '../ui';

const testimonials = [
  {
    text: "Vijay delivered a pixel-perfect, blazing-fast frontend for our e-commerce platform. His attention to detail and performance optimisation were outstanding — Lighthouse scores went from 60 to 97.",
    name: "Rahul Mehta",
    role: "Founder, Quality Bullion LLP",
    avatar: "RM",
    color: "#E0A800",
  },
  {
    text: "The RBAC and notification system Vijay built for our enterprise portal eliminated weeks of manual IT work. He owned the architecture end-to-end and delivered ahead of schedule.",
    name: "Priya Sharma",
    role: "Engineering Manager, Honeybee Tech",
    avatar: "PS",
    color: "#00A8C7",
  },
  {
    text: "Exceptional full-stack skills. Vijay rebuilt our entire agri-tech marketplace with clean architecture, proper state management and solid authentication — the codebase is a joy to maintain.",
    name: "Ankit Desai",
    role: "CTO, Shetkari Mitra",
    avatar: "AD",
    color: "#00B377",
  },
  {
    text: "From system design to deployment, Vijay handles the entire stack with confidence. The dispatch management system he built handles thousands of QR scans daily with zero downtime.",
    name: "Neha Kulkarni",
    role: "Product Lead, Flash Dispatch",
    avatar: "NK",
    color: "#7C3AED",
  },
];

const Testimonials: React.FC = () => {
  const { isDark } = useTheme();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);

    // Determine which card is most visible to keep dot pagination in sync
    const cards = el.querySelectorAll<HTMLElement>('[data-card]');
    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - el.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    setActiveIdx(closestIdx);
  };

  useEffect(() => {
    checkScrollEdges();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScrollEdges, { passive: true });
    window.addEventListener('resize', checkScrollEdges);
    return () => {
      el.removeEventListener('scroll', checkScrollEdges);
      window.removeEventListener('resize', checkScrollEdges);
    };
  }, []);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-card]');
    const cardWidth = card ? card.offsetWidth + 20 : 360;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  const scrollToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelectorAll<HTMLElement>('[data-card]')[idx];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 4, behavior: 'smooth' });
      setActiveIdx(idx);
    }
  };

  return (
    <Section id="testimonials">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-10" />

        <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-label">What Clients Say</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-fg leading-tight">
              Trusted by Teams &amp; Founders
            </h2>
          </motion.div>

          {/* Nav arrows — desktop only, since touch devices swipe natively */}
          <div className="hidden md:flex items-center gap-2 pb-1">
            <button
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200
                ${canScrollLeft
                  ? isDark
                    ? 'border-fg/15 text-fg/60 hover:border-primary/40 hover:text-primary hover:bg-primary/5'
                    : 'border-black/12 text-gray-600 hover:border-primary/40 hover:text-primary hover:bg-primary/5'
                  : 'border-fg/5 text-fg/15 cursor-not-allowed'
                }`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200
                ${canScrollRight
                  ? isDark
                    ? 'border-fg/15 text-fg/60 hover:border-primary/40 hover:text-primary hover:bg-primary/5'
                    : 'border-black/12 text-gray-600 hover:border-primary/40 hover:text-primary hover:bg-primary/5'
                  : 'border-fg/5 text-fg/15 cursor-not-allowed'
                }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal snap-scroll track */}
        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          {/* Edge fade masks signal "more content this way" */}
          <div className="absolute left-0 top-0 bottom-4 w-8 sm:w-16 z-10 pointer-events-none bg-gradient-to-r from-dark-950 to-transparent transition-opacity duration-300"
            style={{ opacity: canScrollLeft ? 1 : 0 }}
          />
          <div className="absolute right-0 top-0 bottom-4 w-8 sm:w-16 z-10 pointer-events-none bg-gradient-to-l from-dark-950 to-transparent transition-opacity duration-300"
            style={{ opacity: canScrollRight ? 1 : 0 }}
          />

          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto pb-4 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth scrollbar-hide"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                data-card
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card glow-border p-7 group hover:border-primary/25 transition-all duration-300 relative overflow-hidden
                           flex-shrink-0 w-[88%] sm:w-[420px] snap-start"
              >
                <div
                  className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ background: `radial-gradient(circle, ${t.color}, transparent)` }}
                />

                <Quote size={26} className="mb-4 opacity-40" style={{ color: t.color }} />

                <p className="text-fg/65 text-sm leading-relaxed font-body mb-6 relative z-10 min-h-[110px]">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-display border flex-shrink-0"
                    style={{ background: `${t.color}18`, borderColor: `${t.color}40`, color: t.color }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-fg font-semibold text-sm font-body">{t.name}</div>
                    <div className="text-fg/40 text-xs font-mono">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dot pagination — tap to jump, mirrors actual scroll position */}
        <div className="flex items-center justify-center gap-2 mt-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIdx ? 'w-6 bg-primary' : `w-1.5 ${isDark ? 'bg-fg/15' : 'bg-black/12'}`
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
