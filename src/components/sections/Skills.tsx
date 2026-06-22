import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiJavascript, SiTypescript, SiReact, SiAngular, SiRedux,
  SiTailwindcss, SiBootstrap, SiNodedotjs, SiExpress, SiSpringboot,
  SiSpring, SiMongodb, SiPostgresql, SiMysql, SiDocker, SiRedis,
  SiJsonwebtokens, SiApachekafka, SiGithub,
} from 'react-icons/si';
import { FaJava, FaAws, FaCss3Alt, FaDatabase, FaCloud, FaNetworkWired } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';
import { skills, techStack } from '../../data/portfolio';
import { Section, SectionHeader, SkillBar } from '../ui';

const categories = [
  { key: 'languages', label: 'Languages',    icon: '💻', color: '#F7DF1E' },
  { key: 'frontend',  label: 'Frontend',     icon: '🎨', color: '#61DAFB' },
  { key: 'backend',   label: 'Backend',      icon: '⚙️',  color: '#6DB33F' },
  { key: 'databases', label: 'Databases',    icon: '🗄️',  color: '#47A248' },
  { key: 'devops',    label: 'DevOps/Cloud', icon: '☁️',  color: '#FF9900' },
];

/* Proficiency tiers — used to badge each real skill in the "Top Skills"
   list below, so the abstract band (Expert/Advanced/etc.) is always
   shown attached to an actual named skill rather than as a floating,
   disconnected legend. */
const PROFICIENCY_TIERS = [
  { label: 'Expert',     min: 90, range: '90+',   color: '#00FF88' },
  { label: 'Advanced',   min: 80, range: '80+',   color: '#00D9FF' },
  { label: 'Proficient', min: 70, range: '70+',   color: '#7C3AED' },
  { label: 'Familiar',   min: 0,  range: '<70',   color: '#FF6B35' },
];

const getTier = (level: number) =>
  PROFICIENCY_TIERS.find((t) => level >= t.min) ?? PROFICIENCY_TIERS[PROFICIENCY_TIERS.length - 1];

/* Bundled react-icons — render instantly, never break, work in light & dark */
type IconComp = React.ComponentType<{ size?: number; style?: React.CSSProperties; className?: string }>;

const ICON: Record<string, IconComp> = {
  'JavaScript (ES6+)':           SiJavascript,
  'TypeScript':                   SiTypescript,
  'Java':                         FaJava,
  'HTML5 / CSS3':                FaCss3Alt,
  'SQL':                          FaDatabase,
  'React.js':                     SiReact,
  'Angular':                      SiAngular,
  'React Native':                 SiReact,
  'Redux':                        SiRedux,
  'Tailwind CSS':                 SiTailwindcss,
  'Bootstrap':                    SiBootstrap,
  'Node.js':                      SiNodedotjs,
  'Express.js':                   SiExpress,
  'Spring Boot':                  SiSpringboot,
  'Spring Security':              SiSpring,
  'Microservices':                FaNetworkWired,
  'RESTful APIs':                 FaNetworkWired,
  'JWT Auth':                     SiJsonwebtokens,
  'Kafka / RabbitMQ':             SiApachekafka,
  'Redis':                        SiRedis,
  'MongoDB':                      SiMongodb,
  'PostgreSQL':                   SiPostgresql,
  'MySQL':                        SiMysql,
  'Docker':                       SiDocker,
  'Git / GitHub':                SiGithub,
  'CI/CD':                        FaCloud,
  'AWS (S3, CloudFront, Lambda)': FaAws,
};

const Skills: React.FC = () => {
  const { isDark } = useTheme();
  const [active, setActive] = useState('frontend');
  const current = skills[active as keyof typeof skills] ?? [];
  const activeMeta = categories.find(c => c.key === active)!;

  const allIconSkills = [
    ...skills.frontend,
    ...skills.backend.slice(0, 6),
    ...skills.languages,
    ...skills.databases,
    ...skills.devops,
  ];

  // Top 8 skills — fixed order per user preference:
  // React.js, Angular, Spring Boot, Node.js then JavaScript, TypeScript, Spring, Java
  const TOP_SKILL_NAMES = [
    'React.js', 'Angular', 'Spring Boot', 'Node.js',
    'JavaScript (ES6+)', 'TypeScript', 'Spring Security', 'Java',
  ];
  const allFlat = [
    ...skills.languages,
    ...skills.frontend,
    ...skills.backend,
    ...skills.databases,
    ...skills.devops,
  ];
  const topSkills = TOP_SKILL_NAMES
    .map(name => allFlat.find(s => s.name === name))
    .filter(Boolean) as typeof allFlat;

  return (
    <Section id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-10" />
        <SectionHeader
          label="03 / Skills"
          title="Technical Expertise"
          subtitle="A comprehensive toolkit for building modern, scalable applications — front to back."
        />

        {/* Category pill tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body border transition-all duration-200
                ${active === cat.key
                  ? 'text-ink font-semibold border-transparent'
                  : isDark
                    ? 'bg-transparent border-fg/8 text-fg/45 hover:border-fg/18 hover:text-fg/65'
                    : 'bg-white border-black/8 text-gray-500 hover:border-black/18 hover:text-gray-800'
                }`}
              style={active === cat.key ? { background: cat.color, boxShadow: `0 0 20px ${cat.color}40` } : {}}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Animated skill bars */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="glass-card glow-border p-8 space-y-5"
              style={{ borderColor: `${activeMeta.color}20` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{activeMeta.icon}</span>
                <h3 className="font-display font-bold text-lg">{activeMeta.label}</h3>
                <div className="ml-auto text-xs font-mono text-fg/25">{current.length} skills</div>
              </div>

              {current.map((skill, i) => (
                <SkillBar
                  key={`${active}-${skill.name}`}
                  name={skill.name}
                  level={skill.level}
                  color={skill.color}
                  delay={i * 0.07}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Right column: icon grid + proficiency */}
          <div className="space-y-6">
            {/* All tech icons grid */}
            <div className="glass-card glow-border p-6">
              <h3 className="font-display font-bold text-base mb-5 flex items-center gap-2 flex-wrap">
                All Technologies
                <span className="text-xs font-mono text-fg/25 font-normal">— hover for name</span>
              </h3>
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                {allIconSkills.map((skill, i) => {
                  const Icon = ICON[skill.name];
                  return (
                    <motion.div
                      key={`icon-${skill.name}-${i}`}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.025 }}
                      whileHover={{ scale: 1.12, y: -3 }}
                      className={`relative group flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all duration-200
                        ${isDark
                          ? 'bg-fg/[0.025] border-fg/5 hover:border-primary/25 hover:bg-primary/5'
                          : 'bg-black/[0.02] border-black/6 hover:border-primary/35 hover:bg-primary/5'
                        }`}
                    >
                      {/* Colour swatch chip behind the icon — guarantees contrast
                          against the card background in BOTH themes, since the
                          chip's own background derives from the icon's brand
                          color rather than relying on the page background to
                          provide contrast (which fails for pale brand colors
                          like React's light cyan on a light-mode card). */}
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: `${skill.color}1A`, border: `1px solid ${skill.color}33` }}
                      >
                        {Icon ? (
                          <Icon size={18} style={{ color: skill.color }} />
                        ) : (
                          <span className="text-xs font-bold" style={{ color: skill.color }}>
                            {skill.name[0]}
                          </span>
                        )}
                      </div>
                      {/* Tooltip */}
                      <div className={`absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg text-[10px] font-mono
                                      whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20
                                      border ${isDark ? 'bg-dark-800 border-primary/20 text-primary/90' : 'bg-white border-primary/30 text-primary shadow-md'}`}>
                        {skill.name}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Top-rated skills — concrete, scannable: real skill names
                paired with their actual level and a tier badge, instead
                of an abstract legend disconnected from any real skill. */}
            <div className="glass-card glow-border p-6">
              <div className="flex items-center justify-between mb-5">
                <h4 className="font-display font-bold text-base">Top Skills</h4>
                <span className="text-xs font-mono text-fg/25">by proficiency</span>
              </div>
              <div className="space-y-1">
                {topSkills.map((skill, i) => {
                  const tier = getTier(skill.level);
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className={`flex items-center gap-3 py-2.5 px-2 -mx-2 rounded-lg transition-colors duration-200
                        ${isDark ? 'hover:bg-fg/[0.03]' : 'hover:bg-black/[0.025]'}`}
                    >
                      {/* Rank number */}
                      <span className="text-[11px] font-mono text-fg/20 w-4 flex-shrink-0">{i + 1}</span>

                      {/* Name + mini bar */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-sm font-body text-fg/80 truncate">
                            {skill.name === 'Spring Security' ? 'Spring' :
                             skill.name === 'JavaScript (ES6+)' ? 'JavaScript' : skill.name}
                          </span>
                          <span className="text-xs font-mono font-semibold flex-shrink-0" style={{ color: skill.color }}>
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1 rounded-full overflow-hidden bg-fg/8">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: skill.color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.05 }}
                          />
                        </div>
                      </div>

                      {/* Tier badge */}
                      <span
                        className="text-[10px] font-mono px-2 py-1 rounded-md flex-shrink-0 whitespace-nowrap"
                        style={{ background: `${tier.color}15`, color: tier.color, border: `1px solid ${tier.color}30` }}
                      >
                        {tier.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Tier legend — small reference strip below the real data,
                  so the badges above are instantly decodable without
                  needing a separate disconnected block. */}
              <div className={`flex items-center justify-between gap-2 mt-5 pt-4 border-t ${isDark ? 'border-fg/5' : 'border-black/6'} flex-wrap`}>
                {PROFICIENCY_TIERS.map((t) => (
                  <span key={t.label} className="inline-flex items-center gap-1.5 text-[10px] font-mono text-fg/35">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.color }} />
                    {t.label} {t.range}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Infinite marquee strip */}
        <div className="mt-16">
          <div className="section-label mb-5">Tech Ecosystem</div>
          <div className="relative overflow-hidden max-w-full">
            <div className="flex gap-4 animate-marquee w-max">
              {[...techStack, ...techStack, ...techStack].map((tech, i) => (
                <div
                  key={`${tech.name}-${i}`}
                  className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border font-mono text-xs transition-all duration-200
                    ${isDark
                      ? 'bg-fg/[0.025] border-fg/6 text-fg/35 hover:text-primary hover:border-primary/20'
                      : 'bg-black/[0.02] border-black/6 text-gray-500 hover:text-primary hover:border-primary/30'
                    }`}
                >
                  <span>{tech.icon}</span>
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
            {/* fade edges */}
            <div className="absolute left-0 inset-y-0 w-20 pointer-events-none bg-gradient-to-r from-dark-950 to-transparent" />
            <div className="absolute right-0 inset-y-0 w-20 pointer-events-none bg-gradient-to-l from-dark-950 to-transparent" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Skills;
