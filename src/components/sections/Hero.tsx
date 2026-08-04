import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig, typewriterPhrases } from "../../data/portfolio";
import { Button } from "../ui/Button";
import { GradientMesh } from "../effects/GradientMesh";

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typewriterPhrases[phraseIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setPhraseIndex((i) => (i + 1) % typewriterPhrases.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex]);

  return (
    <section className="relative flex min-h-screen items-center section-padding pt-32">
      <GradientMesh />

      <div className="container-main relative grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="premium-card mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-status)]/20 px-5 py-2.5 text-xs tracking-wide text-[var(--color-text-muted)]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-status)] opacity-60" />
              <span className="status-dot relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-status)] shadow-[0_0_10px_var(--color-status-glow)]" />
            </span>
            Available for new projects
          </motion.div>

          <p className="mb-3 font-body text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-text-subtle)]">
            {siteConfig.title}
          </p>

          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl lg:text-[5.5rem]">
            {siteConfig.name.split(" ")[0]}
            <br />
            <span className="text-gradient-shimmer">{siteConfig.name.split(" ")[1]}</span>
          </h1>

          <p className="mt-5 max-w-md font-display text-lg font-medium leading-snug text-[var(--color-text-muted)] md:text-xl">
            {siteConfig.tagline}
          </p>

          <div className="mt-5 h-7 font-mono text-base tracking-wide text-[var(--color-accent-light)]">
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="text-[var(--color-accent)]"
            >
              |
            </motion.span>
          </div>

          <p className="mt-6 max-w-lg text-[var(--color-text-muted)] leading-relaxed">
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button href="#work" size="lg" data-cursor>
              View Work
            </Button>
            <Button href="#contact" variant="secondary" size="lg" data-cursor>
              Let&apos;s Connect
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative h-72 w-72 md:h-96 md:w-96">
            {/* Outer glow */}
            <div
              className="absolute -inset-4 rounded-full opacity-40 blur-2xl"
              style={{ background: "radial-gradient(circle, var(--color-accent-glow), transparent 70%)" }}
            />
            <motion.div
              className="absolute inset-0 rounded-full p-[2px]"
              style={{
                background:
                  "conic-gradient(from 0deg, #7dd3fc, #38bdf8, #818cf8, #a5b4fc, #7dd3fc)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-[2px] overflow-hidden rounded-full bg-[var(--color-bg)]">
              <img
  src="/manideep.png"
  alt={siteConfig.name}
className="h-full w-full object-cover object-[center_10%] scale-105"
/>
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/60 via-transparent to-transparent" />
            </div>
            <motion.div
              className="premium-card absolute -right-2 -bottom-2 rounded-2xl px-5 py-3.5 md:-right-4 md:-bottom-4"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[0.65rem] uppercase tracking-widest text-[var(--color-text-subtle)]">
                Based in
              </p>
              <p className="font-display text-sm font-semibold text-[var(--color-accent-light)]">
                {siteConfig.location}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#stats"
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[var(--color-text-subtle)]"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown size={16} className="text-[var(--color-accent)]" />
      </motion.a>
    </section>
  );
}
