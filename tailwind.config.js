/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ["'Clash Display'", 'sans-serif'],
        body: ["'Satoshi'", 'sans-serif'],
        mono: ["'JetBrains Mono'", 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--c-primary) / <alpha-value>)',
          50: '#E6EFFE',
          100: '#C7D7FD',
          200: '#A5B8FA',
          300: '#8299F6',
          400: '#6B7FF0',
          500: '#4338CA',
          600: '#3730A3',
          700: '#312E81',
          800: '#1E1B6E',
          900: '#0F0D4A',
        },
        accent: {
          green: '#00FF88',
          purple: '#7C3AED',
          orange: '#FF6B35',
        },
        dark: {
          950: 'rgb(var(--c-dark-950) / <alpha-value>)',
          900: 'rgb(var(--c-dark-900) / <alpha-value>)',
          800: 'rgb(var(--c-dark-800) / <alpha-value>)',
          700: 'rgb(var(--c-dark-700) / <alpha-value>)',
          600: 'rgb(var(--c-dark-600) / <alpha-value>)',
          500: 'rgb(var(--c-dark-500) / <alpha-value>)',
        },
        /* `fg` = theme-aware foreground (text/icons/borders/frost overlays).
           `white` stays Tailwind's literal white — used for genuine
           white surfaces (navbar-on-scroll, mobile menu, pills) that
           must look the same regardless of theme.
           `ink`  = fixed near-black, never flips with theme — used for
           text sitting on bright brand-color buttons (e.g. the cyan
           "Hire Me" pill), since the button itself doesn't change
           color between themes so its label must stay dark always. */
        fg: 'rgb(var(--c-fg) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        surface: {
          DEFAULT: '#0D1B2E',
          light: '#112236',
          hover: '#162840',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32' fill='none' stroke='rgb(0 217 255 / 0.04)'%3e%3cpath d='M0 .5H31.5V32'/%3e%3c/svg%3e\")",
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
        'slide-left': 'slideLeft 0.6s ease forwards',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'marquee': 'marquee 25s linear infinite',
        'shimmer': 'shimmer 2s infinite',
        'scan-line': 'scanLine 3s linear infinite',
        'border-glow': 'borderGlow 3s ease-in-out infinite alternate',
        'text-shimmer': 'textShimmer 3s ease-in-out infinite',
        'particle': 'particle 8s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideLeft: { from: { opacity: '0', transform: 'translateX(-30px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.3), 0 0 60px rgba(0, 217, 255, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 217, 255, 0.6), 0 0 100px rgba(0, 217, 255, 0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        borderGlow: {
          '0%': { borderColor: 'rgba(0, 217, 255, 0.3)' },
          '100%': { borderColor: 'rgba(0, 217, 255, 0.8)' },
        },
        textShimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        particle: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', opacity: '0.6' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)', opacity: '1' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)', opacity: '0.8' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 217, 255, 0.4)',
        'glow-lg': '0 0 40px rgba(0, 217, 255, 0.4), 0 0 80px rgba(0, 217, 255, 0.2)',
        'glow-green': '0 0 20px rgba(0, 255, 136, 0.4)',
        'inner-glow': 'inset 0 1px 0 rgba(0, 217, 255, 0.1)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.4), 0 1px 0 rgba(255,255,255,0.04) inset',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
