import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { services } from '../../data/portfolio';
import { Section, SectionHeader, Tag } from '../ui';

const Services: React.FC = () => {
  return (
    <Section id="services">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-10" />
        <SectionHeader
          label="05 / Services"
          title="What I Can Do For You"
          subtitle="End-to-end development services tailored for startups, scale-ups, and enterprises."
          align="center"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glow-border p-8 group hover:border-primary/30 transition-all duration-300 card-lift relative overflow-hidden"
            >
              {/* Background accent */}
              <div
                className="absolute top-0 right-0 w-48 h-48 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${service.color}10, transparent 70%)`,
                  transform: 'translate(30%, -30%)',
                }}
              />

              <div className="relative">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 border transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${service.color}10`, borderColor: `${service.color}30` }}
                >
                  {service.icon}
                </div>

                <h3 className="font-display font-bold text-xl text-fg mb-3 group-hover:text-primary/90 transition-colors">
                  {service.title}
                </h3>
                <p className="text-fg/50 text-sm leading-relaxed font-body mb-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {service.stack.map((tech) => (
                    <Tag key={tech} color={service.color}>{tech}</Tag>
                  ))}
                </div>

                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 text-sm font-body transition-all duration-200 group/btn"
                  style={{ color: service.color }}
                >
                  <span className="opacity-60 group-hover/btn:opacity-100">Discuss Project</span>
                  <ArrowRight size={14} className="opacity-60 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 glass-card p-8 md:p-12 glow-border relative overflow-hidden text-center"
        >
          <div className="absolute inset-0 opacity-5"
            style={{ background: 'radial-gradient(circle at 50% 50%, #00D9FF, transparent 60%)' }} />
          <div className="relative">
            <div className="section-label justify-center mb-4">Available Now</div>
            <h3 className="font-display font-bold text-3xl md:text-4xl text-fg mb-4">
              Have a project in mind?
            </h3>
            <p className="text-fg/50 font-body max-w-xl mx-auto mb-8">
              I'm currently open to freelance opportunities and full-time positions. Let's build something exceptional together.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-ink font-semibold font-body"
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,217,255,0.4)' }}
                whileTap={{ scale: 0.98 }}
              >
                Start a Conversation
                <ArrowRight size={16} />
              </motion.button>
              <a
                href={`mailto:Vijaychavanvc2601@gmail.com`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-fg/15 text-fg/70 hover:text-fg hover:border-primary/40 text-sm font-body transition-all duration-300"
              >
                Email Directly
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Services;
