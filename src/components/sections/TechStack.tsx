import { motion } from "framer-motion";
import { techStack } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { TechSphereMarquee } from "./TechSphere";

export function TechStack() {
  return (
    <section id="stack" className="section-padding overflow-hidden">
      <div className="container-main">
        <SectionHeader
          label="Tech Stack"
          title="Tools of the trade"
          subtitle="Technologies I reach for to build fast, reliable, and beautiful products."
        />

        <div className="space-y-4">
          {Object.entries(techStack).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3 className="mb-1 px-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                {category}
              </h3>
              <TechSphereMarquee items={items} reverse={i % 2 === 1} duration={28 + i * 4} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
