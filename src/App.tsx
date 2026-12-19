import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Flame,
  Github,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Search,
  Trophy,
  Wind,
  Workflow,
  X,
} from "lucide-react";
import ParticleField from "./components/ParticleField";
import TiltCard from "./components/TiltCard";
import {
  CREDENTIALS,
  EXPERIENCE,
  HERO_METRICS,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  PROFILE,
  PROJECTS,
  ROTATING_ROLES,
  STACK_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from "./data/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "ML & AI", "Systems", "iOS", "Full-Stack"];

function getProjectIcon(id: string) {
  const cls = "w-5 h-5";
  switch (id) {
    case "the-last-spark":
      return <Flame className={`${cls} text-amber-400`} />;
    case "airqi":
      return <Wind className={`${cls} text-teal-400`} />;
    case "job-scheduler":
      return <Workflow className={`${cls} text-amber-300`} />;
    case "fedcausalfreshnet":
      return <Cpu className={`${cls} text-teal-300`} />;
    case "skill-gap":
      return <Search className={`${cls} text-amber-400`} />;
    case "enterprise-analytics":
      return <Code2 className={`${cls} text-sky-400`} />;
    default:
      return <Layers className={`${cls} text-teal-400`} />;
  }
}

function accentClasses(accent: ProjectItem["accent"]) {
  if (accent === "amber") {
    return {
      text: "text-amber-400",
      pill: "bg-amber-500/10 text-amber-300 border-amber-500/35",
      glow: "from-amber-500/25 via-orange-500/8 to-transparent",
      bar: "bg-amber-400",
      spot: "rgba(245, 158, 11, 0.18)",
    };
  }
  if (accent === "sky") {
    return {
      text: "text-sky-400",
      pill: "bg-sky-500/10 text-sky-300 border-sky-500/35",
      glow: "from-sky-500/25 via-cyan-500/8 to-transparent",
      bar: "bg-sky-400",
      spot: "rgba(56, 189, 248, 0.18)",
    };
  }
  return {
    text: "text-teal-400",
    pill: "bg-teal-500/10 text-teal-300 border-teal-500/35",
    glow: "from-teal-500/25 via-emerald-500/8 to-transparent",
    bar: "bg-teal-400",
    spot: "rgba(20, 184, 166, 0.18)",
  };
}

function CountUp({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const dur = 1200;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <>
      {val.toFixed(decimals)}
      {suffix}
    </>
  );
}

function QuantumEmblem() {
  return (
    <div className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 mx-auto select-none">
      {/* Floating live tech chips */}
      <span className="float-chip-1 absolute top-3 -left-2 sm:-left-4 z-20 font-mono-code text-[10.5px] font-semibold px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/45 text-amber-200 backdrop-blur-md shadow-lg shadow-amber-500/10">
        Python
      </span>
      <span className="float-chip-2 absolute top-14 -right-3 sm:-right-5 z-20 font-mono-code text-[10.5px] font-semibold px-3 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/45 text-teal-200 backdrop-blur-md shadow-lg shadow-teal-500/10">
        SwiftUI
      </span>
      <span className="float-chip-3 absolute bottom-6 left-2 z-20 font-mono-code text-[10.5px] font-semibold px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-600/70 text-slate-200 backdrop-blur-md shadow-lg">
        PyTorch
      </span>

      <svg viewBox="0 0 240 240" className="w-full h-full drop-shadow-[0_0_28px_rgba(245,158,11,0.2)]" aria-hidden="true">
        <defs>
          <linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
          <linearGradient id="orbA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="orbB" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <circle
          cx="120"
          cy="120"
          r="102"
          fill="none"
          stroke="rgba(148,163,184,0.24)"
          strokeWidth="1"
          strokeDasharray="4 8"
          className="orbit-cw"
        />

        <g className="orbit-cw">
          <ellipse
            cx="120"
            cy="120"
            rx="94"
            ry="38"
            fill="none"
            stroke="url(#orbA)"
            strokeWidth="2"
            transform="rotate(-24 120 120)"
          />
          <circle cx="206" cy="88" r="4.5" fill="#FDE68A" />
        </g>

        <g className="orbit-ccw">
          <ellipse
            cx="120"
            cy="120"
            rx="94"
            ry="38"
            fill="none"
            stroke="url(#orbB)"
            strokeWidth="2"
            transform="rotate(34 120 120)"
          />
          <circle cx="42" cy="162" r="4.5" fill="#2DD4BF" />
        </g>

        <motion.g
          animate={{ scale: [1, 1.045, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "120px 120px" }}
        >
          <polygon
            points="120,74 160,97 160,143 120,166 80,143 80,97"
            fill="#0D1117"
            stroke="url(#hexGrad)"
            strokeWidth="2.6"
          />
          <polygon
            points="120,87 149,103.5 149,136.5 120,153 91,136.5 91,103.5"
            fill="none"
            stroke="rgba(20,184,166,0.45)"
            strokeWidth="1.2"
          />
          <text
            x="120"
            y="129"
            textAnchor="middle"
            className="font-mono-code"
            fontSize="24"
            fontWeight="700"
            fill="url(#hexGrad)"
          >
            &lt;/&gt;
          </text>
        </motion.g>
      </svg>
    </div>
  );
}

function TechMarquee() {
  const row1 = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2 = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <section
      aria-label="Technology Marquee"
      className="marquee-wrap marquee-mask relative mb-28 sm:mb-32 space-y-3 overflow-hidden py-2"
    >
      <div className="marquee-track-left gap-3">
        {row1.map((item, i) => (
          <span
            key={`r1-${i}`}
            className="mx-1.5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D1117]/85 border border-slate-800/90 font-mono-code text-xs text-slate-200 whitespace-nowrap hover:border-amber-400/50 hover:text-amber-200 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            {item}
          </span>
        ))}
      </div>
      <div className="marquee-track-right gap-3">
        {row2.map((item, i) => (
          <span
            key={`r2-${i}`}
            className="mx-1.5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D1117]/85 border border-slate-800/90 font-mono-code text-xs text-slate-300 whitespace-nowrap hover:border-teal-400/50 hover:text-teal-200 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl obsidian-card p-6 sm:p-8 border border-slate-700/70 overflow-hidden"
          >
            <div
              className={`absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br ${accentClasses(project.accent).glow} blur-3xl pointer-events-none`}
            />

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-full border border-slate-700/60 bg-slate-900/80 text-slate-400 hover:text-white hover:border-amber-400/50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/70">
                  {getProjectIcon(project.id)}
                </div>
                <span
                  className={`font-mono-code text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full border ${accentClasses(project.accent).pill}`}
                >
                  {project.badge}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {project.title}
              </h3>
              <p className="text-slate-400 mt-1 text-sm sm:text-base">{project.tagline}</p>

              <p className="text-slate-300 leading-relaxed mt-5 text-sm sm:text-base">
                {project.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                      <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${accentClasses(project.accent).bar}`} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono-code text-[11px] px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700/70 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-slate-800/80">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-[#06090E] font-semibold text-sm hover:bg-amber-300 transition-colors"
                >
                  <Github className="w-4 h-4" /> View Source
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-teal-500/40 bg-teal-500/10 text-teal-300 font-semibold text-sm hover:bg-teal-500/20 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);

  // Scroll progress bar & hero parallax
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const heroCardY = useTransform(scrollYProgress, [0, 0.3], [0, -34]);

  // Smooth global cursor spotlight
  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);
  const smoothX = useSpring(cursorX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 240);
      cursorY.set(e.clientY - 240);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [cursorX, cursorY]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROTATING_ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="min-h-screen relative bg-[#06090E] text-slate-50 overflow-x-clip">
      {/* Top Neon Scroll Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[80] bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400"
      />

      {/* Ambient background, grain & interactive neural particle canvas */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="ambient-orb ambient-amber" />
        <div className="ambient-orb ambient-teal" />
        <div className="ambient-orb ambient-bottom" />
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute inset-0 noise-overlay" />
        <motion.div
          style={{ x: smoothX, y: smoothY }}
          className="hidden md:block absolute w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.09)_0%,rgba(20,184,166,0.04)_40%,transparent_70%)] blur-2xl"
        />
      </div>
      <ParticleField />

      {/* Floating Header */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4 flex justify-center"
      >
        <nav className="w-full max-w-4xl px-5 sm:px-6 py-3 rounded-full bg-[#0D1117]/75 backdrop-blur-xl border border-slate-700/50 shadow-2xl shadow-black/60 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-teal-400 text-[#06090E] font-mono-code font-bold text-xs flex items-center justify-center group-hover:rotate-12 group-hover:scale-105 transition-transform">
              M
            </span>
            <span className="font-display font-bold text-sm tracking-tight text-white">
              {PROFILE.monogram}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 font-mono-code text-[11px] uppercase tracking-[0.18em] text-slate-400">
            <a href="#work" className="hover:text-amber-300 transition-colors">Work</a>
            <a href="#experience" className="hover:text-amber-300 transition-colors">Experience</a>
            <a href="#credentials" className="hover:text-amber-300 transition-colors">Credentials</a>
            <a href="#contact" className="hover:text-amber-300 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full text-slate-400 hover:text-teal-300 hover:bg-slate-800/80 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.resume}
              download
              className="btn-shimmer hidden sm:inline-flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-semibold hover:bg-amber-400 hover:text-[#06090E] transition-all"
            >
              <Download className="w-3.5 h-3.5" /> CV
            </a>
          </div>
        </nav>
      </motion.header>

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-32 sm:pt-40 pb-24">
        {/* ── Kinetic Split Hero ── */}
        <section className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center mb-20 sm:mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/35 mb-6 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              </span>
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-mono-code text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                Apple Swift Student Challenge &apos;26 Winner
              </span>
            </motion.div>

            {/* Staggered masked headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.6rem] font-bold tracking-tight leading-[1.02]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-white"
                >
                  {PROFILE.name}
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="block bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-teal-300 animated-gradient-text"
                >
                  Intelligence that ships.
                </motion.span>
              </span>
            </h1>

            {/* Sliding rotating role switcher */}
            <div className="mt-6 h-8 overflow-hidden flex items-center gap-2.5 font-mono-code text-sm sm:text-base text-slate-300">
              <span className="text-amber-400 font-semibold">&gt;_</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIdx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-teal-300 font-semibold"
                >
                  {ROTATING_ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 mt-4 leading-relaxed max-w-xl text-sm sm:text-base"
            >
              {PROFILE.degree} at {PROFILE.university} (<strong className="text-slate-200">{PROFILE.cgpa} CGPA</strong>).
              Crafting{" "}
              <strong className="text-amber-300 font-semibold">Python</strong> ML systems,
              privacy-preserving AI, and tactile native <strong className="text-white font-semibold">SwiftUI</strong> apps.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 mt-8"
            >
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="#work"
                className="btn-shimmer group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-[#06090E] font-semibold text-sm shadow-lg shadow-amber-500/20"
              >
                Explore Work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href={PROFILE.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full obsidian-card text-slate-100 font-semibold text-sm hover:border-teal-400/50 hover:text-teal-200 transition-colors"
              >
                <Download className="w-4 h-4" /> Resume
              </motion.a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-400" /> Contact
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-8 font-mono-code text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> {PROFILE.location}
              </span>
              <span className="text-slate-700">•</span>
              <span>Main: <strong className="text-amber-300">Python</strong></span>
              <span className="text-slate-700">•</span>
              <span>Open to ML, SWE &amp; iOS roles</span>
            </motion.div>
          </div>

          {/* Right Interactive 3D Parallax Card */}
          <motion.div
            style={{ y: heroCardY }}
            initial={{ opacity: 0, scale: 0.92, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard
              spotlightColor="rgba(20, 184, 166, 0.2)"
              className="obsidian-card obsidian-card-hover rounded-3xl p-6 sm:p-7"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400" />
              <div className="relative z-10">
                <QuantumEmblem />
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {HERO_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#06090E]/75 border border-slate-800/80 px-4 py-3.5 hover:border-slate-700 transition-colors"
                    >
                      <div
                        className={`font-display text-2xl font-bold tracking-tight ${
                          m.tone === "amber" ? "text-amber-300" : "text-teal-300"
                        }`}
                      >
                        {"target" in m && m.target !== undefined ? (
                          <CountUp target={m.target} decimals={m.decimals} suffix={m.suffix} />
                        ) : (
                          m.text
                        )}
                      </div>
                      <div className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </section>

        {/* ── Kinetic Dual Marquee Ticker ── */}
        <TechMarquee />

        {/* ── Interactive 3D Bento Project Grid ── */}
        <section id="work" className="mb-28 sm:mb-36 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-amber-400 mb-2">
                01 / Interactive Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Signature Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#0D1117]/90 border border-slate-800/90 backdrop-blur-md w-fit">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active ? "text-[#06090E] font-semibold" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-amber-400"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const ac = accentClasses(project.accent);
                const isSpotlight = project.featured && activeCategory === "All";
                return (
                  <TiltCard
                    key={project.id}
                    spotlightColor={ac.spot}
                    onClick={() => setSelectedProject(project)}
                    className={`obsidian-card obsidian-card-hover rounded-3xl p-6 sm:p-7 cursor-pointer group flex flex-col ${
                      isSpotlight ? "md:col-span-2" : ""
                    }`}
                  >
                    <div
                      className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${ac.glow} blur-3xl opacity-55 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                    />
                    <div className={`absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full ${ac.bar} opacity-80`} />

                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/60 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                            {getProjectIcon(project.id)}
                          </div>
                          <span className="font-mono-code text-[11px] font-semibold tracking-widest text-slate-500">
                            {project.index} · {project.category.toUpperCase()}
                          </span>
                        </div>
                        <span
                          className={`font-mono-code text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full border ${ac.pill}`}
                        >
                          {project.badge}
                        </span>
                      </div>

                      <div className={isSpotlight ? "md:grid md:grid-cols-12 md:gap-8 md:items-center" : ""}>
                        <div className={isSpotlight ? "md:col-span-7" : ""}>
                          <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white tracking-tight group-hover:text-amber-200 transition-colors">
                            {project.title}
                          </h3>
                          <p className={`text-xs font-mono-code mt-1 ${ac.text}`}>
                            {project.tagline}
                          </p>
                          <p className="text-slate-300/90 text-sm leading-relaxed mt-3.5">
                            {project.summary}
                          </p>
                        </div>

                        {isSpotlight && (
                          <div className="md:col-span-5 mt-5 md:mt-0 rounded-2xl bg-[#06090E]/70 border border-slate-800/80 p-5">
                            <p className="font-mono-code text-[10px] uppercase tracking-[0.2em] text-amber-400 mb-3">
                              Spotlight Highlights
                            </p>
                            <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                              {project.highlights.map((h) => (
                                <li key={h} className="flex items-start gap-2">
                                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="font-mono-code text-[10.5px] px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 group-hover:border-slate-700 transition-colors"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div
                          className="flex items-center gap-3 font-mono-code text-xs"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-slate-300 hover:text-amber-300 transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" /> Code
                          </a>
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-teal-300 hover:text-teal-200 transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" /> Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </AnimatePresence>
          </motion.div>
          <p className="text-center font-mono-code text-[11px] text-slate-500 mt-6">
            Hover for 3D tilt · Click any card for highlights &amp; links.
          </p>
        </section>

        {/* ── Experience & Research ── */}
        <section id="experience" className="mb-28 sm:mb-36 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-teal-400 mb-2">
              02 / Experience &amp; Research
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-10">
              Track Record
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              {EXPERIENCE.map((item) => (
                <TiltCard
                  key={item.company}
                  spotlightColor={item.accent === "amber" ? "rgba(245,158,11,0.16)" : "rgba(20,184,166,0.16)"}
                  className="obsidian-card obsidian-card-hover rounded-3xl p-6 sm:p-7"
                >
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-2 font-display text-xl font-bold text-white">
                        <Briefcase
                          className={`w-4 h-4 ${
                            item.accent === "amber" ? "text-amber-400" : "text-teal-400"
                          }`}
                        />
                        {item.company}
                      </span>
                      <span
                        className={`font-mono-code text-[11px] px-3 py-1 rounded-full border ${
                          item.accent === "amber"
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                            : "bg-teal-500/10 border-teal-500/30 text-teal-300"
                        }`}
                      >
                        {item.period}
                      </span>
                    </div>
                    <p className="font-mono-code text-xs uppercase tracking-wider text-slate-400 mb-3">
                      {item.role}
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed">{item.summary}</p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="font-mono-code text-[10.5px] px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>

            <TiltCard
              spotlightColor="rgba(20, 184, 166, 0.2)"
              className="lg:col-span-5 obsidian-card obsidian-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between border-teal-500/20"
            >
              <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-teal-500/18 blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.2em] text-teal-300 mb-5">
                  <BookOpen className="w-4 h-4" /> Published Research
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                  Green Task: A Carbon-Aware Scheduling Algorithm for Enhancing Energy Efficiency in Edge-Fog Computing Systems
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mt-4">
                  Investigates energy- and carbon-aware task scheduling strategies across distributed edge-fog environments to minimize environmental footprint while maintaining service performance.
                </p>
              </div>
              <div className="relative z-10 mt-8 pt-5 border-t border-slate-800 flex items-center justify-between font-mono-code text-xs">
                <span className="text-teal-300 font-semibold">IJSAT · 2025</span>
                <span className="text-slate-400">Edge-Fog Computing</span>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* ── Stack & Credentials ── */}
        <section id="credentials" className="grid lg:grid-cols-12 gap-6 mb-28 sm:mb-36 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 obsidian-card rounded-3xl p-6 sm:p-8"
          >
            <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-amber-400 mb-2">
              03 / Technical Toolkit
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-7">
              Stack &amp; Craft
            </h2>
            <div className="space-y-6">
              {STACK_GROUPS.map((group) => (
                <div key={group.label}>
                  <h3 className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-2.5">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -3, scale: 1.05 }}
                        className={`font-mono-code text-xs px-3 py-1.5 rounded-xl border transition-colors cursor-default ${
                          item.startsWith("Python (")
                            ? "bg-amber-400/15 border-amber-400/50 text-amber-200 font-semibold shadow-sm shadow-amber-500/20"
                            : "bg-[#06090E]/80 border-slate-800 text-slate-200 hover:border-teal-400/45"
                        }`}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 obsidian-card rounded-3xl p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.22em] text-amber-400 mb-2">
              <Award className="w-4 h-4" /> Recognition
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-7">
              Awards &amp; Certs
            </h2>
            <ul className="space-y-3.5 flex-1">
              {CREDENTIALS.map((cred) => (
                <motion.li
                  key={cred.title}
                  whileHover={{ x: 4 }}
                  className={`rounded-2xl p-4 border transition-colors ${
                    cred.highlight
                      ? "bg-amber-500/10 border-amber-500/35 hover:border-amber-400/70"
                      : "bg-[#06090E]/75 border-slate-800/90 hover:border-slate-700"
                  }`}
                >
                  <p className="text-sm font-semibold text-white leading-snug">
                    {cred.title}
                  </p>
                  <p
                    className={`font-mono-code text-[11px] mt-1 ${
                      cred.highlight ? "text-amber-300" : "text-slate-400"
                    }`}
                  >
                    {cred.org}
                  </p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </section>

        {/* ── Contact Footer ── */}
        <motion.footer
          id="contact"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="obsidian-card rounded-[2rem] p-10 sm:p-16 text-center relative overflow-hidden scroll-mt-28"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400" />
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full bg-amber-500/18 blur-[120px] pointer-events-none" />

          <div className="relative z-10">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.28em] text-teal-300 mb-4">
              Let&apos;s Connect
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Have something bold
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-teal-300 animated-gradient-text">
                worth building?
              </span>
            </h2>
            <p className="text-slate-400 mt-5 max-w-lg mx-auto text-sm sm:text-base">
              Open to ML engineering, backend software, and iOS internships or collaborations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href={`mailto:${PROFILE.email}`}
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-[#06090E] font-semibold text-sm shadow-lg shadow-amber-500/20"
              >
                <Mail className="w-4 h-4" /> {PROFILE.email}
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 font-semibold text-sm hover:border-teal-400/50 hover:text-teal-200 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy Email"}
              </motion.button>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/70 border border-slate-800 text-slate-300 text-xs font-medium hover:text-white hover:border-slate-600 transition-colors"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/70 border border-slate-800 text-slate-300 text-xs font-medium hover:text-teal-300 hover:border-teal-500/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>

            <div className="mt-14 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500">
              <span>© 2026 {PROFILE.name}</span>
              <span>{PROFILE.location} · SRM IST · 9.54 CGPA</span>
            </div>
          </div>
        </motion.footer>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
