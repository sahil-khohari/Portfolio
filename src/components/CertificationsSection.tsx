import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Clock,
  Cloud,
  Code2,
  Cpu,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import {
  certifications,
  type Certification,
  type CertificationCategory,
} from "../data/portfolioData";

type CertFilter = "All" | CertificationCategory;

const ALL_CERT_CATEGORIES: CertificationCategory[] = [
  "Cloud & DevOps",
  "Cybersecurity",
  "AI & Data",
  "Software Dev",
];

const CERT_CATEGORY_META: Record<
  CertificationCategory,
  {
    badge: string;
    iconColor: string;
    borderHover: string;
    icon: typeof Cloud;
  }
> = {
  "Cloud & DevOps": {
    badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    iconColor: "text-cyan-400",
    borderHover: "hover:border-cyan-400/40",
    icon: Cloud,
  },
  Cybersecurity: {
    badge: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    iconColor: "text-violet-400",
    borderHover: "hover:border-violet-400/40",
    icon: ShieldCheck,
  },
  "AI & Data": {
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    iconColor: "text-emerald-400",
    borderHover: "hover:border-emerald-400/40",
    icon: Cpu,
  },
  "Software Dev": {
    badge: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    iconColor: "text-cyan-400",
    borderHover: "hover:border-cyan-400/40",
    icon: Code2,
  },
};

const INITIAL_VISIBLE_LIMIT = 6;

function sortFeaturedFirst(list: Certification[]): Certification[] {
  return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<CertFilter>("All");
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const categoryCounts = ALL_CERT_CATEGORIES.reduce<
    Record<CertificationCategory, number>
  >(
    (acc, category) => {
      acc[category] = certifications.filter(
        (cert) => cert.category === category,
      ).length;
      return acc;
    },
    {
      "Cloud & DevOps": 0,
      Cybersecurity: 0,
      "AI & Data": 0,
      "Software Dev": 0,
    },
  );

  // Dynamically include categories that have entries in portfolioData.ts
  const availableCategories = ALL_CERT_CATEGORIES.filter(
    (category) => categoryCounts[category] > 0,
  );

  const filterTabs: { id: CertFilter; label: string; count: number }[] = [
    { id: "All", label: "All", count: certifications.length },
    ...availableCategories.map((category) => ({
      id: category,
      label: category,
      count: categoryCounts[category],
    })),
  ];

  const filteredCerts = sortFeaturedFirst(
    selectedCategory === "All"
      ? certifications
      : certifications.filter((cert) => cert.category === selectedCategory),
  );

  const hasOverflow = filteredCerts.length > INITIAL_VISIBLE_LIMIT;
  const visibleCerts =
    showAll || !hasOverflow
      ? filteredCerts
      : filteredCerts.slice(0, INITIAL_VISIBLE_LIMIT);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 sm:px-8"
    >
      {/* Header & Dynamic Category Filter Tabs */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
            04 // VERIFIED CREDENTIALS
          </p>
          <h2
            id="certifications-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Certifications Vault
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Industry-recognized cloud, cybersecurity, and data analytics
            credentials—structured to scale seamlessly as new certifications are
            added.
          </p>
        </motion.div>

        <div
          role="group"
          aria-label="Certification category filters"
          className="balanced-pill-group gap-2"
        >
          {filterTabs.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setSelectedCategory(tab.id);
                  setShowAll(false);
                }}
                className={`relative inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-white/8 bg-white/5 text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="certs-filter-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full border border-emerald-400/40 bg-emerald-500/15 shadow-[0_0_20px_-6px_rgba(16,185,129,0.55)]"
                    aria-hidden="true"
                  />
                )}
                <span>{tab.label}</span>
                <span className="text-[10px] text-zinc-400">({tab.count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Holographic / Foil-Shimmer Credential Cards */}
      <motion.div
        layout={!prefersReducedMotion}
        className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleCerts.map((cert) => {
            const meta = CERT_CATEGORY_META[cert.category];
            const CategoryIcon = meta.icon;

            return (
              <motion.article
                key={cert.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96 }
                }
                whileHover={
                  prefersReducedMotion ? undefined : { y: -4 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.28 }}
                className={`glass-card foil-card flex flex-col justify-between rounded-2xl p-6 transition-colors duration-300 ${meta.borderHover}`}
              >
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-zinc-900/80">
                      <CategoryIcon
                        className={`h-5 w-5 ${meta.iconColor}`}
                        aria-hidden="true"
                      />
                    </span>

                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {cert.featured && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-300"
                          title="Featured Certification"
                        >
                          <Award className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>Featured</span>
                        </span>
                      )}
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${meta.badge}`}
                      >
                        {cert.category}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-base leading-snug font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-300">
                    <BadgeCheck
                      className={`h-4 w-4 shrink-0 ${meta.iconColor}`}
                      aria-hidden="true"
                    />
                    <span>{cert.issuer}</span>
                  </p>

                  {(cert.issueDate || cert.credentialId) && (
                    <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-zinc-400">
                      {cert.issueDate && (
                        <span className="rounded-md border border-white/8 bg-white/5 px-2 py-0.5">
                          Issued: {cert.issueDate}
                        </span>
                      )}
                      {cert.credentialId && (
                        <span className="rounded-md border border-white/8 bg-white/5 px-2 py-0.5">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-6 border-t border-white/8 pt-4">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2 font-mono text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-300/60 hover:bg-cyan-500/20 hover:text-white"
                    >
                      <span>View / Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-xl border border-white/8 bg-zinc-900/60 px-4 py-2 font-mono text-xs text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Credential Link Pending</span>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Smart Expand / Collapse Drawer when > 6 certificates */}
      {hasOverflow && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="glass-card-interactive inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 font-mono text-xs font-medium text-zinc-200 hover:border-emerald-400/45 hover:text-emerald-300"
          >
            <span>
              {showAll
                ? "Show Top 6 Featured"
                : `Show All Certifications (${filteredCerts.length})`}
            </span>
            {showAll ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
