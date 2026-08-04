import { motion } from "framer-motion";
import { fadeUp } from "../../lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      className="mb-16 max-w-2xl"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeUp}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-[var(--color-accent)] to-transparent" />
        <span className="font-body text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-muted)]">{subtitle}</p>
      )}
      <div className="section-divider mt-8 max-w-xs" />
    </motion.div>
  );
}
