import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, Globe, Layers } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { projects } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

function getCategoryIcon(category: string) {
  if (category.includes("AI")) return Cpu;
  if (category.includes("Cloud")) return Layers;
  if (category.includes("Web")) return Globe;
  return Code2;
}

function TiltProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const Icon = getCategoryIcon(project.category);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isFeatured = index === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: "transform 0.18s ease-out",
      }}
      className={`group relative rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden backdrop-blur-md hover:border-[var(--color-border-hover)] hover:shadow-[0_20px_60px_-20px_var(--color-accent-glow)] flex flex-col justify-between ${
        isFeatured ? "md:col-span-2" : ""
      }`}
    >
      {/* Visual Preview Header */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-[var(--color-bg-elevated)] border-b border-[var(--color-border)] p-6 flex flex-col justify-between">
        <div
          className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[var(--color-accent)]/15 blur-3xl group-hover:bg-[var(--color-accent)]/25 transition-colors duration-500"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between relative z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-bg-elevated)]/80 border border-[var(--color-border)] text-[var(--color-accent-light)]">
            <Icon className="w-3.5 h-3.5" />
            {project.category}
          </span>
          <span className="font-display text-xs tracking-widest uppercase text-[var(--color-text-subtle)]">
            0{index + 1}
          </span>
        </div>

        <div className="relative z-10">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text)] group-hover:text-[var(--color-accent-light)] transition-colors">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
        <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
          {project.description}
        </p>

        <div className="space-y-5">
          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-bg-elevated)]/60 text-[var(--color-text-muted)]"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action Links */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--color-border-subtle)]">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-light)] hover:text-[var(--color-text)] transition-colors"
                >
                  Live Demo
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
                >
                  Source Code
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function FeaturedWork() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-16 sm:py-20 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        <SectionHeader
          label="Selected Work"
          title="Featured Projects & Platforms"
          subtitle="Enterprise Voice AI, cloud infrastructure, and full-stack web applications."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                filter === cat
                  ? "bg-[var(--color-accent)] text-[var(--color-on-accent)] shadow-[0_0_20px_-4px_var(--color-accent-glow-strong)]"
                  : "border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <TiltProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
