import { motion } from "framer-motion";
import { siteConfig } from "../../data/portfolio";

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[10001] flex flex-col items-center justify-center bg-[var(--color-bg)]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative text-center"
      >
        <motion.p
          className="mb-6 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-[var(--color-accent)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          Portfolio
        </motion.p>
        <motion.div
          className="font-display text-5xl font-bold text-gradient-shimmer md:text-7xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {siteConfig.name.split(" ")[0]}
        </motion.div>
        <motion.div
          className="mx-auto mt-4 h-px w-48 overflow-hidden bg-[var(--color-border)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent"
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ delay: 0.5, duration: 1.2, ease: "easeInOut", repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
      <motion.p
        className="mt-8 text-xs uppercase tracking-[0.2em] text-[var(--color-text-subtle)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        Curating experience
      </motion.p>
    </motion.div>
  );
}
