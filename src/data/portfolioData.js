// ============================================================================
//  PORTFOLIO CONTENT — single source of truth
//  Edit values in THIS file only. No UI/component file needs to change.
//  (Icons are referenced by name; see src/data/icons.js for allowed names.)
// ============================================================================

export const personalInfo = {
  name: "Muhammad Umer Akmal",
  title: "Agentic AI Engineer & Full-Stack Developer",
  location: "Karachi, Sindh, Pakistan",
  email: "umeraura99@gmail.com",
  linkedin: "www.linkedin.com/in/umar-backend-engineer",
  github: "https://github.com/Muhammadumerakmal",
  resumeUrl: "/Muhammad-Umer-Akmal-Resume.pdf",
  resumeLabel: "Résumé",
  tagline: "Building AI products that survive beyond the demo stage.",
  description:
    "I build scalable backend systems and integrate AI into products made for production — not just demos. My stack spans Node.js, Express, FastAPI, MongoDB, PostgreSQL, and modern LLM and agentic-AI workflows.",
};

// ---- Hero section --------------------------------------------------------
export const hero = {
  badge: "Available for Work",
  // One honest line about current focus, surfaced in the hero status card.
  currentlyBuilding: "an interactive Physical AI & Humanoid Robotics book",
  // IANA timezone used for the live local-time clock in the status card.
  timezone: "Asia/Karachi",
  timezoneLabel: "Karachi",
  // Rotating job titles typed out under the name (edit freely):
  roles: [
    "Agentic AI Engineer",
    "Backend Developer",
    "Full-Stack Engineer",
    "AI Automation Builder",
  ],
  // The large right-side headline, one array item per line:
  headlineLines: ["Building AI products", "that survive beyond", "the demo stage."],
  // The line index that gets the primary/glow color (0-based):
  headlineAccentLine: 1,
  buttons: [
    { label: "View Projects", href: "#projects", variant: "primary" },
    { label: "Contact Me", href: "#contact", variant: "secondary" },
  ],
  // Hero carousel slides (reference-style product hero). Each slide swaps the
  // display headline, subline, oversized background word, and corner tags.
  slides: [
    {
      lines: ["Beyond", "the demo"],
      sub: "Production-grade AI & backend systems",
      word: "Engineer",
      tagLeft: "Agentic AI",
      tagRight: "Full-Stack",
    },
    {
      lines: ["Built to", "scale"],
      sub: "APIs that stay fast under real traffic",
      word: "Architect",
      tagLeft: "Node & FastAPI",
      tagRight: "Cloud",
    },
    {
      lines: ["AI that", "ships"],
      sub: "LLM agents wired into real workflows",
      word: "Builder",
      tagLeft: "LLM Agents",
      tagRight: "Production",
    },
  ],
  // Segmented capability bar across the bottom of the hero.
  capabilities: [
    { icon: "Server", title: "Backend Systems", detail: "Node & FastAPI" },
    { icon: "Bot", title: "Agentic AI", detail: "LLM workflows" },
    { icon: "Layers", title: "Full-Stack", detail: "React & Next.js" },
    { icon: "Workflow", title: "DevOps", detail: "Docker & CI/CD" },
  ],
};

// ---- About section -------------------------------------------------------
export const aboutContent = {
  title: "About",
  titleAccent: "Me",
  mainText: "Most AI projects don't fail because the idea was bad.",
  subText: "They fail when it's time to move beyond the demo.",
  description:
    "I specialize in scalable backend systems and production-grade AI integrations. I help founders and teams get past the point where most AI products stall — the demo — by designing architectures that stay fast, reliable, and maintainable as real users arrive.",
  coreTechLabel: "Core Technologies",
  highlights: [
    "Node.js",
    "FastAPI",
    "MERN Stack",
    "OpenAI APIs",
    "Docker",
    "AI Automation",
    "RAG Systems",
  ],
  // Grounded in the resume PDF (public/Muhammad-Umer-Akmal-Resume.pdf).
  // Update here if your real figures change.
  stats: [
    { number: "2", label: "Roles" },
    { number: "2+", label: "Years Experience" },
    { number: "13+", label: "Projects Showcased" },
    { number: "7", label: "Credentials" },
  ],
  features: [
    {
      title: "Backend Architecture",
      description:
        "Scalable systems with Node.js, FastAPI, and microservices patterns.",
      icon: "Zap",
      color: "text-yellow-600 dark:text-yellow-400",
    },
    {
      title: "AI Integration",
      description:
        "Advanced AI features with OpenAI, RAG systems, and automation workflows.",
      icon: "Bot",
      color: "text-primary",
    },
    {
      title: "Full Stack Development",
      description:
        "End-to-end solutions with MERN stack, modern UI, and production deployment.",
      icon: "Rocket",
      color: "text-blue-600 dark:text-blue-400",
    },
  ],
};

// ---- Services section ----------------------------------------------------
export const servicesMeta = {
  badge: "What I Do",
  title: "How I Can",
  titleAccent: "Help",
  subtitle:
    "I help founders and teams turn ideas into production-ready products — backends that scale, AI that ships, and interfaces that convert.",
};

export const services = [
  {
    title: "Scalable Backend Development",
    description:
      "APIs and services built to stay fast and reliable under real traffic — Node.js, Express, and FastAPI with clean, maintainable architecture.",
    icon: "Server",
  },
  {
    title: "Agentic AI & LLM Integration",
    description:
      "Production AI features that go beyond the demo — OpenAI Agents SDK, LLM integration, RAG, and automation wired into real workflows.",
    icon: "Bot",
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "End-to-end products with Next.js, React, and TypeScript — responsive, accessible, SEO-ready interfaces backed by solid data models.",
    icon: "Layers",
  },
  {
    title: "APIs, DevOps & Deployment",
    description:
      "REST API design with auth, rate limiting, and pagination — containerised with Docker and shipped via CI/CD for zero-downtime releases.",
    icon: "Workflow",
  },
];

// ---- Experience section --------------------------------------------------
export const experiences = [
  {
    id: 1,
    company: "Saylani – Naya Nazimabad IT Park",
    role: "Agentic AI Engineer Intern",
    description:
      "Interning at Saylani's Naya Nazimabad IT Park, where I am building agentic AI systems and LLM-powered applications, integrating external tools and APIs, and developing reliable multi-step AI workflows.",
    period: "Present",
    featured: true,
    highlights: [
      "Agentic AI systems and multi-step AI workflows",
      "LLM-powered application development",
      "External tool and API integrations",
      "Python, OpenAI Agents SDK, and workflow automation",
    ],
  },
  {
    id: 2,
    company: "Independent / Freelance",
    role: "Full-Stack Developer (Self-Directed)",
    description:
      "Designing and shipping production-ready web apps with Next.js, TypeScript, React, and Python backends — integrating the OpenAI Agents SDK for autonomous multi-step AI, containerising with Docker, and building REST APIs with auth, rate limiting, and pagination.",
    period: "2023 - Present",
    highlights: [
      "Production web apps in Next.js, React & TypeScript",
      "OpenAI Agents SDK for multi-step autonomous AI",
      "Dockerised REST APIs with auth & rate limiting",
    ],
  },
];

// ---- Education section ---------------------------------------------------
export const education = [
  {
    id: 1,
    institution: "freeCodeCamp",
    field: "Web Development Certifications",
    year: "Completed Feb 2025",
    type: "certification",
  },
  {
    id: 2,
    institution: "Board of Secondary Education, Karachi",
    year: "2023 - 2025",
    field: "Biology (Secondary Education)",
    type: "secondary",
  },
  {
    id: 3,
    institution: "SMIT (Saylani Mass I.T Training)",
    field: "Full-Stack Web Development",
    year: "Completed",
    type: "training",
  },
];

export const certifications = [
  { name: "Content Networking Specialist", issuer: "Cisco" },
  { name: "Modern Web & App Development with AI", issuer: "GIAIC" },
  { name: "AI Education Program", issuer: "Anthropic" },
  { name: "Coding Night Hackathon", issuer: "GIAIC" },
  {
    name: "AI capabilities and limitations",
    issuer: "Claude Academy",
    description: "Builds a practical mental model of language model behavior, including prediction, knowledge, working memory, steerability, and context limits.",
    detail: "13 lessons · 3.5 hours",
    issued: "December 7, 2026",
    courseUrl: "https://academy.claude.com/courses/ai-capabilities-and-limitations",
    image: "/certificates/claude-ai-capabilities.png",
    credentialUrl: "https://academy.claude.com/verify/9309f8fc77a91ed517e318a8bca048be",
  },
  {
    name: "AI Fluency: Framework and foundations",
    issuer: "Claude Academy",
    description: "Introduces the 4D framework for effective, efficient, ethical, and safe collaboration with AI: Delegation, Description, Discernment, and Diligence.",
    detail: "14 lessons · 4 hours",
    issued: "December 7, 2026",
    courseUrl: "https://academy.claude.com/courses/ai-fluency-framework-foundations",
    image: "/certificates/claude-ai-fluency.png",
    credentialUrl: "https://academy.claude.com/verify/28d2736571fe821cbb8c5ffa0df7f1",
  },
  {
    name: "SuperComp 2026 — Agentic AI",
    issuer: "Bahria University Computing & Innovative Society",
    description: "Participated in an Agentic AI track focused on building a tool-using support agent for a simulated online store.",
    issued: "December 4, 2026",
    detail: "Participation certificate · Karachi · November 30, 2026",
    courseUrl: "https://supercomp.bucis.org/tracks/agentic-ai",
    image: "/certificates/supercomp-agentic-ai-2026.png",
    credentialUrl: "https://participant-supercomp.bucis.org/verify/SC26-ZVTS-8TCS",
  },
];

export const languages = [
  { name: "English", level: "Professional Working", proficiency: 90 },
  { name: "Urdu", level: "Full Professional", proficiency: 100 },
];

// ---- Testimonials --------------------------------------------------------
// Real quotes only — until genuine quotes exist the section shows a truthful
// "request a recommendation" call-to-action instead of fabricated social proof.
// Add entries in this shape:
//   { quote: "…", name: "Full Name", role: "Their role", company: "Org" }
// (company is optional). Paste 1–3 genuine quotes from a mentor / client.
export const testimonials = [];

// Shown by the Testimonials section while `testimonials` is empty.
export const testimonialsCta = {
  badge: "Kind Words",
  title: "What People",
  titleAccent: "Say",
  heading: "Recommendations, straight from the source",
  body:
    "I'd rather show real words than invent them. If we've worked together, a short LinkedIn recommendation means a lot — and if you're evaluating me, my recommendations there are the honest place to look.",
  primaryLabel: "Request a recommendation",
  primaryHref:
    "https://www.linkedin.com/in/umar-backend-engineer/details/recommendations/",
  secondaryLabel: "See LinkedIn profile",
  secondaryHref: "https://www.linkedin.com/in/umar-backend-engineer",
};

// ---- FAQ -----------------------------------------------------------------
export const faqMeta = {
  badge: "Good to Know",
  title: "Frequently Asked",
  titleAccent: "Questions",
  subtitle:
    "The things people usually want to know before reaching out — straight answers, no fluff.",
};

export const faqs = [
  {
    q: "What kind of work do you take on?",
    a: "Backend and AI-integration work most of all — scalable APIs, agentic/LLM features wired into real products, and full-stack builds when a project needs the whole thing. I'm open to full-time roles, freelance projects, and technical consulting.",
  },
  {
    q: "What's your core stack?",
    a: "Node.js, Express, and FastAPI on the backend; React, Next.js, TypeScript, and Tailwind on the frontend; MongoDB and PostgreSQL for data; and the OpenAI Agents SDK, LLM integration, and RAG for AI features. Everything ships containerised with Docker.",
  },
  {
    q: "Where are you based, and does timezone matter?",
    a: "I'm in Karachi, Pakistan (PKT, UTC+5). I work asynchronously and overlap comfortably with most European and Asian teams, and part of the US day — so timezone is rarely a blocker.",
  },
  {
    q: "How do you approach a new project?",
    a: "I start from the real problem and the production constraints, not the demo. That means a clear data model, a disciplined architecture, and AI features that stay useful and resilient (graceful fallbacks, not a gimmick that breaks without an API key).",
  },
  {
    q: "How can we start working together?",
    a: "Use the contact form below or email me directly. Tell me the problem you're solving and roughly where it stands — I'll come back with how I'd approach it and a realistic sense of scope and timeline.",
  },
];

// ---- Skills section ------------------------------------------------------
export const skills = {
  backend: ["Node.js", "Express.js", "FastAPI", "REST APIs", "Socket.io"],
  frontend: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
  ai: ["OpenAI API", "LLM Integration", "RAG", "AI Automation", "Prompt Engineering"],
  database: ["MongoDB", "PostgreSQL"],
  devops: ["Docker", "Git", "GitHub"],
};

// ---- Projects section ----------------------------------------------------
// Real repos from github.com/Muhammadumerakmal. Descriptions are inferred
// from repo names/languages — refine the wording as you like. Leave `demo`
// as an empty string ("") for projects with no live demo (the Live Demo
// link is hidden automatically).
export const projectsMeta = {
  badge: "Featured Work",
  title: "Selected",
  titleAccent: "Projects",
  subtitle:
    "Production-ready applications showcasing AI integration, scalable architecture, and modern web technologies",
  viewAllUrl: "https://github.com/Muhammadumerakmal",
  viewAllLabel: "View All Projects on GitHub",
};

export const projects = [
  {
    id: 1,
    title: "Umer Akmal Kitchen",
    description:
      "An AI-powered restaurant ordering platform — a conversational order assistant that takes orders in natural language, plus table reservations and delivery tracking in one modern interface. Live on Vercel.",
    tech: ["React", "AI Assistant", "Tailwind CSS", "Vercel"],
    github: "https://github.com/Muhammadumerakmal/resturant",
    demo: "https://resturant-frontend-alpha.vercel.app/",
    image: "/projects/restaurant.png",
    category: "AI",
    featured: false,
    // ---- CASE STUDY (optional) ----------------------------------------
    // Adding a `caseStudy` object makes a "Read case study" button appear on
    // the card, opening a modal. Edit the copy below with your real story.
    // The `metrics` are qualitative feature badges by default — replace them
    // with real numbers (e.g. "< 2s", "40% faster") ONLY if you can back them.
    caseStudy: {
      role: "Solo build — design, frontend, and AI integration",
      timeline: "2025",
      problem:
        "Traditional online food ordering makes customers hunt through menus, filters, and multi-step forms. I wanted to prove that an AI assistant could take an order the way a person naturally speaks — 'a large pepperoni and two cokes, delivered' — while still handling the real operational pieces a restaurant needs.",
      build:
        "I built a React + Tailwind ordering interface with a conversational assistant that parses natural-language orders into structured cart items, alongside a table-reservation flow and delivery tracking in one cohesive UI. The focus was keeping the AI genuinely useful — grounded in the actual menu — rather than a demo gimmick, and shipping it live on Vercel.",
      outcome:
        "A working, deployed product where a first-time visitor can place a full order by typing or talking to the assistant, reserve a table, and track delivery — no account or menu-scrolling required. It's the clearest end-to-end example of my 'AI beyond the demo' approach.",
      metrics: [
        { label: "Ordering", value: "Natural language" },
        { label: "Reservations", value: "Built in" },
        { label: "Delivery", value: "Live tracking" },
        { label: "Status", value: "Deployed" },
      ],
    },
  },
  {
    id: 7,
    title: "Physical AI & Humanoid Robotics",
    description:
      "A first-edition technical book and interactive learning platform — a practical engineering guide to physical AI and humanoid robots, with full-text search, a glossary, and an in-browser lab where you command a working 3D humanoid in natural language. Live on Vercel.",
    tech: ["Docusaurus", "React", "3D / WebGL", "AI Assistant", "Vercel"],
    github: "https://github.com/Muhammadumerakmal/physical-ai-humanoid-robotics",
    demo: "https://physical-ai-humanoid-robotics-five-iota.vercel.app/",
    image: "/projects/physical-ai-robotics.jpg",
    category: "AI",
    featured: true,
    caseStudy: {
      role: "Solo build — content, platform, and AI integration",
      timeline: "2026",
      problem:
        "Most robotics learning material is either dense academic theory or shallow tutorials, with nothing in between for software engineers moving into embodied AI. I wanted a single resource that teaches Physical AI from first principles and lets you actually try the ideas, not just read about them.",
      build:
        "I built an open-source technical book on a Docusaurus + React platform covering ROS 2, Isaac Sim, VLA models and reinforcement learning — with full-text search, quizzes, and an in-browser Robot Lab where you command a 3D humanoid in natural language. An AI tutor and the lab planner call an LLM, but degrade gracefully to an offline keyword planner when no API key is present, so the site always works. CI type-checks and builds on every push and fails on broken links, and the whole book exports to a single PDF.",
      outcome:
        "A living, deployed learning platform that turns a passive textbook into something interactive — read a concept, quiz yourself, then drive a humanoid to see it in action. It's my most ambitious project and the clearest proof of shipping real, resilient AI features end to end.",
      metrics: [
        { label: "Format", value: "Book + labs" },
        { label: "Robot Lab", value: "3D + NL" },
        { label: "AI tutor", value: "Offline fallback" },
        { label: "Pipeline", value: "CI + PDF" },
      ],
    },
  },
  {
    id: 2,
    title: "AI Clinic",
    description:
      "An AI-assisted clinic management platform built with a spec-driven workflow — intelligent appointment scheduling, patient records, and AI diagnostics in a clean, responsive UI. Live on Vercel.",
    tech: ["TypeScript", "Express", "MongoDB", "OpenAI", "Qdrant"],
    github: "https://github.com/Muhammadumerakmal/ai-clininc-sdd",
    demo: "https://ai-clininc-sdd-ten.vercel.app",
    image: "/projects/ai-clinic.png",
    category: "AI",
    featured: false,
    caseStudy: {
      role: "Solo full-stack build — API, data model, and AI",
      timeline: "2026",
      problem:
        "Clinics juggle patients, appointments, prescriptions, lab orders, pharmacy, and billing across disconnected tools. I wanted to prove I could design one coherent backend that ties all of it together — with AI assisting clinicians rather than bolted on as a gimmick — using a spec-driven workflow so the architecture stayed disciplined.",
      build:
        "I built a modular-monolith backend in TypeScript (strict) on Express 5 and MongoDB: 13 feature modules and 19 data models covering the full clinic workflow, with JWT + Google OAuth auth, role-based access control, audit logging, and rate limiting. AI features (symptom analysis, diagnosis suggestions, prescription drafts) run on OpenAI GPT-4o-mini, with Qdrant powering semantic search and BullMQ/Redis handling background jobs. Every endpoint returns a consistent response envelope, and the suite is tested with Vitest + Supertest.",
      outcome:
        "A production-shaped healthcare backend where authentication, RBAC, and AI assistance all fit one clean module structure — the strongest example of my 'scalable backend + real AI integration' focus, and a template I can extend to other domains.",
      metrics: [
        { label: "Modules", value: "13" },
        { label: "Data models", value: "19" },
        { label: "Auth", value: "JWT + OAuth" },
        { label: "AI search", value: "Qdrant RAG" },
      ],
    },
  },
  {
    id: 5,
    title: "Project Camp",
    description:
      "An AI-enabled project management platform — project workspaces, tasks and subtasks, shared notes, team collaboration, and analytics, with an AI copilot that suggests tasks, flags risks, and balances workload. Full-stack build with a separate Express API and a TypeScript frontend, both live on Vercel.",
    tech: ["Next.js", "TypeScript", "Express", "Node.js", "AI Copilot"],
    github: "https://github.com/Muhammadumerakmal/coreed-arch-frontend",
    demo: "https://coreed-arch-frontend.vercel.app",
    image: "/projects/project-camp.jpg",
    category: "Full-Stack",
    featured: false,
  },
  {
    id: 8,
    title: "Multi-Agent AI Orchestration",
    description:
      "A SaaS platform for orchestrating multiple AI agents that work together on a task — with account registration, sign-in, and a clean dashboard to coordinate agent runs. Built on a modern TypeScript stack and deployed on Vercel.",
    tech: ["TypeScript", "React", "Agentic AI", "Vercel"],
    github: "https://github.com/Muhammadumerakmal/ai-soft",
    demo: "https://ai-soft-frontend.vercel.app",
    image: "/projects/ai-orchestration.jpg",
    category: "AI",
    featured: false,
  },
  {
    id: 3,
    title: "HelpHub AI",
    description:
      "A community-powered support platform — AI help requests, leaderboards, and trust scores — built for the Coding Night showcase and shipped end to end with a modern TypeScript stack.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    github: "https://github.com/Muhammadumerakmal/coding-night-final-umer-web-dev",
    demo: "https://coding-night-final-umer-web-dev.vercel.app",
    image: "/projects/coding-night.png",
    category: "Full-Stack",
    featured: false,
  },
  {
    id: 9,
    title: "HCM Lite",
    description:
      "AI-assisted Human Capital Management for Admin, HR and Employees — a full-stack Next.js app with a REST API, Prisma + PostgreSQL, JWT auth, and an OpenAI Agents SDK assistant that uses tool calling. Live on Vercel.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "OpenAI Agents SDK"],
    github: "https://github.com/Muhammadumerakmal/ai-hack-smit",
    demo: "https://ai-hack-smit.vercel.app",
    image: "/projects/hcm.png",
    category: "AI",
    featured: false,
  },
  {
    id: 10,
    title: "MEE Coaching Center Management",
    description:
      "A coaching-center management system for students, batches, attendance, fees, payments, receipts and reports — Next.js App Router on Supabase, with access enforced by server-side checks and PostgreSQL row-level security.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL RLS"],
    github: "https://github.com/Muhammadumerakmal/mee-english-center-ams-physical",
    demo: "https://mee-english-center-ams-physical.vercel.app",
    image: "/projects/mee.png",
    category: "Full-Stack",
    featured: false,
  },
  {
    id: 11,
    title: "ShiftFlow",
    description:
      "A shift-management platform built as an npm-workspaces monorepo — an Express API on Neon Postgres with a Next.js + Tailwind frontend.",
    tech: ["Next.js", "Express", "Neon Postgres", "Monorepo"],
    github: "https://github.com/Muhammadumerakmal/shiftflow",
    demo: "https://shiftflow-frontend-ten.vercel.app",
    image: "/projects/shiftflow.png",
    category: "Full-Stack",
    featured: false,
  },
  {
    id: 12,
    title: "TwinOS",
    description:
      "A consent-based digital twin that learns how you make decisions, then measurably predicts, explains and stress-tests them — every prediction is scored against a \"stranger\" baseline. Built for a team hackathon; runs in demo mode with no API keys.",
    tech: ["Next.js", "TypeScript", "LLM", "Hackathon"],
    github: "https://github.com/Muhammadumerakmal/rocketathon-kys-ai-clone-captain-umer",
    demo: "",
    image: "",
    category: "AI",
    featured: false,
  },
  {
    id: 13,
    title: "Shop Desk",
    description:
      "A spec-driven customer desk for a small shop, built on the OpenAI Agents SDK with a Chainlit UI — cost-aware by design: cached price answers, input guardrails, typed orders, and human hand-off for stuck conversations.",
    tech: ["Python", "OpenAI Agents SDK", "Chainlit", "Guardrails"],
    github: "https://github.com/Muhammadumerakmal/shop-desk-project",
    demo: "",
    image: "",
    category: "AI",
    featured: false,
  },
  {
    id: 14,
    title: "Student Mentor AI Agent",
    description:
      "A bilingual study companion with an AI mentor, calculator, quiz, planner, and progress tracking. Ask study questions in English or Roman Urdu.",
    tech: ["Python", "Streamlit", "AI Agent", "Education"],
    github: "https://github.com/Muhammadumerakmal/student-mentor-ai-agent",
    demo: "https://muhammadumerakmal-student-mentor-ai-agent-app-x5wkmw.streamlit.app/",
    image: "/projects/student-mentor-ai.png",
    category: "AI",
    featured: false,
  },
  {
    id: 4,
    title: "OpenAI Agents SDK Suite",
    description:
      "A collection of agentic AI systems built on the OpenAI Agents SDK — tool-using agents, multi-step workflows, and LLM orchestration in Python.",
    tech: ["Python", "OpenAI Agents SDK", "LLM", "Agentic AI"],
    github: "https://github.com/Muhammadumerakmal/openai-agents-sdk-all-work",
    demo: "",
    category: "AI",
    featured: false,
  },
  {
    id: 6,
    title: "CoreEd Backend",
    description:
      "A scalable backend for an online education platform — REST APIs, authentication, and data models built on Node.js and Express.",
    tech: ["Node.js", "Express", "MongoDB", "REST API"],
    github: "https://github.com/Muhammadumerakmal/coreed-backend-latest",
    demo: "",
    category: "Backend",
    featured: false,
  },
].sort((a, b) => {
  // Lead with the most complete, distinctive work in the project grid.
  const order = [7, 2, 1, 5, 9, 14, 8, 10, 11, 3, 13, 12, 4, 6];
  return order.indexOf(a.id) - order.indexOf(b.id);
});

// ---- Contact section -----------------------------------------------------
export const contactMeta = {
  // Paste your Formspree form ID to enable real in-page sending. Create a
  // free form at https://formspree.io — the ID is the part after "/f/" in
  // your endpoint (e.g. "xldabcde"). Leave "" to show a direct-contact
  // notice instead of sending.
  formspreeId: "xjgnjvzz",
  badge: "Get In Touch",
  title: "Let's Work",
  titleAccent: "Together",
  subtitle:
    "Have a project in mind? Let's discuss how we can bring your ideas to life with scalable technology and AI-powered solutions.",
  availableFor: [
    "Full-time opportunities",
    "Freelance projects",
    "Technical consulting",
    "AI integration projects",
    "Backend architecture",
  ],
};

// ---- Footer --------------------------------------------------------------
export const footerContent = {
  brandAccent: "Umer",
  brandRest: "Akmal",
  tagline:
    "Building scalable systems and AI-powered applications that make a difference.",
  bottomNote: "Designed & Developed with passion",
  // Social links shown in the footer. `icon` must be a name from icons.js.
  socials: [
    { icon: "Mail", label: "Email", href: "mailto:umeraura99@gmail.com" },
    {
      icon: "Link2",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/umar-backend-engineer",
    },
    {
      icon: "FolderGit2",
      label: "GitHub",
      href: "https://github.com/Muhammadumerakmal",
    },
  ],
};

// ---- Navigation ----------------------------------------------------------
export const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];
