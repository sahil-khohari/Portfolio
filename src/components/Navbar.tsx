import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("about");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const mobileDrawerId = useId();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.05,
      },
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const highlightedId = hoveredId ?? activeId;

  const scrollToTop = () => {
    setMobileOpen(false);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-md transition-all duration-300 sm:px-4 ${
            isScrolled
              ? "border-white/14 bg-zinc-900/80 shadow-[0_0_30px_-8px_rgba(6,182,212,0.28)]"
              : "border-white/8 bg-zinc-900/60 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          }`}
        >
          {/* Left: Monogram / Handle */}
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            className="inline-flex min-h-9 shrink-0 items-center gap-2 rounded-full px-2.5 py-1.5 font-mono text-xs font-medium tracking-tight text-zinc-100 transition-colors hover:text-cyan-400"
          >
            <span
              className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06B6D4]"
              aria-hidden="true"
            />
            <span>
              SK <span className="text-zinc-500">//</span>{" "}
              <span className="text-cyan-400">{personalInfo.handle}</span>
            </span>
          </a>

          {/* Center: Desktop Anchor Links with layoutId Active Pill */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHoveredId(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isHighlighted = highlightedId === item.id;
              const isCurrent = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isCurrent ? "location" : undefined}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() => setActiveId(item.id)}
                  className={`relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isHighlighted
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 -z-10 rounded-full border border-white/12 bg-white/10"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                  {isCurrent && (
                    <span
                      className="ml-1.5 h-1 w-1 rounded-full bg-cyan-400"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Social Icons + Resume CTA + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/5 text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-400 sm:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/5 text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-400 sm:inline-flex"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="shimmer-surface inline-flex min-h-9 items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300 shadow-[0_0_20px_-6px_rgba(6,182,212,0.55)] transition-colors hover:border-cyan-300/60 hover:bg-cyan-500/25 hover:text-white"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileDrawerId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:border-white/20 hover:text-white md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id={mobileDrawerId}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/90 p-3 shadow-2xl backdrop-blur-md md:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isCurrent = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      aria-current={isCurrent ? "location" : undefined}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                        isCurrent
                          ? "border border-cyan-500/25 bg-cyan-500/10 text-cyan-300"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isCurrent && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-3 flex items-center gap-2 border-t border-white/8 pt-3 sm:hidden">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/5 px-3 py-2 font-mono text-xs text-zinc-200 hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-white/8 bg-white/5 px-3 py-2 font-mono text-xs text-zinc-200 hover:border-cyan-400/40 hover:text-cyan-400"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
