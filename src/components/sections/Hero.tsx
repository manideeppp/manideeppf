import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import { siteConfig, typewriterPhrases } from "../../data/portfolio";

const HeroScene3D = lazy(() =>
  import("../effects/HeroScene3D").then((m) => ({
    default: m.HeroScene3D,
  }))
);

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 pb-14 px-5 sm:px-8"
    >
      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 space-y-6 relative z-20">
          {/* Status & Location Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-3 px-4 py-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] backdrop-blur-md text-xs sm:text-sm text-[var(--color-text-muted)] shadow-sm"
          >
            <span className="inline-flex items-center gap-2 text-[var(--color-text)] font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-status)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-status)]" />
              </span>
              {siteConfig.availability}
            </span>
            <span className="text-[var(--color-border)]">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--color-accent-light)]" />
              {siteConfig.location}
            </span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--color-text)]">
              {siteConfig.name.split(" ").slice(0, 2).join(" ")}{" "}
              <span className="block sm:inline bg-gradient-to-r from-[#F87171] via-[#EF4444] to-[#DC2626] bg-clip-text text-transparent">
                {siteConfig.name.split(" ").slice(2).join(" ")}
              </span>
            </h1>
          </motion.div>

          {/* Animated Role */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-8 flex items-center text-base sm:text-xl font-medium text-[var(--color-accent-light)]"
          >
            <motion.span
              key={phraseIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
            >
              {typewriterPhrases[phraseIndex]}
            </motion.span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-xl leading-relaxed"
          >
            {siteConfig.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#EF4444] to-[#DC2626] border border-[#F87171]/40 text-white font-semibold text-sm sm:text-base shadow-[0_10px_28px_-6px_rgba(239,68,68,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] backdrop-blur-md text-[var(--color-text)] font-medium text-sm sm:text-base hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card-hover)] transition-all duration-200 shadow-sm"
            >
              <Mail className="w-4 h-4 text-[var(--color-accent-secondary)]" />
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Column: 3D Monitor Stage */}
        <div className="lg:col-span-5 lg:-ml-8 h-[340px] sm:h-[420px] lg:h-[500px] w-full relative z-10">
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-[#EF4444]/20 blur-3xl animate-pulse" />
              </div>
            }
          >
            <HeroScene3D />
          </Suspense>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
