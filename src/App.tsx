import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { AboutBento } from "./components/AboutBento";
import { CertificationsSection } from "./components/CertificationsSection";
import { ContactSection } from "./components/ContactSection";
import { CustomCursor } from "./components/CustomCursor";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Preloader } from "./components/Preloader";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";

function ScrollProgressBar() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-emerald-400 to-violet-400 shadow-[0_0_12px_rgba(6,182,212,0.75)]"
    />
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090B] text-zinc-100 cyber-grid-bg">
        <Preloader />
        <ScrollProgressBar />
        <CustomCursor />

        {/* Skip link for keyboard navigation */}
        <a
          href="#main-content"
          className="visually-hidden fixed top-4 left-4 z-[70] rounded-full bg-cyan-400 px-4 py-2 font-mono text-xs font-semibold text-zinc-950 shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <Hero />
          <AboutBento />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsSection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
