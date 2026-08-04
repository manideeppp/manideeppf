import { motion } from "framer-motion";
import { hobbies } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "../../lib/utils";

const sizeClasses = {
  small: "col-span-1 row-span-1",
  medium: "col-span-1 row-span-2 sm:col-span-1",
  large: "col-span-2 row-span-2 sm:col-span-2",
};

export function BeyondTheCode() {
  return (
    <section id="beyond" className="section-padding">
      <div className="container-main">
        <SectionHeader
          label="Beyond the Code"
          title="The human behind the screen"
          subtitle="What fuels my creativity when I'm not pushing commits."
        />

        <div className="grid auto-rows-[120px] grid-cols-2 gap-4 sm:grid-cols-4 md:auto-rows-[140px]">
          {hobbies.map((hobby, i) => (
            <motion.div
              key={hobby.title}
              className={cn(
                "premium-card relative overflow-hidden rounded-2xl p-5 flex flex-col justify-end transition-all duration-400 hover:border-[var(--color-border-hover)]",
                sizeClasses[hobby.size]
              )}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              data-cursor
            >
              <span className="absolute top-4 right-4 text-3xl opacity-60">{hobby.emoji}</span>
              <h3 className="font-display text-lg font-bold">{hobby.title}</h3>
              <p className="text-xs text-[var(--color-text-muted)]">{hobby.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
