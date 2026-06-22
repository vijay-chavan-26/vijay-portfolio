# Vijay Chavan — Portfolio Website

A professional, dark-themed portfolio website built with **React + TypeScript + Vite + Tailwind CSS**.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🎨 **Design** | Dark theme, cyan/green accent palette, glass-morphism cards |
| ✨ **Animations** | Framer Motion page transitions, scroll reveals, hover effects |
| 🖱️ **Custom Cursor** | Animated dot + lagging ring cursor (desktop) |
| 🌊 **Particle Field** | Canvas-based animated particle network background |
| ⚡ **Loading Screen** | Branded splash screen with progress bar |
| 🧭 **Side Dock** | Floating section navigation with active indicator |
| 📊 **Skills** | Animated progress bars, category tabs, tech icon grid |
| 💼 **Projects** | Filterable grid with rich modal detail view |
| 🏢 **Experience** | Accordion timeline with key highlights |
| 📩 **Contact Form** | Validated form ready to wire to backend API |
| 🌓 **Theme Toggle** | Dark/light mode with localStorage persistence |
| 📱 **Responsive** | Mobile-first, works on all screen sizes |
| 🔢 **Scroll Progress** | Top progress bar showing reading position |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Development server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── effects/
│   │   ├── Background.tsx      # ParticleField, GridBackground, GlowOrbs
│   │   └── LoadingScreen.tsx   # Animated splash screen
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav with active section detection
│   │   ├── Footer.tsx          # Footer with scroll-to-top
│   │   └── SideDock.tsx        # Floating right-side section nav
│   ├── sections/
│   │   ├── Hero.tsx            # Hero with TypeAnimation terminal card
│   │   ├── About.tsx           # Profile, education, contact
│   │   ├── Experience.tsx      # Timeline accordion
│   │   ├── Skills.tsx          # Progress bars + icon grid + marquee
│   │   ├── Projects.tsx        # Filterable grid + modal
│   │   ├── Services.tsx        # Services + CTA banner
│   │   ├── Testimonials.tsx    # Client testimonials
│   │   └── Contact.tsx         # Contact form
│   └── ui/
│       └── index.tsx           # Reusable UI primitives
├── context/
│   └── ThemeContext.tsx        # Dark/light theme provider
├── data/
│   └── portfolio.ts            # All resume & portfolio data
└── App.tsx                     # Root with cursor, scroll progress
```

---

## 🔌 Backend Integration (Phase 2)

Wire the Contact form to your Node.js + MongoDB backend:

```ts
// In Contact.tsx, replace the setTimeout mock with:
const res = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
```

---

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Vite 8** (build tool)
- **Tailwind CSS 3** (utility-first styling)
- **Framer Motion** (animations)
- **Lucide React** + **React Icons** (icons)
- **React Type Animation** (typewriter effect)
- **React Hot Toast** (notifications)
