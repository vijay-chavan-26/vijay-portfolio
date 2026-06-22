import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart, ArrowUp } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolio';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative py-12 border-t border-fg/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + copy */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/30">
              <span className="font-display font-bold text-primary text-sm">VC</span>
            </div>
            <div>
              <div className="font-display font-bold text-fg text-sm">{personalInfo.name}</div>
              <div className="text-xs text-fg/30 font-mono flex items-center gap-1">
                Built with <Heart size={10} className="text-primary/60 fill-primary/60" /> & lots of caffeine
              </div>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            {['About', 'Skills', 'Projects', 'Contact'].map((link) => (
              <button
                key={link}
                onClick={() => document.querySelector(`#${link.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
                className="text-fg/40 hover:text-primary transition-colors text-sm font-body link-hover"
              >
                {link}
              </button>
            ))}
          </nav>

          {/* Social + Back to top */}
          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.github, icon: FiGithub },
              { href: personalInfo.linkedin, icon: FiLinkedin },
              { href: `mailto:${personalInfo.email}`, icon: Mail },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-fg/30 hover:text-primary hover:bg-primary/8 border border-transparent hover:border-primary/20 transition-all duration-200"
              >
                <s.icon size={16} />
              </a>
            ))}
            <div className="w-px h-5 bg-fg/10" />
            <motion.button
              onClick={scrollToTop}
              className="p-2 rounded-lg text-fg/30 hover:text-primary hover:bg-primary/8 border border-transparent hover:border-primary/20 transition-all duration-200"
              whileHover={{ y: -2 }}
            >
              <ArrowUp size={16} />
            </motion.button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-fg/5 text-center">
          <p className="text-fg/20 text-xs font-mono">
            © {new Date().getFullYear()} {personalInfo.name} · Pune, India · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
