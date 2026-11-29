import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "./BrandIcons";
import { ParticleBackground } from "./ParticleBackground";

const FOCUS_AREAS = [
  "Full-Stack Software Engineering",
  "AI/ML Demand Forecasting & Anomaly Detection",
  "Automated Cybersecurity & DevSecOps",
] as const;

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+";

function useScrambleText(targetText: string, skipAnimation: boolean) {
  const [displayText, setDisplayText] = useState(targetText);
  const [isScrambling, setIsScrambling] = useState(!skipAnimation);

  useEffect(() => {
    if (skipAnimation) return;

    let frame = 0;
    const totalFrames = targetText.length * 2.2;

    const intervalId = window.setInterval(() => {
      frame += 1;
      const revealedCount = Math.floor((frame / totalFrames) * targetText.length);

      const nextText = targetText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < revealedCount) return targetText[index];
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");

      setDisplayText(nextText);

      if (frame >= totalFrames) {
        window.clearInterval(intervalId);
        setDisplayText(targetText);
        setIsScrambling(false);
      } else {
        setIsScrambling(true);
      }
    }, 30);

    return () => window.clearInterval(intervalId);
  }, [targetText, skipAnimation]);

  return {
    displayText: skipAnimation ? targetText : displayText,
    isScrambling: skipAnimation ? false : isScrambling,
  };
}

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { displayText, isScrambling } = useScrambleText(
    personalInfo.name,
    prefersReducedMotion,
  );
  const [roleIndex, setRoleIndex] = useState(0);

  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % FOCUS_AREAS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMagneticMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, offsetX * 0.24)));
    rawY.set(Math.max(-8, Math.min(8, offsetY * 0.24)));
  };

  const handleMagneticReset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const nameParts = displayText.split(" ");
  const firstName = nameParts[0] ?? displayText;
  const lastName = nameParts.slice(1).join(" ");

  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32"
    >
      {/* Interactive Cyber-Mesh Canvas */}
      <ParticleBackground />

      {/* Subtle Ambient Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_35%,rgba(6,182,212,0.11),transparent_70%),radial-gradient(ellipse_55%_45%_at_75%_65%,rgba(139,92,246,0.09),transparent_70%)]"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Typography, Role Flipper & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
            className="lg:col-span-7"
          >
            {/* Top Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-zinc-900/75 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wider text-emerald-300 sm:text-xs">
                AVAILABLE FOR SWE, AI/ML &amp; CYBERSECURITY ROLES
              </span>
            </div>

            {/* Kinetic Headline */}
            <h1
              aria-label={personalInfo.name}
              className={`mt-7 text-[clamp(2.75rem,1.8rem+4.4vw,5rem)] leading-[1.04] font-bold tracking-tight text-white ${
                isScrambling ? "font-mono" : "font-sans"
              }`}
            >
              <span aria-hidden="true">
                {firstName}{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  {lastName}
                </span>
              </span>
            </h1>

            {/* Animated Role Typewriter / Flipper */}
            <div className="mt-4 flex min-h-9 items-center gap-2.5 font-mono text-sm text-zinc-200 sm:text-base">
              <span className="text-cyan-400" aria-hidden="true">
                &gt;_
              </span>
              <div className="relative overflow-hidden py-0.5">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={FOCUS_AREAS[roleIndex]}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -12 }
                    }
                    transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
                    className="inline-block font-medium text-zinc-100"
                  >
                    {FOCUS_AREAS[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Concise Bio */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              B.Tech CSE undergraduate at{" "}
              <span className="font-medium text-white">
                {personalInfo.university}
              </span>{" "}
              (
              <span className="font-mono text-cyan-300">
                {personalInfo.cgpa} CGPA
              </span>
              ), building production-grade AI systems, full-stack web
              platforms, and automated security tools.
            </p>

            {/* CTA & Social Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                ref={buttonRef}
                href="#projects"
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: springX, y: springY }
                }
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticReset}
                className="shimmer-surface inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_32px_-6px_rgba(6,182,212,0.75)] transition-colors hover:bg-cyan-300"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Explore Projects</span>
              </motion.a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card-interactive inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-zinc-100 hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-zinc-400"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-2 pl-1">
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="glass-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={personalInfo.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="glass-card-interactive inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs text-zinc-300 hover:border-emerald-400/45 hover:text-emerald-300"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label={`Email ${personalInfo.name}`}
                  className="glass-card-interactive inline-flex h-11 w-11 items-center justify-center rounded-full text-zinc-300 hover:text-emerald-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Telemetry Metadata Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/8 pt-6 font-mono text-xs text-zinc-400">
              <span>
                HANDLE:{" "}
                <span className="text-zinc-200">{personalInfo.handle}</span>
              </span>
              <span>
                TRACK:{" "}
                <span className="text-cyan-400">
                  {personalInfo.graduationPeriod}
                </span>
              </span>
              <span>
                FOCUS:{" "}
                <span className="text-violet-300">
                  Full-Stack · AI/ML · Security
                </span>
              </span>
            </div>
          </motion.div>

          {/* Right: Cyber-Minimalist Portrait Frame */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.55,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="group relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]"
            >
              {/* Ambient Cyan/Violet Aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-500/25 via-transparent to-violet-500/25 opacity-80 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Glowing Gradient Border Ring */}
              <div className="relative rounded-3xl bg-gradient-to-br from-cyan-400/50 via-white/15 to-violet-500/50 p-px shadow-[0_24px_60px_-15px_rgba(0,0,0,0.8)]">
                <div className="relative overflow-hidden rounded-[23px] bg-zinc-950/90 p-2.5 backdrop-blur-md">
                  {/* Top Telemetry Header inside Frame */}
                  <div className="mb-2 flex items-center justify-between px-1.5 font-mono text-[10px] text-zinc-400">
                    <span className="text-cyan-400">ID // SAHIL_YADAV</span>
                    <span>VIT BHOPAL · CSE</span>
                  </div>

                  {/* Portrait Image */}
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#09090B]">
                    <img
                      src={personalInfo.avatarUrl}
                      alt={`${personalInfo.name} portrait`}
                      width={728}
                      height={648}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      className="block aspect-[728/648] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    {/* Subtle bottom vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-zinc-950/85 to-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Status Badge */}
              <div className="glass-card absolute -bottom-3.5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border-cyan-400/30 bg-zinc-950/90 px-4 py-1.5 whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-medium text-zinc-100">
                  {personalInfo.cgpa} CGPA · IEEE Author
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-6xl justify-center px-6">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex flex-col items-center gap-2 font-mono text-[11px] tracking-widest text-zinc-400 transition-colors hover:text-cyan-400"
        >
          <span>SCROLL</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/15 p-1 transition-colors group-hover:border-cyan-400/50">
            <motion.span
              animate={
                prefersReducedMotion
                  ? { y: 0, opacity: 1 }
                  : { y: [0, 10, 0], opacity: [1, 0.35, 1] }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
              aria-hidden="true"
            />
          </span>
          <ArrowDown className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
