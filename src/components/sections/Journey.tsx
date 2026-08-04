import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { journey } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="journey"
      className="section-padding bg-[var(--color-bg-elevated)]"
    >
      <div className="container-main">
        <SectionHeader
          label="My Journey"
          title="Milestones & turning points"
          subtitle="From university halls to shipping products used by millions."
        />

        <div ref={ref} className="relative">
          <div className="absolute top-0 left-6 h-full w-px bg-[var(--color-border)] md:left-1/2 md:-translate-x-px">
            <motion.div
              className="w-full bg-gradient-to-b from-[var(--color-accent)] to-[var(--color-accent-secondary)]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12">
            {journey.map((item, i) => (
              <motion.div
                key={item.year}
                className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="hidden flex-1 md:block" />

                <motion.div
                  className="absolute left-6 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg-elevated)] shadow-[0_0_12px_var(--color-accent-glow)] md:left-1/2"
                  whileInView={{ scale: [0, 1.3, 1] }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.1 + 0.2,
                  }}
                />

                <div className="ml-14 flex-1 md:ml-0">
                  <motion.div
                    className="premium-card rounded-2xl p-6 md:max-w-md"
                    whileHover={{
                      y: -4,
                      boxShadow: "var(--shadow-glow)",
                    }}
                    data-cursor
                  >
                    <span className="font-display text-sm font-bold text-[var(--color-accent)]">
                      {item.year}
                    </span>

                    <h3 className="mt-1 font-display text-lg font-bold">
                      {item.role}
                    </h3>

                    <p className="text-sm text-[var(--color-accent-light)]">
                      {item.org}
                    </p>

                    {Array.isArray(item.description) ? (
                      <ul className="mt-4 space-y-2">
                        {item.description.map((point, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-sm text-[var(--color-text-muted)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-accent)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}