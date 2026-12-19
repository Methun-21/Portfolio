export type ProjectCategory = "All" | "ML & AI" | "Systems" | "iOS" | "Full-Stack";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  accent: "amber" | "teal" | "sky";
  badge: string;
  summary: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  accent: "amber" | "teal";
  summary: string;
  tags: string[];
}

export const PROFILE = {
  name: "Methunraj A",
  monogram: "METHUNRAJ.A",
  email: "methunraja7393@gmail.com",
  location: "Karur, India",
  university: "SRM Institute of Science & Technology",
  degree: "B.Tech CSE (Honors: Quantum Computing)",
  cgpa: "9.54",
  primaryLang: "Python",
  github: "https://github.com/Methun-21",
  linkedin: "https://www.linkedin.com/in/methunraj-a-6a5aa932a/",
  resume: "/resume.pdf",
};

export const HERO_METRICS = [
  { value: "9.54", label: "CGPA / 10", tone: "amber" as const },
  { value: "'26", label: "Apple SSC Winner", tone: "amber" as const },
  { value: "Python", label: "Primary Stack", tone: "teal" as const },
  { value: "8+", label: "Shipped Projects", tone: "teal" as const },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "the-last-spark",
    index: "01",
    title: "The Last Spark",
    tagline: "Apple Swift Student Challenge 2026 Winner",
    category: "iOS",
    accent: "amber",
    badge: "APPLE SSC '26 WINNER",
    summary:
      "A sci-fi arcade dodge game built purely with SwiftUI for iPhone and iPad. Combines a narrative Story Mode with high-score Endless Mode, custom physics loops, Core Haptics, and spatial audio.",
    highlights: [
      "Awarded winner in the Apple Swift Student Challenge 2026.",
      "Clean MVVM architecture with modular ViewModels for collision and dynamic obstacle spawning.",
      "Built-in progression system with Memory Shards, unlockable themes, and universal portrait/landscape support.",
    ],
    tech: ["Swift 5.9", "SwiftUI", "iOS 17+", "Core Haptics", "MVVM"],
    github: "https://github.com/Methun-21/The_Last_spark",
    featured: true,
  },
  {
    id: "airqi",
    index: "02",
    title: "AirQI (AIRAWARE)",
    tagline: "Probabilistic PM2.5 Forecasting & Eco-Routing",
    category: "ML & AI",
    accent: "teal",
    badge: "MAE 17.73 · R² 0.929",
    summary:
      "Spatiotemporal air-quality intelligence engine evaluated across 28,529 real-world Delhi station records using Leave-One-Station-Out CV, quantile regression intervals, and automated GitHub Actions CI/CT.",
    highlights: [
      "Validated with 10-station LOSO-CV achieving MAE 17.73 µg/m³ and R² 0.929.",
      "Pinball quantile LightGBM (P10–P90) delivers calibrated 80% uncertainty intervals.",
      "Includes Flask API, Leaflet.js map UI, 16 automated Pytest tests, and accompanying IEEE paper.",
    ],
    tech: ["Python", "LightGBM", "Flask", "SQLite", "Pytest", "GitHub Actions"],
    github: "https://github.com/Methun-21/AirQI",
  },
  {
    id: "job-scheduler",
    index: "03",
    title: "Distributed Job Scheduler",
    tagline: "Zero-Duplicate Queue & DAG Workflow Engine",
    category: "Systems",
    accent: "amber",
    badge: "POSTGRES SKIP LOCKED",
    summary:
      "Production-inspired background job scheduling platform using PostgreSQL as a transactional queue store with advisory locks, atomic worker claiming, and a real-time monitoring dashboard.",
    highlights: [
      "Atomic job claiming with SELECT FOR UPDATE SKIP LOCKED eliminates duplicate execution under concurrency.",
      "Enforces queue-level max_concurrency via transaction-scoped PostgreSQL advisory locks.",
      "Supports multi-parent DAG workflows with DFS cycle detection, recurring cron templates, and audit logs.",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "React", "WebSockets"],
    github: "https://github.com/Methun-21/JobScheduler",
  },
  {
    id: "fedcausalfreshnet",
    index: "04",
    title: "FedCausalFreshNet",
    tagline: "Federated Learning × Causal Shelf-Life AI",
    category: "ML & AI",
    accent: "teal",
    badge: "FLOWER + DOWHY",
    summary:
      "Collaborative smart-storage AI system applying federated learning and causal inference so raw device imagery never leaves the edge while delivering actionable freshness recommendations.",
    highlights: [
      "Trains distributed models across nodes with PyTorch and Flower for privacy preservation.",
      "Uses DoWhy causal inference to isolate temperature, humidity, and airflow effects.",
      "Served via a FastAPI backend paired with a live interactive web demo.",
    ],
    tech: ["Python", "PyTorch", "Flower", "DoWhy", "FastAPI"],
    github: "https://github.com/Sachinrameshvd/FedCausalFreshNet",
    live: "https://fcfn-tctk.vercel.app",
  },
  {
    id: "skill-gap",
    index: "05",
    title: "AI Skill Gap Analyzer",
    tagline: "Resume Intelligence & Semantic Matching",
    category: "ML & AI",
    accent: "amber",
    badge: "INFOSYS INTERNSHIP",
    summary:
      "End-to-end NLP application engineered during the Infosys Springboard virtual internship to parse PDF/DOCX resumes, extract skills with spaCy NER, and score job alignment using Sentence-BERT.",
    highlights: [
      "Multi-format parsing for PDF, DOCX, and text resumes alongside job descriptions.",
      "Combines custom skill dictionaries, POS tagging, and Sentence-BERT cosine similarity.",
      "Interactive dark-theme Streamlit & Plotly dashboard with similarity matrices and gap reports.",
    ],
    tech: ["Python", "spaCy", "Sentence-BERT", "Streamlit", "Plotly"],
    github: "https://github.com/Methun-21/Skill_gap",
  },
  {
    id: "enterprise-analytics",
    index: "06",
    title: "Smart Enterprise Analytics",
    tagline: "Multi-Agent Plain-English SQL Assistant",
    category: "Full-Stack",
    accent: "sky",
    badge: "MULTI-AGENT AI",
    summary:
      "Autonomous business intelligence platform where users ask questions in plain English and coordinated AI agents parse intent, validate query safety, run SQL, and render interactive charts.",
    highlights: [
      "Safety guardrails block destructive DROP/DELETE SQL injection attempts before execution.",
      "Self-healing agent loop retries malformed queries and picks optimal visualizations.",
      "Decoupled database layer supporting local SQLite and Snowflake warehouse swap-in.",
    ],
    tech: ["Python", "FastAPI", "React", "TypeScript", "Gemini API"],
    github: "https://github.com/Methun-21/buisness_analytics",
  },
  {
    id: "lost-and-found",
    index: "07",
    title: "Lost & Found System",
    tagline: "Full-Stack Recovery & Image Matching App",
    category: "Full-Stack",
    accent: "teal",
    badge: "FULL-STACK + AI",
    summary:
      "Web platform to report, search, filter, and match lost or found items using authentication, structured listings, and AI-assisted image similarity matching.",
    highlights: [
      "Responsive React + Vite + TypeScript frontend styled with Tailwind CSS and Shadcn UI.",
      "Flask REST API backed by MySQL with user authentication and image upload workflows.",
      "Integrates visual similarity matching to surface likely item recoveries faster.",
    ],
    tech: ["React", "TypeScript", "Flask", "MySQL", "Tailwind CSS"],
    github: "https://github.com/Methun-21/Lost_and_found",
  },
  {
    id: "task-flow",
    index: "08",
    title: "Task Flow",
    tagline: "Modern Productivity & Task Tracker",
    category: "Full-Stack",
    accent: "amber",
    badge: "LIVE ON PAGES",
    summary:
      "Sleek, responsive task management web application with live completion statistics, Today / Completed / All filtering, and persistent client-side storage.",
    highlights: [
      "Create, edit, complete, and filter tasks with instant visual progress tracking.",
      "Accessible, responsive UI crafted with Shadcn UI primitives and Tailwind CSS.",
      "Deployed live on GitHub Pages with clean build and ESLint configuration.",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "Shadcn UI"],
    github: "https://github.com/Methun-21/Task-Manager",
    live: "https://methun-21.github.io/Task-Manager/",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Aug – Oct 2025",
    role: "Data Science Intern — AI & NLP",
    company: "Infosys Springboard",
    accent: "teal",
    summary:
      "Built an end-to-end NLP skill-gap analyzer combining spaCy NER, abbreviation normalization, and Sentence-BERT semantic similarity inside an interactive Streamlit & Plotly dashboard.",
    tags: ["Python", "spaCy", "Sentence-BERT", "Streamlit"],
  },
  {
    period: "Jun – Jul 2025",
    role: "Research Intern — CAPP & Geometry",
    company: "DRDO, CVRDE",
    accent: "amber",
    summary:
      "Developed Computer-Aided Process Planning (CAPP) modules optimizing CNC toolpaths with quintic Bézier curves in Python, alongside Matplotlib & NumPy process monitoring visuals.",
    tags: ["Python", "NumPy", "Matplotlib", "CAPP"],
  },
];

export const STACK_GROUPS = [
  {
    label: "Core Language",
    accent: "amber" as const,
    items: ["Python (Primary)", "Swift", "TypeScript", "SQL"],
  },
  {
    label: "ML, NLP & Research",
    accent: "teal" as const,
    items: ["PyTorch", "LightGBM", "XGBoost", "Scikit-learn", "spaCy", "Sentence-BERT", "DoWhy", "Flower"],
  },
  {
    label: "Backend & Data",
    accent: "amber" as const,
    items: ["FastAPI", "Flask", "PostgreSQL", "MySQL", "SQLite", "Snowflake", "Pytest"],
  },
  {
    label: "Frontend, Apple & MLOps",
    accent: "teal" as const,
    items: ["SwiftUI", "React", "Vite", "Tailwind CSS", "GitHub Actions", "Git", "Plotly"],
  },
];

export const CREDENTIALS = [
  {
    title: "Apple Swift Student Challenge 2026 — Winner",
    org: "Apple",
    highlight: true,
  },
  {
    title: "SnowPro Associate: Platform Certification",
    org: "Snowflake",
    highlight: false,
  },
  {
    title: "Database Management System",
    org: "NPTEL",
    highlight: false,
  },
  {
    title: "Machine Learning",
    org: "Internshala",
    highlight: false,
  },
];
