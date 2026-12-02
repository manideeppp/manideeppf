import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap } from "lucide-react";
import { useEffect, useRef } from "react";
import { journey } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !lineRef.current || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="relative py-16 sm:py-20 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        <SectionHeader
          label="Experience & Education"
          title="Career Timeline"
          subtitle="From Computer Science foundations at NIT Rourkela to building enterprise Voice AI & cloud platforms."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12 space-y-12">
          {/* Background track */}
          <div
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-px bg-[var(--color-border)]"
            aria-hidden="true"
          />
          {/* Animated GSAP progress line */}
          <div
            ref={lineRef}
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent-secondary)] to-[var(--color-accent-light)] origin-top"
            aria-hidden="true"
          />

          {journey.map((item, idx) => {
            const isEducation = item.role.toLowerCase().includes("b.tech");
            const Icon = isEducation ? GraduationCap : Briefcase;

            return (
              <motion.div
                key={`${item.year}-${item.org}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute -left-8 sm:-left-12 top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-[var(--color-border-hover)] bg-[var(--color-bg-elevated)] flex items-center justify-center text-[var(--color-accent)] shadow-[0_0_20px_-4px_var(--color-accent-glow-strong)]">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 sm:p-8 backdrop-blur-sm hover:border-[var(--color-border-hover)] transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/25 text-[var(--color-accent-light)]">
                      {item.year}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[var(--color-text-muted)]">
                      {item.org}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--color-text)] mb-4">
                    {item.role}
                  </h3>

                  {Array.isArray(item.description) ? (
                    <ul className="space-y-2.5 text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                      {item.description.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
