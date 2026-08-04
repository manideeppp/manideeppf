import { motion } from "framer-motion";
import { stats } from "../../data/portfolio";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { staggerContainer, fadeUp } from "../../lib/utils";

export function Stats() {
  return (
    <section id="stats" className="section-padding">
      <div className="section-divider container-main mb-16" />
      <motion.div
        className="container-main grid grid-cols-2 gap-10 md:grid-cols-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative text-center"
          >
            {i > 0 && (
              <div className="absolute top-1/2 -left-5 hidden h-8 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[var(--color-border-hover)] to-transparent md:block" />
            )}
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            <p className="mt-3 text-xs font-medium uppercase tracking-widest text-[var(--color-text-subtle)]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
      <div className="section-divider container-main mt-16" />
    </section>
  );
}
