import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { siteConfig, navLinks } from "../../data/portfolio";
import { useTheme } from "../../context/ThemeContext";
import { cn } from "../../lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.92]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 1]);

  return (
    <>
      <motion.header
        className="fixed top-0 right-0 left-0 z-50 px-5 py-4 md:px-8"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="absolute inset-0 glass"
          style={{ opacity: bgOpacity }}
        />
        <motion.div
          className="absolute inset-x-0 bottom-0 section-divider"
          style={{ opacity: borderOpacity }}
        />
        <nav className="container-main relative flex items-center justify-between">
          <a href="#" className="group font-display text-lg font-bold tracking-tight">
            <span className="text-gradient">MR</span>
            <span className="hidden text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-text)] sm:inline">
              .dev
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:gap-10 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent-light)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="glass flex h-9 w-9 items-center justify-center rounded-xl text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a
              href="#contact"
              className="btn-premium hidden rounded-xl px-5 py-2.5 text-sm font-semibold tracking-wide sm:inline-block"
            >
              Get in Touch
            </a>
            <button
              className="glass flex h-9 w-9 items-center justify-center rounded-xl md:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <motion.div
        className={cn(
          "fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[var(--color-bg)]/95 backdrop-blur-2xl md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35 }}
      >
        {navLinks.map((link, i) => (
          <motion.a
            key={link.href}
            href={link.href}
            className="font-display text-2xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: open ? 1 : 0, y: open ? 0 : 20 }}
            transition={{ delay: open ? i * 0.05 : 0 }}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </motion.a>
        ))}
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-[var(--color-accent)]"
          onClick={() => setOpen(false)}
        >
          {siteConfig.email}
        </a>
      </motion.div>
    </>
  );
}
