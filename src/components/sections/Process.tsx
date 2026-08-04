import { motion } from "framer-motion";
import { process } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { staggerContainer, fadeUp } from "../../lib/utils";

export function Process() {
  return (
    <section id="process" className="section-padding bg-[var(--color-bg-elevated)]">
      <div className="container-main">
        <SectionHeader
          label="How I Work"
          title="From idea to impact"
          subtitle="A proven workflow that keeps projects on track and stakeholders aligned."
        />

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {process.map((step, i) => (
            <motion.div
              key={step.title}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {i < process.length - 1 && (
                <div className="absolute top-8 right-0 hidden h-px w-full translate-x-1/2 bg-gradient-to-r from-[var(--color-accent)] to-transparent lg:block" />
              )}
              <div className="premium-card rounded-2xl p-6 transition-all duration-400 hover:border-[var(--color-border-hover)]" data-cursor>
                <span className="font-display text-3xl font-bold text-gradient">{step.step}</span>
                <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
