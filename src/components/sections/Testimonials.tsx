import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";
import { testimonials } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding">
      <div className="container-main">
        <SectionHeader
          label="Testimonials"
          title="What people say"
          subtitle="Kind words from colleagues and clients I've had the pleasure to work with."
        />

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="premium-card rounded-3xl p-8 md:p-12"
            >
              <Quote size={32} className="mb-6 text-[var(--color-accent)] opacity-50" />
              <blockquote className="text-lg leading-relaxed text-[var(--color-text)] md:text-xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-[var(--color-accent)]/40"
                />
                <div>
                  <p className="font-display font-bold">{current.name}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">{current.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <motion.button
              onClick={prev}
              className="premium-card flex h-10 w-10 items-center justify-center rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous testimonial"
              data-cursor
            >
              <ChevronLeft size={18} />
            </motion.button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? "w-6 bg-[var(--color-accent)]"
                      : "w-2 bg-[var(--color-border)]"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <motion.button
              onClick={next}
              className="premium-card flex h-10 w-10 items-center justify-center rounded-full"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next testimonial"
              data-cursor
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
