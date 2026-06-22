import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Code2, Zap, Award, GraduationCap } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo, education } from '../../data/portfolio';
import { Section, SectionHeader, Tag, StatusDot } from '../ui';

const highlights = [
  { icon: Code2,  label: '3+ Years',    sub: 'Professional Exp.',   color: '#00D9FF' },
  { icon: Zap,    label: '40%',         sub: 'Perf. Boost Achieved', color: '#00FF88' },
  { icon: Award,  label: '12K+',        sub: 'Monthly Tickets',      color: '#7C3AED' },
];

const contactLinks = [
  { icon: Mail,       text: personalInfo.email,    href: `mailto:${personalInfo.email}`,  color: '#00D9FF' },
  { icon: Phone,      text: personalInfo.phone,    href: `tel:${personalInfo.phone}`,     color: '#00FF88' },
  { icon: MapPin,     text: personalInfo.location,                                          color: '#7C3AED' },
  { icon: FiGithub,   text: 'vijay-chavan-26',     href: personalInfo.github,             color: '#FF6B35' },
  { icon: FiLinkedin, text: 'vijay-chavan',         href: personalInfo.linkedin,           color: '#00D9FF' },
];

const About: React.FC = () => (
  <Section id="about">
    <div className="max-w-7xl mx-auto">
      <div className="section-divider mb-10" />

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* ── LEFT ── */}
        <div>
          <SectionHeader
            label="01 / About"
            title="Who I Am"
            subtitle="A passionate developer obsessed with quality, performance, and scale."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5 text-fg/50 leading-relaxed font-body text-[15px]"
          >
            <p>
              I'm a <span className="text-fg font-medium">Full Stack Developer</span> based in Pune, India, with 3+ years
              of experience crafting enterprise-grade web applications. I specialize in building scalable,
              high-performance systems — from pixel-perfect frontends to robust backend architectures.
            </p>
            <p>
              My core strength lies in <span className="text-primary">system design</span> — microservices,
              RBAC, event-driven workflows, and performance-optimized APIs. I've shipped products at
              companies handling hundreds of thousands of daily interactions.
            </p>
            <p>
              Currently deployed at <span className="text-fg font-medium">Bajaj Life Insurance</span> via
              Honeybee Tech Solutions, engineering enterprise portals that resolve 12,000+ monthly IT
              tickets with near-zero downtime.
            </p>
          </motion.div>

          {/* Metric highlights */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-3 gap-3 mt-8"
          >
            {highlights.map((h) => (
              <div
                key={h.label}
                className="glass-card glow-border p-4 text-center group hover:border-primary/25 transition-all duration-300"
              >
                <h.icon size={18} className="mx-auto mb-2 opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: h.color }} />
                <div className="font-display font-bold text-xl text-fg">{h.label}</div>
                <div className="text-[11px] text-fg/35 font-body leading-tight mt-0.5">{h.sub}</div>
              </div>
            ))}
          </motion.div>

          {/* Contact list */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 space-y-2.5"
          >
            {contactLinks.map((item, i) => (
              <div key={i} className="flex items-center gap-3 group">
                <div
                  className="w-8 h-8 flex items-center justify-center rounded-lg border transition-all duration-200 group-hover:scale-105 flex-shrink-0"
                  style={{ background: `${item.color}10`, borderColor: `${item.color}20` }}
                >
                  <item.icon size={13} style={{ color: item.color }} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-fg/45 hover:text-primary transition-colors font-mono link-hover"
                  >
                    {item.text}
                  </a>
                ) : (
                  <span className="text-sm text-fg/45 font-mono">{item.text}</span>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT ── */}
        <div className="space-y-5">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card glow-border p-8 relative overflow-hidden"
          >
            {/* Background orb */}
            <div
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(0,217,255,0.06), transparent)' }}
            />

            <div className="flex items-start gap-5 relative">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent-purple/20 border border-primary/25 flex items-center justify-center animate-glow-pulse">
                  <span className="font-display text-3xl font-bold gradient-text">VC</span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent-green rounded-full border-2 border-dark-950 flex items-center justify-center">
                  <span className="text-ink text-[9px] font-bold">✓</span>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-fg">{personalInfo.name}</h3>
                <p className="text-primary text-xs font-mono mt-0.5 tracking-wide">{personalInfo.title}</p>
                <p className="text-fg/35 text-xs mt-1 font-mono">{personalInfo.location}</p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  <StatusDot active label="Available" />
                  <Tag color="#00FF88">Freelance</Tag>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-fg/[0.04] grid grid-cols-3 gap-4 text-center">
              {[{ n: '3+', l: 'Years' }, { n: '10+', l: 'Projects' }, { n: '2', l: 'Companies' }].map((s) => (
                <div key={s.l}>
                  <div className="font-display font-bold text-2xl gradient-text">{s.n}</div>
                  <div className="text-xs text-fg/30 font-body">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <div>
            <div className="section-label mb-4">
              <GraduationCap size={14} className="mr-1" />
              Education
            </div>
            <div className="space-y-3">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card glow-border p-5 group hover:border-primary/25 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-2xl mt-0.5 group-hover:scale-110 transition-transform">{edu.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-semibold text-fg text-sm leading-tight">{edu.degree}</h4>
                      <p className="text-fg/40 text-xs mt-1 font-body">{edu.institution}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[11px] font-mono text-primary/50">{edu.period}</span>
                        <span className="text-[11px] text-fg/25 font-mono">{edu.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* What I bring */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card glow-border p-6"
          >
            <div className="text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-4">Approach &amp; Values</div>
            <div className="space-y-2.5">
              {[
                '🏗️  Architecture-first thinking — design before code',
                '🚀  Performance is a feature, not an afterthought',
                '🔒  Security baked in — RBAC, JWT, rate limiting',
                '📦  Clean, modular, documented code',
                '⚡  Deliver fast without cutting corners',
              ].map((item, i) => (
                <div key={i} className="text-sm text-fg/45 font-body">{item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </Section>
);

export default About;
