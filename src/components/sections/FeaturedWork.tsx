


import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "../ui/SocialIcons";
import { useState } from "react";
import { projects } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "../../lib/utils";

export function FeaturedWork() {
  const [active, setActive] = useState("All");

  const getScreenshotUrl = (websiteUrl: string) =>
    `https://api.microlink.io/?url=${encodeURIComponent(
      websiteUrl
    )}&screenshot=true&meta=false&embed=screenshot.url`;

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];

  return (
    <section
      id="work"
      className="section-padding bg-[var(--color-bg-elevated)]"
    >
      <div className="container-main">
        <SectionHeader
          label="Featured Work"
          title="Selected Projects"
          subtitle="A collection of cloud, AI, voice automation, and full-stack applications built across internships, professional work, and freelance engagements."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active === cat
                  ? "btn-premium rounded-full px-5 py-2.5 text-sm font-semibold"
                  : "premium-card rounded-full px-5 py-2.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-cursor
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]"
                data-cursor
              >
                {/* Project Image */}
                <div className="aspect-[16/10] overflow-hidden">
                  {project.websiteUrl ? (
                    <motion.img
                      src={getScreenshotUrl(project.websiteUrl)}
                      alt={project.title}
                      className="h-full w-full object-cover"
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.5 }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-purple-500/10">
                      <h3 className="text-2xl font-bold text-[var(--color-text)]">
                        {project.title}
                      </h3>
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-accent-light)]">
                    {project.category}
                  </span>

                  <h3 className="mt-2 font-display text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-elevated)] px-2.5 py-1 text-xs text-[var(--color-accent-light)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-5 flex flex-wrap gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-[var(--color-text)] transition-colors hover:text-[var(--color-accent-light)]"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm text-[var(--color-text)] transition-colors hover:text-[var(--color-accent-light)]"
                      >
                        <GitHubIcon size={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}