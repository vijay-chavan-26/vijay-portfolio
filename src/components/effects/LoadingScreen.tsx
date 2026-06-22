import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'done'>('loading');

  useEffect(() => {
    // Total runtime kept short (~1.6s) so the portfolio feels instant —
    // a 6-7s mandatory splash before any real content is visible reads
    // as "broken" or "stuck" to an impatient visitor (e.g. a recruiter
    // skimming for 10 seconds), even though it's "just" an animation.
    const steps = [
      { target: 35, delay: 12 },
      { target: 65, delay: 9 },
      { target: 90, delay: 7 },
      { target: 100, delay: 5 },
    ];

    let current = 0;
    const runStep = (stepIdx: number) => {
      if (stepIdx >= steps.length) {
        setTimeout(() => {
          setPhase('done');
          setTimeout(onComplete, 350);
        }, 150);
        return;
      }
      const step = steps[stepIdx];
      const interval = setInterval(() => {
        current++;
        setProgress(current);
        if (current >= step.target) {
          clearInterval(interval);
          setTimeout(() => runStep(stepIdx + 1), 40);
        }
      }, step.delay);
    };

    runStep(0);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark-950"
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `linear-gradient(to right, rgba(0,217,255,0.04) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0,217,255,0.04) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Glow */}
          <div
            className="absolute w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(0,217,255,0.08) 0%, transparent 70%)' }}
          />

          <div className="relative flex flex-col items-center gap-8">
            {/* Logo mark */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center animate-glow-pulse">
                <span className="font-display font-bold text-4xl text-primary">VC</span>
              </div>
              {/* Spinning ring */}
              <svg
                className="absolute inset-0 w-full h-full animate-spin-slow"
                viewBox="0 0 80 80"
                fill="none"
              >
                <circle
                  cx="40" cy="40" r="38"
                  stroke="url(#spinGrad)"
                  strokeWidth="1"
                  strokeDasharray="60 180"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="spinGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#00D9FF" />
                    <stop offset="1" stopColor="#00D9FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="font-display font-bold text-2xl text-fg tracking-tight">Vijay Chavan</div>
              <div className="font-mono text-xs text-primary/50 mt-1 tracking-widest uppercase">Full Stack Developer</div>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: '240px' }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="relative"
            >
              <div className="w-60 h-px bg-fg/8 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #00D9FF, #00FF88)',
                    boxShadow: '0 0 8px rgba(0,217,255,0.6)',
                    width: `${progress}%`,
                    transition: 'width 0.1s ease',
                  }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="font-mono text-xs text-fg/20">Initializing...</span>
                <span className="font-mono text-xs text-primary/60">{progress}%</span>
              </div>
            </motion.div>

            {/* Loading steps */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-mono text-xs text-fg/20 space-y-1 text-center"
            >
              {progress > 20 && <div className="text-accent-green/40">✓ Loading assets</div>}
              {progress > 50 && <div className="text-accent-green/40">✓ Building components</div>}
              {progress > 80 && <div className="text-accent-green/40">✓ Preparing portfolio</div>}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
