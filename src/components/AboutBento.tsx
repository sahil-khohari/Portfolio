import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  ExternalLink,
  Flame,
  GraduationCap,
  Layers,
  Shield,
  Trophy,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { achievements, personalInfo } from "../data/portfolioData";
import { SpotlightCard } from "./SpotlightCard";

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
}

function AnimatedCounter({
  target,
  decimals = 0,
  suffix = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setValue(latest);
      },
    });

    return () => controls.stop();
  }, [isInView, target, prefersReducedMotion]);

  const formatted =
    prefersReducedMotion
      ? target.toFixed(decimals)
      : value.toFixed(decimals);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

const DOMAIN_TAGS = [
  {
    label: "Full-Stack",
    icon: Layers,
    tone: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  },
  {
    label: "AI/ML",
    icon: Cpu,
    tone: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  {
    label: "Cybersecurity",
    icon: Shield,
    tone: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  },
] as const;

export function AboutBento() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  const ieeePaper = achievements.find(
    (item) => item.id === "ieee-worldsuas-2026",
  );
  const cpAchievement = achievements.find(
    (item) => item.id === "competitive-programming-dsa",
  );

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: {
            duration: 0.45,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 sm:px-8"
    >
      {/* Section Heading */}
      <motion.div {...reveal(0)} className="mb-10 max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
          01 // OVERVIEW &amp; HIGHLIGHTS
        </p>
        <h2
          id="about-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          Engineering Profile &amp; Milestones
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Combining systems engineering, applied machine learning, and security
          automation to ship resilient software.
        </p>
      </motion.div>

      {/* Asymmetric 12-Column Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {/* Card 1 — Engineering Summary (7 cols) */}
        <SpotlightCard
          {...reveal(0.05)}
          spotlightColor="rgba(6, 182, 212, 0.16)"
          className="p-6 sm:p-8 md:col-span-7"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-400">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>ENGINEERING SUMMARY</span>
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  {personalInfo.handle}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
                Building end-to-end systems where intelligence meets reliability.
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                I design and ship full-stack web architectures, real-time data
                analytics pipelines, and ML-driven decision engines—spanning
                XGBoost demand forecasting and Isolation Forest anomaly
                detection to containerized Nmap and OWASP ZAP vulnerability
                scanners.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t border-white/8 pt-5">
              {DOMAIN_TAGS.map((tag) => {
                const Icon = tag.icon;
                return (
                  <span
                    key={tag.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs ${tag.tone}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tag.label}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </SpotlightCard>

        {/* Card 2 — Academic Track (5 cols) */}
        <SpotlightCard
          {...reveal(0.1)}
          spotlightColor="rgba(16, 185, 129, 0.16)"
          className="p-6 sm:p-8 md:col-span-5"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-emerald-400">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>ACADEMIC TRACK</span>
                </span>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  {personalInfo.graduationPeriod}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-white">
                {personalInfo.university}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{personalInfo.degree}</p>
            </div>

            {/* Animated CGPA Badge */}
            <div className="rounded-xl border border-white/8 bg-zinc-950/60 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs text-zinc-400">
                  CUMULATIVE GPA
                </span>
                <span className="font-mono text-xs text-emerald-400">
                  TOP TIER
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-1.5 font-mono">
                <span className="text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter target={9.04} decimals={2} />
                </span>
                <span className="text-sm text-zinc-400">/ 10.0</span>
              </div>

              {/* Graduation Progress Track */}
              <div className="mt-4">
                <div className="flex justify-between font-mono text-[11px] text-zinc-400">
                  <span>2023</span>
                  <span className="text-cyan-400">Class of 2027</span>
                  <span>2027</span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Undergraduate degree timeline progress"
                  aria-valuemin={2023}
                  aria-valuemax={2027}
                  aria-valuenow={2026}
                  className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800"
                >
                  <motion.div
                    initial={
                      prefersReducedMotion ? { width: "75%" } : { width: "0%" }
                    }
                    whileInView={{ width: "75%" }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Card 3 — Competitive Programming & DSA (5 cols) */}
        <SpotlightCard
          {...reveal(0.15)}
          spotlightColor="rgba(16, 185, 129, 0.18)"
          className="p-6 sm:p-8 md:col-span-5"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-emerald-400">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  <span>ALGORITHMIC RIGOR</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {cpAchievement?.subtitle ?? "LeetCode & Codeforces"}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2 font-mono">
                <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  <AnimatedCounter target={400} suffix="+" />
                </span>
                <span className="text-sm font-medium text-zinc-300">
                  DSA Problems Solved
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {cpAchievement?.description ??
                  "Consistent algorithmic problem solving across LeetCode & Codeforces covering graphs, dynamic programming, and trees."}
              </p>
            </div>

            {/* Glowing 200 Days Streak Badge + LeetCode Profile Link */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 shadow-[0_0_24px_-10px_rgba(16,185,129,0.5)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold text-emerald-300">
                      200 Days Badge (2026)
                    </p>
                    <p className="text-xs text-zinc-300">
                      LeetCode Daily Streak Milestone
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={cpAchievement?.url ?? personalInfo.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 w-full items-center justify-between rounded-xl border border-emerald-400/30 bg-zinc-950/60 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:border-emerald-300/60 hover:bg-emerald-500/15 hover:text-white"
              >
                <span>View LeetCode Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </SpotlightCard>

        {/* Card 4 — IEEE Research Publication Spotlight (7 cols) */}
        <motion.div
          {...reveal(0.2)}
          className="rounded-2xl bg-gradient-to-br from-cyan-500/35 via-white/10 to-violet-500/35 p-px md:col-span-7"
        >
          <SpotlightCard
            spotlightColor="rgba(139, 92, 246, 0.2)"
            className="h-full rounded-[15px] border-0 bg-zinc-950/85 p-6 sm:p-8"
          >
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-violet-300">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>RESEARCH PUBLICATION</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                      aria-hidden="true"
                    />
                    <span>PUBLISHED // IEEE XPLORE</span>
                  </span>
                </div>

                <h3 className="mt-5 text-lg leading-snug font-semibold text-white sm:text-xl">
                  &ldquo;
                  {ieeePaper?.title ??
                    "Daan Bridge: An Integrated System for Donations, Volunteering, and Disaster Response"}
                  &rdquo;
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {ieeePaper?.description ??
                    "Co-authored peer-reviewed paper detailing a transparent, RBAC-secured civic platform for disaster relief coordination."}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-5 font-mono text-xs">
                <span className="text-zinc-300">
                  Venue:{" "}
                  <span className="text-violet-300">
                    {ieeePaper?.subtitle ?? "IEEE WorldSUAS 2026 (IEEE Xplore)"}
                  </span>
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-cyan-300"
                  >
                    <span>Inspect Build</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={
                      ieeePaper?.publicationUrl ??
                      "https://ieeexplore.ieee.org/document/11767129"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-surface inline-flex min-h-9 items-center gap-1.5 rounded-full border border-cyan-400/45 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-200 shadow-[0_0_24px_-8px_rgba(6,182,212,0.55)] transition-all hover:border-cyan-300/70 hover:text-white hover:shadow-[0_0_28px_-6px_rgba(139,92,246,0.6)]"
                  >
                    <span>Read on IEEE Xplore</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
