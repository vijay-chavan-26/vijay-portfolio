import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiWhatsapp } from 'react-icons/si';
import { personalInfo } from '../../data/portfolio';
import { Section, SectionHeader, StatusDot } from '../ui';

interface FormData { name: string; email: string; subject: string; message: string; }

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;

    const phone = personalInfo.phone.replace(/[^0-9]/g, '');

    const text = [
      `👋 *Hi Vijay!*`,
      ``,
      `*Name:* ${form.name}`,
      form.email ? `*Email:* ${form.email}` : null,
      form.subject ? `*Subject:* ${form.subject}` : null,
      ``,
      `*Message:*`,
      form.message,
      ``,
      `_Sent via your portfolio website_`,
    ]
      .filter((l) => l !== null)
      .join('\n');

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputCls = `w-full bg-fg/[0.025] border border-fg/8 rounded-xl px-4 py-3 text-fg text-sm font-body
    placeholder:text-fg/20 focus:outline-none focus:border-primary/45 focus:bg-fg/[0.04]
    transition-all duration-200 hover:border-fg/14`;

  return (
    <Section id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-10" />

        <SectionHeader
          label="06 / Contact"
          title="Let's Work Together"
          subtitle="Ready to turn your idea into reality? Let's talk."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* ── Info column ── */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Mail,   label: 'Email',    value: personalInfo.email,    href: `mailto:${personalInfo.email}`,  color: '#00D9FF' },
              { icon: Phone,  label: 'Phone',    value: personalInfo.phone,    href: `tel:${personalInfo.phone}`,     color: '#00FF88' },
              { icon: MapPin, label: 'Location', value: personalInfo.location,                                         color: '#7C3AED' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card glow-border p-4 group hover:border-primary/20 transition-all duration-200"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border flex-shrink-0 group-hover:scale-105 transition-transform"
                    style={{ background: `${item.color}10`, borderColor: `${item.color}22` }}
                  >
                    <item.icon size={16} style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="text-[11px] text-fg/25 font-mono mb-0.5 uppercase tracking-wider">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-fg/60 hover:text-primary transition-colors font-body">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm text-fg/60 font-body">{item.value}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Socials */}
            <div>
              <div className="text-[11px] text-fg/25 font-mono uppercase tracking-widest mb-3">Social</div>
              <div className="flex gap-3">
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
                    className="p-3 glass-card glow-border text-fg/35 hover:text-primary hover:border-primary/25 transition-all duration-200 rounded-xl"
                    whileHover={{ scale: 1.08, y: -2 }}
                    title={s.label}
                  >
                    <s.Icon size={17} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Response time */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass-card p-5 border border-accent-green/15"
            >
              <div className="flex items-center gap-3 mb-3">
                <StatusDot active />
                <span className="text-sm font-mono text-accent-green/70">Currently Available</span>
              </div>
              <div className="flex items-center gap-2 text-fg/35 text-xs font-mono mb-2">
                <Clock size={11} />
                <span>Response within 24 hours</span>
              </div>
              <div className="flex items-center gap-2 text-fg/35 text-xs font-mono">
                <MessageSquare size={11} />
                <span>Open to freelance &amp; full-time roles</span>
              </div>
            </motion.div>
          </div>

          {/* ── Form column ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass-card glow-border p-8">
              <h3 className="font-display font-bold text-xl text-fg mb-1 flex items-center gap-2">
                <SiWhatsapp size={18} className="text-[#25D366]" />
                Message on WhatsApp
              </h3>
              <p className="text-fg/35 text-xs font-mono mb-6">Fills a prefilled message — opens WhatsApp directly.</p>

              <form onSubmit={handleWhatsApp} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-2">Name *</label>
                    <input name="name" value={form.name} onChange={handleChange}
                      placeholder="Your full name" className={inputCls} required />
                  </div>
                  <div>
                    <label className="block text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-2">Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange}
                      placeholder="you@company.com" className={inputCls} />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-2">Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange}
                    placeholder="Project inquiry, consultation, full-time role…" className={inputCls} />
                </div>

                <div>
                  <label className="block text-[11px] text-fg/30 font-mono uppercase tracking-widest mb-2">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={5}
                    placeholder="Tell me about your project, goals, tech stack, and timeline…"
                    className={inputCls + ' resize-none'} required />
                </div>

                <motion.button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl
                    font-semibold text-sm font-body transition-all duration-300
                    bg-[#25D366] text-white hover:bg-[#20BA5A]"
                  whileHover={{ scale: 1.01, boxShadow: '0 0 28px rgba(37,211,102,0.40)' }}
                  whileTap={{ scale: 0.99 }}
                >
                  <SiWhatsapp size={17} />
                  Send on WhatsApp
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
