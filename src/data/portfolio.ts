export const personalInfo = {
  name: "Vijay Chavan",
  title: "Full Stack Developer",
  tagline: "Building enterprise-grade web applications",
  subtitle: "Angular • React • Spring Boot • Node.js",
  description:
    "Full Stack Developer with 3+ years of experience building enterprise-grade web applications. Strong expertise in system design, scalable architectures, and high-performance solutions. Proven ability to develop robust RESTful APIs, implement secure RBAC systems, and optimize frontend performance.",
  email: "Vijaychavanvc2601@gmail.com",
  phone: "+91-7775860364",
  location: "Pune, India",
  linkedin: "https://linkedin.com/in/vijay-chavan",
  github: "https://github.com/vijay-chavan-26",
  availability: "Open to Freelance & Full-time",
  yearsExp: "3+",
};

export const skills = {
  languages: [
    { name: "JavaScript (ES6+)", level: 95, color: "#F7DF1E" },
    { name: "TypeScript", level: 92, color: "#3178C6" },
    { name: "Java", level: 80, color: "#ED8B00" },
    { name: "HTML5 / CSS3", level: 95, color: "#E34F26" },
    { name: "SQL", level: 78, color: "#4479A1" },
  ],
  frontend: [
    { name: "React.js", level: 94, color: "#149ECA" },
    { name: "Angular", level: 90, color: "#DD0031" },
    { name: "React Native", level: 78, color: "#149ECA" },
    { name: "Redux", level: 88, color: "#764ABC" },
    { name: "Tailwind CSS", level: 92, color: "#06B6D4" },
    { name: "Bootstrap", level: 85, color: "#7952B3" },
  ],
  backend: [
    { name: "Node.js", level: 88, color: "#339933" },
    { name: "Express.js", level: 87, color: "#6B7280" },
    { name: "Spring Boot", level: 85, color: "#6DB33F" },
    { name: "Spring Security", level: 82, color: "#6DB33F" },
    { name: "Microservices", level: 80, color: "#FF6B35" },
    { name: "RESTful APIs", level: 92, color: "#00D9FF" },
    { name: "JWT Auth", level: 88, color: "#FB015B" },
    { name: "Kafka / RabbitMQ", level: 75, color: "#FF6F00" },
    { name: "Redis", level: 76, color: "#DC382D" },
  ],
  databases: [
    { name: "MongoDB", level: 86, color: "#47A248" },
    { name: "PostgreSQL", level: 83, color: "#4169E1" },
    { name: "MySQL", level: 82, color: "#4479A1" },
  ],
  devops: [
    { name: "Docker", level: 78, color: "#2496ED" },
    { name: "Git / GitHub", level: 92, color: "#F05032" },
    { name: "CI/CD", level: 78, color: "#00D9FF" },
    { name: "AWS (S3, CloudFront, Lambda)", level: 76, color: "#FF9900" },
  ],
};

export const techStack = [
  { name: "React.js", icon: "⚛️" },
  { name: "Angular", icon: "🅰️" },
  { name: "TypeScript", icon: "📘" },
  { name: "Node.js", icon: "🟢" },
  { name: "Spring Boot", icon: "🍃" },
  { name: "MongoDB", icon: "🍃" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Redis", icon: "🔴" },
  { name: "Docker", icon: "🐳" },
  { name: "AWS", icon: "☁️" },
  { name: "Kafka", icon: "⚡" },
  { name: "GraphQL", icon: "◉" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "JWT Auth", icon: "🔐" },
];

export const experience = [
  {
    id: 1,
    role: "Software Developer",
    company: "Honeybee Tech Solutions",
    client: "Deployed at Bajaj Life Insurance",
    period: "Oct 2025 – Present",
    location: "Pune, India",
    type: "Full-time",
    current: true,
    highlights: [
      "Engineered Self Service Portal (SSP) — high-traffic enterprise app using Angular and Spring Boot — eliminating manual IT ticket workflows and enabling faster resolution of 12,000+ monthly tickets.",
      "Architected a scalable RBAC system using Spring Security with JWT-based stateless authentication and rate limiting for system stability under high traffic.",
      "Designed two-tier admin hierarchy reducing turnaround time from 3–5 days to near real-time changes.",
      "Developed a comprehensive IT Admin dashboard with optimized data fetching, caching, and real-time tracking.",
      "Engineered end-to-end multi-channel notification system via Netcore for real-time Email, SMS, and OTP alerts.",
      "Optimized backend performance via DB indexing, query optimization, and sharding for high-throughput transactional data.",
      "Revamped UI with AI-assisted design — achieving 70%+ increase in user satisfaction.",
    ],
    stack: ["Angular", "Spring Boot", "Spring Security", "JWT", "Microservices", "PostgreSQL", "Redis"],
  },
  {
    id: 2,
    role: "Frontend Developer",
    company: "Qrlise",
    period: "Dec 2022 – Sept 2025",
    location: "Pune, India",
    type: "Full-time",
    current: false,
    highlights: [
      "Built and maintained full-stack enterprise applications with React.js, Angular, Node.js, TypeScript, and Redux — delivering live inventory tracking, order management, and QR-based workflows.",
      "Implemented RBAC, dynamic dashboards, and optimized Hasura/REST/GraphQL API integrations — reducing average API response time.",
      "Engineered reusable UI component libraries with code-splitting, lazy loading, and memoization — reducing load times by 40% and feature dev time by 30%.",
      "Managed cloud deployments via AWS (S3, CloudFront, Lambda) and CI/CD pipelines; integrated payment gateways.",
    ],
    stack: ["React.js", "Angular", "Node.js", "TypeScript", "Redux", "GraphQL", "Hasura", "AWS", "CI/CD"],
  },
];

export const projects = [
  {
    id: "1",
    title: "Flash Dispatch Management System",
    shortDesc: "Real-time microservices-based dispatch & inventory tracking system with QR scanning, RBAC, and high-performance architecture.",
    description:
      "Designed and developed a real-time microservices-based dispatch and inventory tracking system with QR-based scanning, advanced RBAC, and scalable architecture built from scratch. Leveraged caching and optimized indexing for high performance and low latency. Handles 1000+ QR scans/day with optimized APIs and efficient state management — built to industry-grade, production scale.",
    year: "2026",
    stack: ["Spring Boot", "Spring Security", "React.js", "TypeScript", "JWT", "PostgreSQL", "Redis", "Microservices"],
    category: "Full Stack",
    domains: ["Inventory Management", "Dispatch / Logistics", "RBAC System"],
    highlights: [
      "1000+ QR scans/day with optimized APIs",
      "Advanced RBAC with Spring Security + JWT",
      "Real-time inventory & dispatch tracking, built ground-up",
      "Caching + indexed queries for low latency at scale",
    ],
    featured: true,
    hasPreview: false,
    color: "#00D9FF",
    icon: "📦",
  },
  {
    id: "2",
    title: "Quality Bullion LLP Website",
    shortDesc: "SEO-optimized e-commerce platform with Stripe payments, catalog, and checkout built for production retail.",
    description:
      "Built an SEO-optimized, responsive e-commerce website with full product catalog, Stripe payment integration, image lazy loading, code-splitting, and bundle optimization for high performance scores. A complete e-commerce experience — from storefront to checkout — designed and shipped as an industry-grade retail platform.",
    year: "2024",
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "Stripe API"],
    category: "Full Stack",
    domains: ["E-commerce", "Payments / Checkout", "SEO Platform"],
    highlights: [
      "Full e-commerce storefront + checkout, built from scratch",
      "Stripe payment integration",
      "SEO-optimized with high Lighthouse scores",
      "Image lazy loading + code splitting",
    ],
    featured: true,
    hasPreview: true,
    previewUrl: "https://qualitybullion.com",
    color: "#FFD700",
    icon: "💎",
  },
  {
    id: "3",
    title: "Shetkari Mitra – AgriTech Platform",
    shortDesc: "Full-stack agri-tech marketplace and rental order management system for farmers, built end-to-end.",
    description:
      "Developed a full-stack agri-tech marketplace enabling equipment rental between farmers and partners. Complete authentication system, booking engine, order management, and marketplace features designed and built from the ground up with a modern React and Node.js stack — a real-world, industry-style marketplace and order management system.",
    year: "2023",
    stack: ["React.js", "TypeScript", "Redux", "Node.js", "MongoDB", "Tailwind CSS"],
    category: "Full Stack",
    domains: ["Marketplace", "Order Management", "Booking System"],
    highlights: [
      "Farmer-to-farmer rental marketplace, built from scratch",
      "JWT authentication & authorization",
      "Booking and order management system",
      "Redux-driven state management at scale",
    ],
    featured: true,
    hasPreview: false,
    color: "#00FF88",
    icon: "🌾",
  },
  {
    id: "4",
    title: "Self Service Portal (SSP)",
    shortDesc: "Enterprise IT-helpdesk & two-tier admin portal with advanced RBAC, serving 12,000+ monthly tickets at Bajaj Life Insurance.",
    description:
      "A high-traffic, enterprise-grade IT Service Management (ITSM) portal designed with scalable architecture patterns and low-latency APIs at Bajaj Life Insurance. Eliminated manual IT ticket workflows and enabled faster resolution of 12,000+ monthly tickets with a real-time admin dashboard. Includes a two-tier admin hierarchy with advanced, granular RBAC/PBAC-style permission control — designed as a large, scalable enterprise system.",
    year: "2025",
    stack: ["Angular", "Spring Boot", "Spring Security", "JWT", "PostgreSQL", "Microservices"],
    category: "Enterprise",
    domains: ["HR / IT Helpdesk", "Admin & CMS Dashboard", "Advanced RBAC/PBAC"],
    highlights: [
      "12,000+ monthly tickets handled at enterprise scale",
      "Advanced RBAC/PBAC with granular, two-tier permissions",
      "70%+ increase in user satisfaction",
      "Real-time admin dashboard & large-scale system design",
    ],
    featured: false,
    hasPreview: false,
    color: "#7C3AED",
    icon: "🏢",
  },
];

/* Capability domains — the categories of systems/modules built or
   architected across projects and enterprise work. Shown as a
   capability strip on the Projects section so the breadth of
   industry-grade system types is immediately visible. */
export const systemDomains = [
  { label: "E-commerce / Shopify-style Storefronts", icon: "🛒" },
  { label: "CMS & Admin Dashboards",                  icon: "🧩" },
  { label: "Purchase Requisition (PR) Systems",        icon: "📝" },
  { label: "Purchase Order Management",                icon: "📑" },
  { label: "Inventory Management",                     icon: "📦" },
  { label: "HR / IT Helpdesk Management",               icon: "🧑‍💼" },
  { label: "Advanced RBAC / PBAC",                      icon: "🔐" },
  { label: "Large-Scale System Design",                 icon: "🏗️" },
  { label: "Dispatch & Logistics Tracking",             icon: "🚚" },
  { label: "Marketplace & Booking Engines",             icon: "🛍️" },
  { label: "Payments & Checkout",                       icon: "💳" },
  { label: "Ground-Up Industry-Grade Builds",           icon: "⚙️" },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Institute of Management and Career Courses (IMCC)",
    location: "Pune, India",
    period: "Aug 2023 – April 2025",
    icon: "🎓",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Brihan Maharashtra College of Commerce",
    location: "Pune, India",
    period: "Aug 2020 – April 2023",
    icon: "📚",
  },
];

export const stats = [
  { value: "3+", label: "Years Experience", icon: "⚡" },
  { value: "12K+", label: "Monthly Tickets Handled", icon: "🎯" },
  { value: "40%", label: "Load Time Reduction", icon: "🚀" },
  { value: "70%+", label: "User Satisfaction Boost", icon: "📈" },
];

export const services = [
  {
    title: "Full Stack Development",
    icon: "🔧",
    description:
      "End-to-end web application development using React, Angular, Node.js, Spring Boot with scalable architecture patterns.",
    stack: ["React.js", "Angular", "Node.js", "Spring Boot"],
    color: "#00D9FF",
  },
  {
    title: "Frontend Engineering",
    icon: "🎨",
    description:
      "Pixel-perfect, highly performant UIs with React/Angular, state management, animations, and 40%+ load time optimization.",
    stack: ["React.js", "TypeScript", "Redux", "Tailwind CSS"],
    color: "#00FF88",
  },
  {
    title: "Backend & API Design",
    icon: "⚙️",
    description:
      "Robust RESTful APIs, microservices architecture, JWT authentication, RBAC systems, and performance-optimized databases.",
    stack: ["Node.js", "Spring Boot", "PostgreSQL", "MongoDB"],
    color: "#7C3AED",
  },
  {
    title: "System Design",
    icon: "🏗️",
    description:
      "Scalable distributed systems, event-driven architecture using Kafka/RabbitMQ, caching with Redis, and cloud deployments.",
    stack: ["Microservices", "Kafka", "Redis", "AWS"],
    color: "#FF6B35",
  },
];
