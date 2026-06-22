import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDownRight, Mail, ExternalLink } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo, stats } from '../../data/portfolio';
import { StatusDot, ScrollIndicator } from '../ui';

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  // Track scroll progress as the hero scrolls fully past the viewport
  // ('start start' → 'end start', NOT 'end end'). Using the section's
  // own bottom edge as the end boundary made the range collapse to
  // almost nothing the moment the hero was exactly one viewport tall,
  // which made the parallax/fade snap or jitter instead of easing
  // smoothly. Tracking to 'end start' gives a full viewport-height of
  // scroll distance to animate across, so motion stays buttery smooth.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const glowY       = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.5, 0.15]);
  const contentY     = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.3]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Hero bg accents — this is the layer that parallax-scrolls and fades */}
      <motion.div
        style={{ y: glowY, opacity: glowOpacity }}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[min(900px,150vw)] h-[min(900px,150vw)] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,217,255,0.05) 0%, transparent 65%)' }} />
        <div className="absolute -bottom-20 right-0 w-[min(500px,90vw)] h-[min(500px,90vw)] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)' }} />
        <div className="absolute top-20 left-0 w-[min(400px,80vw)] h-[min(400px,80vw)] rounded-full -translate-x-1/2"
          style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)' }} />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-12"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── LEFT ── */}
          <div className="space-y-8">
            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-accent-green/8 border border-accent-green/20"
            >
              <StatusDot active label={personalInfo.availability} />
            </motion.div>

            {/* Greeting + name */}
            <div className="space-y-3">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="font-mono text-sm text-primary/50 tracking-[0.25em] uppercase"
              >
                Hello, I'm
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="font-display leading-none tracking-tight"
              >
                <span className="block text-6xl md:text-7xl lg:text-[82px] font-bold text-fg">Vijay</span>
                <span className="block text-6xl md:text-7xl lg:text-[82px] font-bold gradient-text">Chavan</span>
              </motion.h1>
            </div>

            {/* Animated role subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-px bg-gradient-to-r from-primary to-transparent" />
              <span className="font-body text-lg md:text-xl text-fg/50">
                <TypeAnimation
                  sequence={[
                    'Full Stack Developer', 2200,
                    'Frontend Engineer',   2000,
                    'System Architect',    2000,
                    'React & Angular Lead',2000,
                    'API Engineer',        2000,
                  ]}
                  wrapper="span"
                  speed={55}
                  repeat={Infinity}
                  className="text-fg/75"
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="text-fg/45 text-base leading-relaxed max-w-lg font-body"
            >
              {personalInfo.description}
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-ink font-semibold text-sm font-body group"
                whileHover={{ scale: 1.03, boxShadow: '0 0 32px rgba(0,217,255,0.45)' }}
                whileTap={{ scale: 0.97 }}
              >
                Let's Work Together
                <ArrowDownRight size={15} className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </motion.a>

              <motion.a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-fg/10 text-fg/60 hover:text-fg hover:border-primary/40 text-sm font-body transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
                <ExternalLink size={15} />
              </motion.a>
            </motion.div>

            {/* Social + location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="flex items-center gap-4"
            >
              {[
                { href: personalInfo.github,              Icon: FiGithub,   label: 'GitHub' },
                { href: personalInfo.linkedin,            Icon: FiLinkedin, label: 'LinkedIn' },
                { href: `mailto:${personalInfo.email}`,   Icon: Mail,       label: 'Email' },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.label}
                  className="p-2.5 rounded-xl border border-fg/8 text-fg/35 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
                  whileHover={{ y: -2 }}
                >
                  <s.Icon size={18} />
                </motion.a>
              ))}
              <div className="w-px h-5 bg-fg/10" />
              <span className="font-mono text-xs text-fg/25 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-green/60 inline-block" />
                {personalInfo.location}
              </span>
            </motion.div>
          </div>

          {/* ── RIGHT ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-5"
          >
            {/* Terminal card */}
            <div className="terminal overflow-hidden">
              <div className="terminal-bar">
                <div className="terminal-dot bg-[#FF5F57]" />
                <div className="terminal-dot bg-[#FEBC2E]" />
                <div className="terminal-dot bg-[#28C840]" />
                <span className="ml-3 text-xs text-fg/25 font-mono">vijay@portfolio:~</span>
              </div>
              <div className="p-6 space-y-3">
                {/* Line 1 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0 }}
                  className="flex gap-3 font-mono text-sm"
                >
                  <span className="text-primary/50 select-none">$</span>
                  <span className="text-fg/70">cat vijay.json</span>
                </motion.div>
                {/* JSON output */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  className="pl-4 font-mono text-xs space-y-1 text-fg/40"
                >
                  <div><span className="text-fg/20">{'{'}</span></div>
                  <div className="pl-3"><span className="text-accent-green/70">"name"</span><span className="text-fg/20">: </span><span className="text-yellow-400/70">"Vijay Chavan"</span><span className="text-fg/20">,</span></div>
                  <div className="pl-3"><span className="text-accent-green/70">"role"</span><span className="text-fg/20">: </span><span className="text-yellow-400/70">"Full Stack Developer"</span><span className="text-fg/20">,</span></div>
                  <div className="pl-3"><span className="text-accent-green/70">"experience"</span><span className="text-fg/20">: </span><span className="text-primary/70">"3+ years"</span><span className="text-fg/20">,</span></div>
                  <div className="pl-3"><span className="text-accent-green/70">"stack"</span><span className="text-fg/20">: [</span><span className="text-primary/70">"React"</span><span className="text-fg/20">, </span><span className="text-primary/70">"Angular"</span><span className="text-fg/20">, </span><span className="text-primary/70">"Node.js"</span><span className="text-fg/20">],</span></div>
                  <div className="pl-3"><span className="text-accent-green/70">"status"</span><span className="text-fg/20">: </span><span className="text-accent-green/70">"available"</span></div>
                  <div><span className="text-fg/20">{'}'}</span></div>
                </motion.div>
                {/* Line 2 */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.7 }}
                  className="flex gap-3 font-mono text-sm pt-1"
                >
                  <span className="text-primary/50 select-none">$</span>
                  <span className="text-fg/25 animate-blink">_</span>
                </motion.div>
              </div>
            </div>

            {/* Stats grid 2×2 */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.1 }}
                  className="glass-card glow-border p-5 group hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0,217,255,0.04), transparent 70%)' }}
                  />
                  <div className="text-xl mb-2">{stat.icon}</div>
                  <div className="font-display text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-fg/35 font-body mt-1 leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <ScrollIndicator />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
