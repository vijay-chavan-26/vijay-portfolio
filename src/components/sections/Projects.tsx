import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, EyeOff, X, ArrowUpRight, CheckCircle2, Layers, Boxes } from 'lucide-react';
import { projects, systemDomains } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { Section, SectionHeader, Tag } from '../ui';

const categories = ['All', 'Full Stack', 'Enterprise'];

const Projects: React.FC = () => {
  const { isDark } = useTheme();
  const [filter,   setFilter]   = useState('All');
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <Section id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-10" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            label="04 / Projects"
            title="What I've Built"
            subtitle="Real-world applications demonstrating depth across the full stack."
          />

          {/* Filter */}
          <div className="flex gap-2 pb-2 md:pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono border transition-all duration-200
                  ${filter === cat
                    ? 'bg-primary text-ink border-primary font-semibold'
                    : isDark
                      ? 'border-fg/10 text-fg/40 hover:border-fg/20 hover:text-fg/60'
                      : 'border-black/10 text-gray-500 hover:border-black/20 hover:text-gray-800'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Capability / system-domains strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card glow-border p-6 mb-10"
        >
          <div className="flex items-center gap-2 mb-4">
            <Boxes size={16} className="text-primary/70" />
            <h3 className="font-display font-bold text-sm tracking-wide">
              Systems &amp; Domains I Build
            </h3>
            <span className="text-[11px] font-mono text-fg/25 hidden sm:inline">
              — industry-grade, ground-up architecture
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {systemDomains.map((d, i) => (
              <motion.span
                key={d.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body border transition-all duration-200
                  ${isDark
                    ? 'bg-fg/[0.03] border-fg/8 text-fg/55 hover:border-primary/30 hover:text-primary'
                    : 'bg-black/[0.02] border-black/8 text-gray-600 hover:border-primary/40 hover:text-primary'
                  }`}
              >
                <span>{d.icon}</span>
                {d.label}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 gap-5">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                onClick={() => setSelected(project)}
                className="group relative glass-card glow-border overflow-hidden card-lift cursor-pointer"
              >
                {/* Colour accent top bar */}
                <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}30)` }} />

                {/* Ambient corner glow on hover */}
                <div
                  className="absolute top-0 right-0 w-52 h-52 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(circle at top right, ${project.color}10, transparent 70%)` }}
                />

                <div className="p-7">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                        style={{ background: `${project.color}12`, borderColor: `${project.color}28` }}
                      >
                        {project.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-mono text-fg/25">{project.year}</span>
                          <span
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                            style={{ background: `${project.color}12`, color: project.color, border: `1px solid ${project.color}25` }}
                          >
                            {project.category}
                          </span>
                          {project.featured && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-fg/5 border border-fg/8 text-fg/30">
                              Featured
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action icons */}
                    <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                      {project.hasPreview && project.previewUrl && (
                        <a
                          href={project.previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-lg bg-fg/5 border border-fg/8 text-fg/40 hover:text-primary hover:border-primary/30 transition-all"
                          title="Live preview"
                        >
                          <ExternalLink size={13} />
                        </a>
                      )}
                      <button
                        className="p-1.5 rounded-lg bg-fg/5 border border-fg/8 text-fg/40 hover:text-primary hover:border-primary/30 transition-all"
                        onClick={(e) => { e.stopPropagation(); setSelected(project); }}
                        title="View details"
                      >
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-lg mb-2 leading-snug group-hover:text-primary/90 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-fg/45 text-sm leading-relaxed font-body mb-4 line-clamp-2">
                    {project.shortDesc}
                  </p>

                  {/* Domain tags (system types) */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.domains?.map((d) => (
                      <span
                        key={d}
                        className={`text-[10px] font-mono px-2 py-1 rounded-md border
                          ${isDark ? 'bg-fg/[0.03] border-fg/8 text-fg/45' : 'bg-black/[0.02] border-black/8 text-gray-500'}`}
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.slice(0, 5).map((tech) => (
                      <Tag key={tech} color={project.color}>{tech}</Tag>
                    ))}
                    {project.stack.length > 5 && (
                      <span className="tag-pill text-fg/25">+{project.stack.length - 5}</span>
                    )}
                  </div>

                  {/* Footer meta */}
                  <div className="flex items-center justify-between pt-4 border-t border-fg/[0.04]">
                    {project.hasPreview ? (
                      <span className="flex items-center gap-1.5 text-[11px] font-mono text-accent-green/60">
                        <Eye size={11} /> Preview Available
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-[11px] font-mono text-fg/20">
                        <EyeOff size={11} /> Private / Enterprise
                      </span>
                    )}
                    <span className="flex items-center gap-1.5 text-[11px] font-mono text-fg/20">
                      <Layers size={11} /> {project.stack.length} technologies
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Project detail modal ── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelected(null)}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-dark-950/92 backdrop-blur-xl" />

            <motion.div
              initial={{ scale: 0.88, y: 24, opacity: 0 }}
              animate={{ scale: 1,    y: 0,  opacity: 1 }}
              exit={{   scale: 0.92,  y: 12, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="relative glass-card max-w-2xl w-full z-10 overflow-hidden"
              style={{ borderColor: `${selected.color}25` }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Colour top bar */}
              <div className="h-1" style={{ background: `linear-gradient(90deg, ${selected.color}, ${selected.color}40, transparent)` }} />

              {/* Corner glow */}
              <div
                className="absolute top-0 right-0 w-80 h-80 pointer-events-none"
                style={{ background: `radial-gradient(circle at top right, ${selected.color}08, transparent 65%)` }}
              />

              <div className="p-8 max-h-[85vh] overflow-y-auto">
                {/* Close btn */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl bg-fg/5 border border-fg/8 text-fg/30 hover:text-fg hover:bg-fg/8 transition-all z-10"
                >
                  <X size={16} />
                </button>

                {/* Project header */}
                <div className="flex items-start gap-5 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl border flex-shrink-0"
                    style={{ background: `${selected.color}12`, borderColor: `${selected.color}28` }}
                  >
                    {selected.icon}
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl leading-tight mb-1">{selected.title}</h2>
                    <div className="flex items-center gap-3 text-sm flex-wrap">
                      <span className="font-mono text-fg/25">{selected.year}</span>
                      <span className="font-mono" style={{ color: selected.color }}>{selected.category}</span>
                      {selected.featured && <span className="text-xs font-mono text-fg/25">⭐ Featured</span>}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-fg/55 leading-relaxed font-body text-sm mb-6">{selected.description}</p>

                {/* Domains */}
                {selected.domains && (
                  <div className="mb-7">
                    <div className="text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-3">System Type</div>
                    <div className="flex flex-wrap gap-2">
                      {selected.domains.map((d) => (
                        <span
                          key={d}
                          className="text-xs font-mono px-2.5 py-1 rounded-md border"
                          style={{ background: `${selected.color}10`, borderColor: `${selected.color}25`, color: selected.color }}
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Highlights */}
                <div className="mb-7">
                  <div className="text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-3">Key Highlights</div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selected.highlights.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 size={13} className="mt-0.5 flex-shrink-0" style={{ color: selected.color }} />
                        <span className="text-fg/55 text-sm font-body">{h}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Stack */}
                <div className="mb-7">
                  <div className="text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-3">Tech Stack</div>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <Tag key={tech} color={selected.color}>{tech}</Tag>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-3 pt-5 border-t border-fg/[0.05]">
                  {selected.hasPreview && selected.previewUrl ? (
                    <motion.a
                      href={selected.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold font-body"
                      style={{ background: selected.color, color: '#020408' }}
                      whileHover={{ scale: 1.02, boxShadow: `0 0 24px ${selected.color}50` }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ExternalLink size={14} />
                      View Live Site
                    </motion.a>
                  ) : (
                    <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-mono text-fg/25 border border-fg/6 bg-fg/[0.025]">
                      <EyeOff size={14} />
                      Private / Confidential Project
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};

export default Projects;
