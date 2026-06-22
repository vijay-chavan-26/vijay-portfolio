import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronDown, CheckCircle2, Calendar, MapPin, Building2, Sparkles } from 'lucide-react';
import { experience } from '../../data/portfolio';
import { Section, SectionHeader, Tag } from '../ui';

const Experience: React.FC = () => {
  const [expanded, setExpanded] = useState<number>(1);

  return (
    <Section id="experience">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-10" />

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left sticky header */}
          <div className="lg:col-span-1">
            <SectionHeader
              label="02 / Experience"
              title={`Where I've\nWorked`}
              subtitle="Building enterprise solutions across financial services and tech startups."
            />

            {/* Quick stats */}
            <div className="space-y-4 mt-4">
              {[
                { label: 'Total Experience', value: '3+ Years', icon: '⏱️' },
                { label: 'Companies', value: '2', icon: '🏢' },
                { label: 'Industries', value: 'FinTech, SaaS', icon: '🌐' },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3 p-3 rounded-xl bg-fg/[0.025] border border-fg/5">
                  <span className="text-lg">{s.icon}</span>
                  <div>
                    <div className="text-xs text-fg/30 font-mono">{s.label}</div>
                    <div className="text-sm text-fg font-body font-medium">{s.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right timeline */}
          <div className="lg:col-span-2 relative">
            {/* Vertical spine line — centered exactly under each dot */}
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-primary/15 to-transparent" />

            <div className="space-y-8 pl-12">
              {experience.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.15 }}
                  className="relative"
                >
                  {/* Timeline node + horizontal connector tick — the tick visually
                      ties the dot to its card instead of leaving it floating in
                      empty space, which is what made the dot read as "misaligned"
                      even though it sits mathematically centered on the spine. */}
                  <div className="absolute -left-[43px] top-6 w-5 h-5 flex items-center justify-center">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center z-10
                      ${job.current
                        ? 'bg-primary border-primary'
                        : 'bg-dark-800 border-fg/20'
                      }`}
                    >
                      {job.current && (
                        <span className="absolute w-10 h-10 rounded-full border border-primary/20 animate-ping opacity-30" />
                      )}
                      <Briefcase size={9} className={job.current ? 'text-ink' : 'text-fg/30'} />
                    </div>
                  </div>
                  {/* Horizontal tick: dot edge (-23px) → card edge (0) */}
                  <div
                    className={`absolute -left-[23px] top-[33px] h-px w-[23px]
                      ${job.current ? 'bg-primary/40' : 'bg-fg/15'}`}
                  />

                  {/* Card */}
                  <div
                    className={`glass-card overflow-hidden transition-all duration-300 cursor-pointer
                      ${expanded === job.id ? 'glow-border border-primary/20' : 'border-fg/6 hover:border-fg/12'}
                    `}
                    onClick={() => setExpanded(expanded === job.id ? 0 : job.id)}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          {/* Role + badge */}
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="font-display font-bold text-lg text-fg leading-tight">{job.role}</h3>
                            {job.current && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono
                                               bg-accent-green/10 border border-accent-green/25 text-accent-green">
                                <Sparkles size={8} /> Current
                              </span>
                            )}
                          </div>

                          {/* Company */}
                          <div className="flex items-center gap-1.5 text-primary text-sm font-body mb-0.5">
                            <Building2 size={12} />
                            <span className="font-medium">{job.company}</span>
                          </div>
                          {job.client && (
                            <div className="text-fg/30 text-xs font-mono mb-2">{job.client}</div>
                          )}

                          {/* Meta */}
                          <div className="flex flex-wrap items-center gap-3 text-fg/30 text-xs font-mono mt-2">
                            <span className="flex items-center gap-1"><Calendar size={10} />{job.period}</span>
                            <span className="flex items-center gap-1"><MapPin size={10} />{job.location}</span>
                            <span className="px-2 py-0.5 rounded bg-fg/5 border border-fg/8">{job.type}</span>
                          </div>
                        </div>

                        <motion.div
                          animate={{ rotate: expanded === job.id ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-fg/25 flex-shrink-0 mt-1"
                        >
                          <ChevronDown size={18} />
                        </motion.div>
                      </div>

                      {/* Stack pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {job.stack.map((t) => <Tag key={t}>{t}</Tag>)}
                      </div>
                    </div>

                    {/* Expanded highlights */}
                    <AnimatePresence initial={false}>
                      {expanded === job.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-1 border-t border-fg/[0.04]">
                            <div className="text-[11px] text-fg/25 font-mono uppercase tracking-widest mb-3 mt-3">
                              Key Contributions
                            </div>
                            <div className="space-y-3">
                              {job.highlights.map((h, idx) => (
                                <motion.div
                                  key={idx}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.05 }}
                                  className="flex items-start gap-3 group"
                                >
                                  <CheckCircle2
                                    size={13}
                                    className="text-primary/40 mt-0.5 flex-shrink-0 group-hover:text-primary transition-colors"
                                  />
                                  <p className="text-fg/50 text-sm leading-relaxed font-body group-hover:text-fg/65 transition-colors">
                                    {h}
                                  </p>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
