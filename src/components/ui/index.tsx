import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

// Animated section wrapper
export const Section: React.FC<{
  children: React.ReactNode;
  id?: string;
  className?: string;
}> = ({ children, id, className = '' }) => (
  <section
    id={id}
    className={`relative py-10 md:py-16 px-4 sm:px-6 lg:px-8 ${className}`}
  >
    {children}
  </section>
);

// Section header
export const SectionHeader: React.FC<{
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}> = ({ label, title, subtitle, align = 'left' }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`mb-10 ${align === 'center' ? 'text-center' : ''}`}
  >
    <div className={`section-label ${align === 'center' ? 'justify-center' : ''}`}>
      {label}
    </div>
    <h2 className="font-display text-4xl md:text-5xl font-bold text-fg mb-3 leading-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="text-fg/50 text-lg max-w-2xl leading-relaxed">
        {subtitle}
      </p>
    )}
  </motion.div>
);

// Magnetic button
export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  variant?: 'primary' | 'outline' | 'ghost';
}> = ({ children, className = '', onClick, href, target, variant = 'primary' }) => {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const variantClasses = {
    primary: 'bg-primary text-ink font-semibold hover:bg-primary/90 shadow-glow hover:shadow-glow-lg',
    outline: 'border border-primary/40 text-primary hover:border-primary/80 hover:bg-primary/5 glow-border',
    ghost: 'text-fg/70 hover:text-primary hover:bg-fg/5',
  };

  const base = `inline-flex items-center gap-2 px-6 py-3 rounded-xl font-body text-sm transition-all duration-300 ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} className={base}>
        {children}
      </a>
    );
  }

  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} onClick={onClick} className={base}>
      {children}
    </button>
  );
};

// Glass card with hover tilt
export const TiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 30 });
  const springY = useSpring(y, { stiffness: 200, damping: 30 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className={`glass-card glow-border card-lift ${className}`}
    >
      {children}
    </motion.div>
  );
};

// Tag pill component
export const Tag: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color,
}) => (
  <span
    className="tag-pill"
    style={color ? { borderColor: `${color}30`, color: color, background: `${color}10` } : {}}
  >
    {children}
  </span>
);

// Number counter animation
export const AnimatedNumber: React.FC<{
  value: string;
  className?: string;
}> = ({ value, className = '' }) => (
  <motion.span
    className={className}
    initial={{ opacity: 0, scale: 0.5 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
  >
    {value}
  </motion.span>
);

// Glowing dot indicator
export const StatusDot: React.FC<{ active?: boolean; label?: string }> = ({
  active = true,
  label,
}) => (
  <div className="inline-flex items-center gap-2">
    <span className="relative flex h-2 w-2">
      {active && (
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
      )}
      <span
        className={`relative inline-flex rounded-full h-2 w-2 ${active ? 'bg-accent-green' : 'bg-fg/30'}`}
      />
    </span>
    {label && <span className="text-xs font-mono text-fg/50">{label}</span>}
  </div>
);

// Code typing effect badge
export const CodeBadge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-xs bg-dark-800 border border-fg/10 text-fg/60">
    <span className="text-primary">{'>'}</span> {children}
  </span>
);

// Divider
export const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`section-divider my-2 ${className}`} />
);

// Scroll indicator
export const ScrollIndicator: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 2, duration: 0.6 }}
    className="flex flex-col items-center gap-2 text-fg/30"
  >
    <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
    <div className="w-px h-12 bg-gradient-to-b from-primary/40 to-transparent relative overflow-hidden">
      <motion.div
        className="absolute inset-x-0 top-0 h-4 bg-primary/60 rounded-full"
        animate={{ y: ['-100%', '300%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  </motion.div>
);

// Progress skill bar
export const SkillBar: React.FC<{
  name: string;
  level: number;
  color?: string;
  delay?: number;
}> = ({ name, level, color = '#00D9FF', delay = 0 }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <span className="text-sm text-fg/70 font-body">{name}</span>
      <span className="text-xs font-mono text-primary/70">{level}%</span>
    </div>
    <div className="skill-bar">
      <motion.div
        className="skill-bar-fill"
        style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)`, boxShadow: `0 0 8px ${color}50` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: 'easeOut' }}
      />
    </div>
  </div>
);
