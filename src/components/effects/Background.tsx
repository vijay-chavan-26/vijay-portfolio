import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

export const ParticleField: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const colors = isDark
      ? ['rgba(0, 217, 255,', 'rgba(0, 255, 136,', 'rgba(124, 58, 237,']
      : ['rgba(0, 137, 163,', 'rgba(0, 148, 96,', 'rgba(124, 58, 237,'];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * (isDark ? 0.5 : 0.32) + (isDark ? 0.1 : 0.06),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const lineColor = isDark ? '0, 217, 255' : '0, 137, 163';
    const lineAlpha = isDark ? 0.08 : 0.05;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${(1 - dist / 120) * lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
    />
  );
};

export const GridBackground: React.FC = () => {
  const { isDark } = useTheme();
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(0, 137, 163, ${isDark ? 0.04 : 0.02}) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 137, 163, ${isDark ? 0.04 : 0.02}) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }}
    />
  );
};

export const GlowOrbs: React.FC = () => {
  const { isDark } = useTheme();
  const mul = isDark ? 1 : 0.35; // light mode: orbs at ~1/3 opacity so they read as a whisper, not a blotch
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="glow-orb animate-float"
        style={{
          width: '600px',
          height: '600px',
          background: `radial-gradient(circle, rgba(0, 217, 255, ${0.06 * mul}) 0%, transparent 70%)`,
          top: '-200px',
          right: '-100px',
          animationDuration: '8s',
        }}
      />
      <div
        className="glow-orb animate-float"
        style={{
          width: '500px',
          height: '500px',
          background: `radial-gradient(circle, rgba(124, 58, 237, ${0.05 * mul}) 0%, transparent 70%)`,
          bottom: '10%',
          left: '-100px',
          animationDuration: '10s',
          animationDelay: '-3s',
        }}
      />
      <div
        className="glow-orb animate-float"
        style={{
          width: '400px',
          height: '400px',
          background: `radial-gradient(circle, rgba(0, 255, 136, ${0.04 * mul}) 0%, transparent 70%)`,
          top: '40%',
          left: '40%',
          animationDuration: '12s',
          animationDelay: '-6s',
        }}
      />
    </div>
  );
};
