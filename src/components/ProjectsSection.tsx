import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  Shield,
  Terminal,
  X,
} from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import {
  featuredProjects,
  moreRepositories,
  type Project,
  type ProjectCategory,
} from "../data/portfolioData";
import { GitHubIcon } from "./BrandIcons";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Full-Stack",
  "AI/ML",
  "Cybersecurity",
];

const CATEGORY_STYLES: Record<
  ProjectCategory,
  {
    badge: string;
    dot: string;
    glow: string;
    accentText: string;
    icon: typeof Layers;
  }
> = {
  "Full-Stack": {
    badge: "border-cyan-500/35 bg-cyan-500/12 text-cyan-300",
    dot: "bg-cyan-400",
    glow: "rgba(6, 182, 212, 0.16)",
    accentText: "text-cyan-400",
    icon: Layers,
  },
  "AI/ML": {
    badge: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
    dot: "bg-emerald-400",
    glow: "rgba(16, 185, 129, 0.16)",
    accentText: "text-emerald-400",
    icon: Cpu,
  },
  Cybersecurity: {
    badge: "border-violet-500/35 bg-violet-500/12 text-violet-300",
    dot: "bg-violet-400",
    glow: "rgba(139, 92, 246, 0.16)",
    accentText: "text-violet-400",
    icon: Shield,
  },
};

function matchesCategory(project: Project, filter: FilterOption): boolean {
  if (filter === "All") return true;
  return (
    project.category === filter ||
    Boolean(project.secondaryCategories?.includes(filter))
  );
}

interface TiltProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
  prefersReducedMotion: boolean;
}

function TiltProjectCard({
  project,
  onOpenDetails,
  prefersReducedMotion,
}: TiltProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(pointerY, [0, 1], [6, -6]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-6, 6]), {
    stiffness: 260,
    damping: 22,
  });

  const primaryStyle = CATEGORY_STYLES[project.category];
  const CategoryIcon = primaryStyle.icon;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;

    pointerX.set(Math.max(0, Math.min(1, xPct)));
    pointerY.set(Math.max(0, Math.min(1, yPct)));

    cardRef.current.style.setProperty("--glare-x", `${xPct * 100}%`);
    cardRef.current.style.setProperty("--glare-y", `${yPct * 100}%`);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.div
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="group glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/18"
      >
        {/* Specular glare overlay */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `radial-gradient(360px circle at var(--glare-x, 50%) var(--glare-y, 50%), ${primaryStyle.glow}, transparent 65%)`,
            }}
          />
        )}

        <div className="relative z-10 flex h-full flex-col">
          {/* Decorative Terminal / Architecture Header Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-white/8 bg-zinc-950/60 px-4 py-3">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-zinc-600 transition-colors group-hover:bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-zinc-600 transition-colors group-hover:bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-zinc-600 transition-colors group-hover:bg-emerald-400/80" />
              </div>
              <span className="truncate font-mono text-[11px] text-zinc-400">
                ~/projects/{project.id}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${primaryStyle.badge}`}
              >
                <CategoryIcon className="h-3 w-3" aria-hidden="true" />
                <span>{project.category}</span>
              </span>
              {project.secondaryCategories?.map((sec) => (
                <span
                  key={sec}
                  className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${CATEGORY_STYLES[sec].badge}`}
                >
                  {sec}
                </span>
              ))}
            </div>
          </div>

          {/* Card Body */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-white">
                {project.title}
              </h3>
              <p className={`mt-1 font-mono text-xs ${primaryStyle.accentText}`}>
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.description}
              </p>

              {/* Highlights */}
              <ul className="mt-4 space-y-2 border-t border-white/8 pt-4">
                {project.highlights.slice(0, 3).map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-xs leading-relaxed text-zinc-400"
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${primaryStyle.accentText}`}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/8 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Footer */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-card-interactive inline-flex min-h-9 items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100 hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>

                  {project.paperUrl && (
                    <a
                      href={project.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/12 px-3 py-1.5 font-mono text-xs font-medium text-violet-200 transition-colors hover:border-violet-300/60 hover:bg-violet-500/20 hover:text-white"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>IEEE Paper</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="shimmer-surface inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-200 shadow-[0_0_20px_-6px_rgba(6,182,212,0.55)] transition-colors hover:bg-cyan-500/25 hover:text-white"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700/80 bg-zinc-900/80 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                      <Clock className="h-3 w-3 text-amber-400" aria-hidden="true" />
                      <span>Demo Soon</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenDetails(project)}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/12 bg-white/6 px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/45 hover:bg-cyan-500/12 hover:text-cyan-300"
                    >
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) {
    return cachedSupportsDisplayTransition;
  }
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  const requestAnimatedClose = async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((anim) => anim.finished)),
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }

    dialog.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback for browsers without native closedby="any" support (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const handlePointerDown = (event: PointerEvent) => {
        pressedOutside = isOutside(event);
      };
      const handlePointerUp = (event: PointerEvent) => {
        if (pressedOutside && isOutside(event)) {
          void requestAnimatedClose();
        }
      };

      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);

      return () => {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      };
    }
    return undefined;
  }, []);

  const categoryStyle = project ? CATEGORY_STYLES[project.category] : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (event.cancelable) {
          event.preventDefault();
          void requestAnimatedClose();
        }
      }}
      onClose={() => {
        dialogRef.current?.removeAttribute("data-closing");
        onClose();
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="cyber-dialog m-auto w-[min(92dvw,42rem)] max-h-[88dvh] overflow-y-auto rounded-2xl border border-white/14 bg-zinc-950/95 p-0 text-zinc-100 shadow-2xl backdrop-blur-xl"
    >
      {project && categoryStyle && (
        <div className="flex flex-col">
          {/* Modal Terminal Header */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-zinc-900/75 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <Terminal
                className={`h-4 w-4 ${categoryStyle.accentText}`}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-zinc-300">
                architecture://projects/{project.id}
              </span>
            </div>
            <button
              type="button"
              autoFocus
              aria-label="Close project details"
              onClick={() => void requestAnimatedClose()}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="space-y-6 p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-3 py-0.5 font-mono text-xs ${categoryStyle.badge}`}
                >
                  {project.category}
                </span>
                {project.secondaryCategories?.map((sec) => (
                  <span
                    key={sec}
                    className={`rounded-full border px-3 py-0.5 font-mono text-xs ${CATEGORY_STYLES[sec].badge}`}
                  >
                    {sec}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                  <Clock className="h-3 w-3 text-amber-400" aria-hidden="true" />
                  <span>Live Deployment Pending</span>
                </span>
              </div>

              <h1
                id={titleId}
                className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h1>
              <p className={`mt-1 font-mono text-xs sm:text-sm ${categoryStyle.accentText}`}>
                {project.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.description}
              </p>
            </div>

            {/* Full Architecture Highlights */}
            <div className="rounded-xl border border-white/8 bg-zinc-900/50 p-5">
              <h2 className="font-mono text-xs tracking-wider text-zinc-300 uppercase">
                System Highlights &amp; Capabilities
              </h2>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${categoryStyle.accentText}`}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h2 className="font-mono text-xs tracking-wider text-zinc-400 uppercase">
                Technology Stack
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shimmer-surface inline-flex min-h-10 items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>Inspect Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-violet-400/40 bg-violet-500/15 px-4 py-2 font-mono text-xs font-medium text-violet-200 transition-colors hover:border-violet-300/65 hover:bg-violet-500/25 hover:text-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>IEEE Paper</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => void requestAnimatedClose()}
                className="glass-card-interactive inline-flex min-h-10 items-center rounded-full px-5 py-2 font-mono text-xs text-zinc-200 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [archiveExpanded, setArchiveExpanded] = useState(true);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const archivePanelId = useId();

  const visibleProjects = featuredProjects.filter((project) =>
    matchesCategory(project, selectedCategory),
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 sm:px-8"
    >
      {/* Header + Filter Bar */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            03 // ENGINEERING BUILDS
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Featured Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Production-oriented systems spanning predictive analytics, civic
            disaster coordination, and containerized security scanning.
          </p>
        </motion.div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Project category filters"
          className="balanced-pill-group gap-2"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = selectedCategory === category;
            const count = featuredProjects.filter((p) =>
              matchesCategory(p, category),
            ).length;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-white/8 bg-white/5 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full border border-cyan-400/40 bg-cyan-500/15 shadow-[0_0_20px_-6px_rgba(6,182,212,0.55)]"
                    aria-hidden="true"
                  />
                )}
                <span>{category}</span>
                <span className="text-[10px] text-zinc-400">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Featured Projects Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              onOpenDetails={setSelectedProject}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* More From GitHub Compact Archive */}
      <div className="mt-12 glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="h-5 w-5 text-cyan-400" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold text-white">
                More From GitHub
              </h3>
              <p className="font-mono text-xs text-zinc-400">
                Additional engineering experiments, security utilities &amp; DSA
                archives ({moreRepositories.length})
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={archiveExpanded}
            aria-controls={archivePanelId}
            onClick={() => setArchiveExpanded((prev) => !prev)}
            className="glass-card-interactive inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-300 hover:text-cyan-300"
          >
            <span>{archiveExpanded ? "Collapse Archive" : "Expand Archive"}</span>
            {archiveExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {archiveExpanded && (
            <motion.div
              id={archivePanelId}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
              className="overflow-hidden"
            >
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {moreRepositories.map((repo) => (
                  <article
                    key={repo.id}
                    className="glass-card-interactive flex flex-col justify-between rounded-xl p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-mono text-sm font-semibold text-zinc-100">
                          {repo.name}
                        </h4>
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${repo.name} repository on GitHub`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-white/5 text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {repo.description}
                      </p>
                    </div>

                    {(repo.language || (repo.topics && repo.topics.length > 0)) && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-white/8 pt-3">
                        {repo.language && (
                          <span className="rounded bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                            {repo.language}
                          </span>
                        )}
                        {repo.topics?.map((topic) => (
                          <span
                            key={topic}
                            className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Native Modal Dialog for Architecture / Details */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
