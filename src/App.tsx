import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
import {
  CREDENTIALS,
  EXPERIENCE,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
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
      pill: "bg-amber-500/10 text-amber-300 border-amber-500/30",
      glow: "from-amber-500/20 via-orange-500/5 to-transparent",
      bar: "bg-amber-400",
    };
  }
  if (accent === "sky") {
    return {
      text: "text-sky-400",
      pill: "bg-sky-500/10 text-sky-300 border-sky-500/30",
      glow: "from-sky-500/20 via-cyan-500/5 to-transparent",
      bar: "bg-sky-400",
    };
  }
  return {
    text: "text-teal-400",
    pill: "bg-teal-500/10 text-teal-300 border-teal-500/30",
    glow: "from-teal-500/20 via-emerald-500/5 to-transparent",
    bar: "bg-teal-400",
  };
}

function QuantumEmblem() {
  return (
    <div className="relative flex items-center justify-center w-52 h-52 sm:w-60 sm:h-60 mx-auto">
      <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
          <linearGradient id="orbA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#14B8A6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="orbB" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        <circle
          cx="120"
          cy="120"
          r="102"
          fill="none"
          stroke="rgba(148,163,184,0.22)"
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
            strokeWidth="1.8"
            transform="rotate(-24 120 120)"
          />
          <circle cx="206" cy="88" r="4" fill="#FDE68A" />
        </g>

        <g className="orbit-ccw">
          <ellipse
            cx="120"
            cy="120"
            rx="94"
            ry="38"
            fill="none"
            stroke="url(#orbB)"
            strokeWidth="1.8"
            transform="rotate(34 120 120)"
          />
          <circle cx="42" cy="162" r="4" fill="#2DD4BF" />
        </g>

        <polygon
          points="120,76 158,98 158,142 120,164 82,142 82,98"
          fill="#0D1117"
          stroke="url(#hexGrad)"
          strokeWidth="2.4"
        />
        <polygon
          points="120,88 148,104 148,136 120,152 92,136 92,104"
          fill="none"
          stroke="rgba(20,184,166,0.4)"
          strokeWidth="1"
        />
        <text
          x="120"
          y="128"
          textAnchor="middle"
          className="font-mono-code"
          fontSize="24"
          fontWeight="700"
          fill="url(#hexGrad)"
        >
          &lt;/&gt;
        </text>
      </svg>
    </div>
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl obsidian-card p-6 sm:p-8 border border-slate-700/60 overflow-hidden"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-[#070A0F] font-semibold text-sm hover:bg-amber-300 transition-colors"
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
    <div className="min-h-screen relative bg-[#070A0F] text-slate-50 overflow-x-clip">
      {/* Ambient Obsidian + Amber + Teal background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="ambient-orb ambient-amber" />
        <div className="ambient-orb ambient-teal" />
        <div className="ambient-orb ambient-bottom" />
        <div className="absolute inset-0 bg-grid opacity-80" />
      </div>

      {/* Floating Header */}
      <header className="fixed top-4 sm:top-6 inset-x-0 z-50 px-4 flex justify-center">
        <nav className="w-full max-w-4xl px-5 sm:px-6 py-3 rounded-full bg-[#0D1117]/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl shadow-black/50 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-400 to-teal-400 text-[#070A0F] font-mono-code font-bold text-xs flex items-center justify-center group-hover:scale-105 transition-transform">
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
              className="hidden sm:inline-flex items-center gap-1.5 ml-1 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-semibold hover:bg-amber-400 hover:text-[#070A0F] transition-all"
            >
              <Download className="w-3.5 h-3.5" /> CV
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-32 sm:pt-40 pb-24">
        {/* ── Hero (Split Editorial Layout) ── */}
        <section className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center mb-28 sm:mb-36">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/35 mb-7">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-mono-code text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
                Apple Swift Student Challenge &apos;26 Winner
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] text-white">
              {PROFILE.name}
            </h1>
            <div className="mt-4 h-1 w-28 rounded-full bg-gradient-to-r from-amber-400 to-teal-400" />

            <p className="font-display text-xl sm:text-2xl text-slate-300 mt-6 leading-snug max-w-xl">
              Building{" "}
              <span className="text-amber-300 font-semibold">Python ML pipelines</span>,{" "}
              <span className="text-teal-300 font-semibold">reliable backends</span>, and{" "}
              native <span className="text-white font-semibold">SwiftUI</span> experiences.
            </p>

            <p className="text-slate-400 mt-4 leading-relaxed max-w-xl text-sm sm:text-base">
              {PROFILE.degree} at {PROFILE.university} with a{" "}
              <strong className="text-slate-200 font-semibold">{PROFILE.cgpa} CGPA</strong>.
              Turning applied research into clean, shippable software.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-[#070A0F] font-semibold text-sm hover:bg-amber-300 transition-all shadow-lg shadow-amber-500/15"
              >
                Explore Work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href={PROFILE.resume}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full obsidian-card text-slate-100 font-semibold text-sm hover:border-teal-400/50 hover:text-teal-200 transition-all"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-400" /> Say hello
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-8 font-mono-code text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> {PROFILE.location}
              </span>
              <span className="text-slate-700">•</span>
              <span>Primary: <strong className="text-amber-300">Python</strong></span>
              <span className="text-slate-700">•</span>
              <span>Open to ML, SWE &amp; iOS roles</span>
            </div>
          </motion.div>

          {/* Right Identity Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="obsidian-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400" />
              <QuantumEmblem />
              <div className="grid grid-cols-2 gap-3 mt-5">
                {HERO_METRICS.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-[#070A0F]/70 border border-slate-800/80 px-4 py-3.5"
                  >
                    <div
                      className={`font-display text-2xl font-bold tracking-tight ${
                        m.tone === "amber" ? "text-amber-300" : "text-teal-300"
                      }`}
                    >
                      {m.value}
                    </div>
                    <div className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Signature Works (Filterable Bento Grid) ── */}
        <section id="work" className="mb-28 sm:mb-36 scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-amber-400 mb-2">
                01 / Selected Builds
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Signature Projects
              </h2>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-full bg-[#0D1117]/90 border border-slate-800/90 w-fit">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active ? "text-[#070A0F]" : "text-slate-400 hover:text-white"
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
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const ac = accentClasses(project.accent);
                const isSpotlight = project.featured && activeCategory === "All";
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedProject(project)}
                    className={`obsidian-card obsidian-card-hover rounded-3xl p-6 sm:p-7 relative overflow-hidden cursor-pointer group flex flex-col ${
                      isSpotlight ? "md:col-span-2" : ""
                    }`}
                  >
                    <div
                      className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${ac.glow} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none`}
                    />
                    <div className={`absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full ${ac.bar} opacity-75`} />

                    <div className="relative z-10 flex flex-col h-full">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/60 group-hover:scale-105 transition-transform">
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
                          <div className="md:col-span-5 mt-5 md:mt-0 rounded-2xl bg-[#070A0F]/65 border border-slate-800/80 p-5">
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
                              className="font-mono-code text-[10.5px] px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300"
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
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
          <p className="text-center font-mono-code text-[11px] text-slate-500 mt-6">
            Click any project card to inspect highlights &amp; architecture notes.
          </p>
        </section>

        {/* ── Experience & Research ── */}
        <section id="experience" className="mb-28 sm:mb-36 scroll-mt-28">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-teal-400 mb-2">
            02 / Experience &amp; Research
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-10">
            Track Record
          </h2>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-6">
              {EXPERIENCE.map((item) => (
                <div
                  key={item.company}
                  className="obsidian-card rounded-3xl p-6 sm:p-7 relative overflow-hidden"
                >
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
              ))}
            </div>

            {/* Research Publication Feature Card */}
            <div className="lg:col-span-5 obsidian-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden border-teal-500/20">
              <div className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-teal-500/15 blur-3xl pointer-events-none" />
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
            </div>
          </div>
        </section>

        {/* ── Stack & Credentials ── */}
        <section id="credentials" className="grid lg:grid-cols-12 gap-6 mb-28 sm:mb-36 scroll-mt-28">
          <div className="lg:col-span-7 obsidian-card rounded-3xl p-6 sm:p-8">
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
                      <span
                        key={item}
                        className={`font-mono-code text-xs px-3 py-1.5 rounded-xl border ${
                          item.startsWith("Python (")
                            ? "bg-amber-400/15 border-amber-400/50 text-amber-200 font-semibold"
                            : "bg-[#070A0F]/80 border-slate-800 text-slate-200"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 obsidian-card rounded-3xl p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.22em] text-amber-400 mb-2">
              <Award className="w-4 h-4" /> Recognition
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-7">
              Awards &amp; Certs
            </h2>
            <ul className="space-y-3.5 flex-1">
              {CREDENTIALS.map((cred) => (
                <li
                  key={cred.title}
                  className={`rounded-2xl p-4 border ${
                    cred.highlight
                      ? "bg-amber-500/10 border-amber-500/35"
                      : "bg-[#070A0F]/70 border-slate-800/90"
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
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Contact Footer ── */}
        <footer
          id="contact"
          className="obsidian-card rounded-[2rem] p-10 sm:p-16 text-center relative overflow-hidden scroll-mt-28"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-teal-400" />
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[520px] h-[300px] rounded-full bg-amber-500/15 blur-[120px] pointer-events-none" />

          <div className="relative z-10">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.28em] text-teal-300 mb-4">
              Let&apos;s Connect
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Have something bold
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-teal-300">
                worth building?
              </span>
            </h2>
            <p className="text-slate-400 mt-5 max-w-lg mx-auto text-sm sm:text-base">
              Open to ML engineering, backend software, and iOS internships or collaborations.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-[#070A0F] font-semibold text-sm hover:bg-amber-300 transition-colors"
              >
                <Mail className="w-4 h-4" /> {PROFILE.email}
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 font-semibold text-sm hover:border-teal-400/50 hover:text-teal-200 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy Email"}
              </button>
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
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
