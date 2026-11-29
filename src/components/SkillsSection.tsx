import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Sparkles, Terminal } from "lucide-react";
import { useState } from "react";
import { skills, type AccentTone } from "../data/portfolioData";

const ACCENT_BADGE_STYLES: Record<
  AccentTone,
  {
    pill: string;
    dot: string;
    hoverGlow: string;
    categoryLabel: string;
  }
> = {
  cyan: {
    pill: "border-cyan-500/25 bg-cyan-500/8 text-cyan-100 hover:border-cyan-400/60",
    dot: "bg-cyan-400",
    hoverGlow: "hover:shadow-[0_0_24px_-6px_rgba(6,182,212,0.5)]",
    categoryLabel: "text-cyan-400",
  },
  emerald: {
    pill: "border-emerald-500/25 bg-emerald-500/8 text-emerald-100 hover:border-emerald-400/60",
    dot: "bg-emerald-400",
    hoverGlow: "hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]",
    categoryLabel: "text-emerald-400",
  },
  violet: {
    pill: "border-violet-500/25 bg-violet-500/8 text-violet-100 hover:border-violet-400/60",
    dot: "bg-violet-400",
    hoverGlow: "hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.5)]",
    categoryLabel: "text-violet-400",
  },
};

interface FlattenedSkill {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  accent: AccentTone;
}

const ALL_SKILLS: FlattenedSkill[] = skills.flatMap((category) =>
  category.skills.map((skill) => ({
    id: `${category.id}-${skill}`,
    name: skill,
    categoryId: category.id,
    categoryName: category.name,
    accent: category.accent,
  })),
);

const ROW_ONE_SKILLS = ALL_SKILLS.filter((_, idx) => idx % 2 === 0);
const ROW_TWO_SKILLS = ALL_SKILLS.filter((_, idx) => idx % 2 === 1);

function MarqueeRow({
  items,
  direction,
}: {
  items: FlattenedSkill[];
  direction: "forward" | "reverse";
}) {
  const trackClass =
    direction === "forward" ? "marquee-track-forward" : "marquee-track-reverse";

  return (
    <div className="marquee-edge-mask overflow-hidden py-1.5">
      <div className={`flex w-max gap-3 will-change-transform ${trackClass}`}>
        <div className="flex shrink-0 items-center gap-3">
          {items.map((item) => {
            const styles = ACCENT_BADGE_STYLES[item.accent];
            return (
              <span
                key={`a-${item.id}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-zinc-900/75 px-4 py-2 font-mono text-xs text-zinc-200 backdrop-blur-md"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </span>
            );
          })}
        </div>

        {/* Duplicate track hidden from assistive tech for seamless loop */}
        <div className="flex shrink-0 items-center gap-3" aria-hidden="true">
          {items.map((item) => {
            const styles = ACCENT_BADGE_STYLES[item.accent];
            return (
              <span
                key={`b-${item.id}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-zinc-900/75 px-4 py-2 font-mono text-xs text-zinc-200 backdrop-blur-md"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [marqueePaused, setMarqueePaused] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const filteredSkills =
    selectedCategory === "all"
      ? ALL_SKILLS
      : ALL_SKILLS.filter((skill) => skill.categoryId === selectedCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 sm:px-8"
    >
      {/* Header Row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
        className="flex flex-wrap items-end justify-between gap-4"
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
            02 // TECHNICAL ARSENAL
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Interactive Tech Stack
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Core languages, machine learning toolkits, backend frameworks, and
            security instruments powering my builds.
          </p>
        </div>

        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={() => setMarqueePaused((prev) => !prev)}
            aria-label={
              marqueePaused ? "Resume tech stack marquee" : "Pause tech stack marquee"
            }
            className="glass-card-interactive inline-flex min-h-9 items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-300 hover:text-cyan-300"
          >
            {marqueePaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume Stream</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause Stream</span>
              </>
            )}
          </button>
        )}
      </motion.div>

      {/* Top Layer: Dual-Direction Infinite Marquee (or static wrapped list for reduced motion) */}
      <div className="mt-8 glass-card rounded-2xl p-4 sm:p-5">
        {prefersReducedMotion ? (
          <div className="balanced-pill-group gap-2.5 p-2">
            {ALL_SKILLS.map((item) => {
              const styles = ACCENT_BADGE_STYLES[item.accent];
              return (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/75 px-3.5 py-1.5 font-mono text-xs text-zinc-200"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </span>
              );
            })}
          </div>
        ) : (
          <div
            className="marquee-viewport space-y-2"
            data-paused={marqueePaused ? "true" : "false"}
          >
            <MarqueeRow items={ROW_ONE_SKILLS} direction="forward" />
            <MarqueeRow items={ROW_TWO_SKILLS} direction="reverse" />
          </div>
        )}
      </div>

      {/* Bottom Layer: Interactive Category Filter & Skill Matrix */}
      <div className="mt-8 glass-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-300">
            <Terminal className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>FILTER BY DOMAIN</span>
          </div>

          <div
            role="group"
            aria-label="Skill category filters"
            className="balanced-pill-group gap-2"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                selectedCategory === "all"
                  ? "text-white"
                  : "border border-white/8 bg-white/5 text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {selectedCategory === "all" && (
                <motion.span
                  layoutId="skills-filter-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className="absolute inset-0 -z-10 rounded-full border border-cyan-400/40 bg-cyan-500/15 shadow-[0_0_20px_-6px_rgba(6,182,212,0.6)]"
                  aria-hidden="true"
                />
              )}
              <span>All ({ALL_SKILLS.length})</span>
            </button>

            {skills.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    isActive
                      ? "text-white"
                      : "border border-white/8 bg-white/5 text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/40 bg-cyan-500/15 shadow-[0_0_20px_-6px_rgba(6,182,212,0.6)]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Legend */}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/8 pt-4 font-mono text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-400" aria-hidden="true" />
            <span>Languages, Web &amp; Databases</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>AI/ML &amp; Data</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-violet-400" aria-hidden="true" />
            <span>Security &amp; DevOps</span>
          </span>
        </div>

        {/* Skill Badges Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-6 flex flex-wrap gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const styles = ACCENT_BADGE_STYLES[skill.accent];
              return (
                <motion.div
                  key={skill.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.92 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.92 }
                  }
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 400, damping: 24 }
                  }
                  className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 backdrop-blur-md transition-shadow duration-200 ${styles.pill} ${styles.hoverGlow}`}
                >
                  <Sparkles
                    className={`h-3.5 w-3.5 shrink-0 ${styles.categoryLabel}`}
                    aria-hidden="true"
                  />
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {skill.categoryName}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
