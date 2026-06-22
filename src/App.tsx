import React, { useEffect, useRef, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SideDock from './components/layout/SideDock';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import LoadingScreen from './components/effects/LoadingScreen';
import { ParticleField, GridBackground, GlowOrbs } from './components/effects/Background';

/* ── Scroll progress bar ── */
const ScrollProgress: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      if (!barRef.current) return;
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      barRef.current.style.width = `${Math.min(pct, 100)}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-0 inset-x-0 z-[100] h-[2px] bg-transparent pointer-events-none">
      <div ref={barRef}
        className="h-full rounded-r-full transition-none"
        style={{ width: '0%', background: 'linear-gradient(90deg, #00D9FF, #00FF88, #00D9FF)', backgroundSize: '200%' }}
      />
    </div>
  );
};

/* ── Inner app (needs theme context for body class) ── */
const AppShell: React.FC = () => {
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className={`min-h-screen relative ${isDark ? 'bg-dark-950' : 'bg-dark-950'}`}>
          {/* Ambient layers */}
          <GridBackground />
          <GlowOrbs />
          <ParticleField />

          {/* UI chrome — uses native OS cursor, no custom cursor overlay */}
          <ScrollProgress />
          <Navbar />
          <SideDock />

          {/* Content */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Services />
            <Testimonials />
            <Contact />
          </main>
          <Footer />

          {/* Toast */}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: isDark ? '#0D1B2E' : '#FFFFFF',
                color: isDark ? '#fff' : '#0F172A',
                border: isDark ? '1px solid rgba(0,217,255,0.2)' : '1px solid rgba(0,135,160,0.25)',
                fontSize: '13px',
                fontFamily: 'Satoshi, sans-serif',
                borderRadius: '12px',
              },
              success: { iconTheme: { primary: '#00FF88', secondary: '#020408' } },
              error:   { iconTheme: { primary: '#FF6B35', secondary: '#020408' } },
            }}
          />
        </div>
      )}
    </>
  );
};

/* ── Root ── */
const App: React.FC = () => (
  <ThemeProvider>
    <AppShell />
  </ThemeProvider>
);

export default App;
