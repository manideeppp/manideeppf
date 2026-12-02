import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { techStack, type TechItem } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

const categories = Object.keys(techStack);

const DEVICON_MAP: Record<string, { path: string; invert?: boolean }> = {
  java: { path: "java/java-original.svg" },
  python: { path: "python/python-original.svg" },
  cplusplus: { path: "cplusplus/cplusplus-original.svg" },
  c: { path: "c/c-original.svg" },
  typescript: { path: "typescript/typescript-original.svg" },
  react: { path: "react/react-original.svg" },
  framer: { path: "framermotion/framermotion-original.svg", invert: true },
  tailwindcss: { path: "tailwindcss/tailwindcss-original.svg" },
  threedotjs: { path: "threejs/threejs-original.svg", invert: true },
  nodedotjs: { path: "nodejs/nodejs-original.svg" },
  springboot: { path: "spring/spring-original.svg" },
  swagger: { path: "swagger/swagger-original.svg" },
  openai: { path: "openal/openal-original.svg", invert: true },
  postgresql: { path: "postgresql/postgresql-original.svg" },
  mongodb: { path: "mongodb/mongodb-original.svg" },
  git: { path: "git/git-original.svg" },
  visualstudiocode: { path: "vscode/vscode-original.svg" },
  intellijidea: { path: "intellij/intellij-original.svg" },
  postman: { path: "postman/postman-original.svg" },
  grafana: { path: "grafana/grafana-original.svg" },
  kibana: { path: "kibana/kibana-original.svg" },
  docker: { path: "docker/docker-original.svg" },
  kubernetes: { path: "kubernetes/kubernetes-original.svg" },
  vercel: { path: "vercel/vercel-original.svg", invert: true },
  sonarqube: { path: "sonarqube/sonarqube-original.svg" },
  linux: { path: "linux/linux-original.svg" },
};

function getDeviconUrl(slug: string) {
  const entry = DEVICON_MAP[slug];
  if (entry) {
    return {
      url: `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${entry.path}`,
      invert: Boolean(entry.invert),
    };
  }
  return {
    url: `https://cdn.simpleicons.org/${slug}/FFFFFF`,
    invert: false,
  };
}

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const activeItems = techStack[activeCategory] ?? [];
  const [selectedTech, setSelectedTech] = useState<TechItem>(activeItems[0]);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [angleOffset, setAngleOffset] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    setSelectedTech((techStack[activeCategory] ?? [])[0]);
  }, [activeCategory]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Pause animations when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || isPaused || !isVisible) return;

    const animate = (time: number) => {
      if (lastTimeRef.current) {
        const dt = (time - lastTimeRef.current) / 1000;
        setAngleOffset((prev) => (prev + dt * 14) % 360);
      }
      lastTimeRef.current = time;
      rafRef.current = requestAnimationFrame(animate);
    };

    lastTimeRef.current = 0;
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused, isVisible]);

  const radiusX = isMobile ? 135 : 215;
  const radiusY = isMobile ? 88 : 132;

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative pt-28 pb-24 scroll-mt-20 px-5 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <SectionHeader
          label="Technology Ecosystem"
          title="Tools & Stack I Build With"
          subtitle="Select a category and hover or click any node in the 3D orbit."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text)] border border-[var(--color-border)] bg-[var(--color-bg-card)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tech-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#EF4444] to-[#DC2626] border border-[#F87171]/40 -z-10 shadow-sm"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Left Side Panel + Right 3D Orbit */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side Panel */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              {selectedTech && (
                <motion.div
                  key={selectedTech.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 sm:p-8 backdrop-blur-md space-y-5 shadow-[0_12px_40px_-15px_rgba(239,68,68,0.2)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#121218] border border-[var(--color-border-hover)] flex items-center justify-center shrink-0">
                      {(() => {
                        const icon = getDeviconUrl(selectedTech.slug);
                        return !imgErrors[selectedTech.slug] ? (
                          <img
                            src={icon.url}
                            alt={selectedTech.name}
                            className={`w-8 h-8 object-contain ${
                              icon.invert ? "invert" : ""
                            }`}
                            onError={() =>
                              setImgErrors((prev) => ({
                                ...prev,
                                [selectedTech.slug]: true,
                              }))
                            }
                          />
                        ) : (
                          <span className="font-display font-bold text-sm text-[#F87171]">
                            {selectedTech.name.slice(0, 2).toUpperCase()}
                          </span>
                        );
                      })()}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--color-text)]">
                        {selectedTech.name}
                      </h3>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EF4444]/15 border border-[#EF4444]/30 text-[#F87171]">
                        {selectedTech.proficiency}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                    {selectedTech.usage}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right 3D Tilted Orbit Stage */}
          <div
            className="lg:col-span-7 order-1 lg:order-2 relative mx-auto flex flex-col items-center justify-center h-[410px] sm:h-[470px] w-full max-w-[560px]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* True SVG Ellipse Orbit (back half faded behind center, front half brighter) */}
            <svg
              width={radiusX * 2 + 4}
              height={radiusY * 2 + 4}
              viewBox={`0 0 ${radiusX * 2 + 4} ${radiusY * 2 + 4}`}
              className="absolute pointer-events-none z-[12]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.14" />
                  <stop offset="50%" stopColor="#EF4444" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity="0.65" />
                </linearGradient>
              </defs>
              <ellipse
                cx={radiusX + 2}
                cy={radiusY + 2}
                rx={radiusX}
                ry={radiusY}
                fill="none"
                stroke="url(#orbitGrad)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
            </svg>

            {/* Center Category Hub with Pulsing Glow & Rotating Ring */}
            <div className="relative z-[18] flex items-center justify-center">
              <div
                className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#EF4444]/20 blur-xl animate-pulse pointer-events-none"
                aria-hidden="true"
              />
              <motion.div
                animate={isVisible ? { rotate: 360 } : undefined}
                transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
                className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-dashed border-[#EF4444]/45 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[var(--color-bg-elevated)]/95 backdrop-blur-xl border border-[var(--color-border-hover)] shadow-[0_0_32px_-6px_rgba(239,68,68,0.45)] flex flex-col items-center justify-center text-center p-2">
                <span className="text-[8px] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                  Stack
                </span>
                <span className="font-display font-bold text-[11px] sm:text-xs text-[var(--color-text)] mt-0.5">
                  {activeCategory}
                </span>
              </div>
            </div>

            {/* 3D Depth-Scaled Nodes */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {activeItems.map((tech, idx) => {
                  const angleDeg =
                    (idx / activeItems.length) * 360 + angleOffset - 90;
                  const rad = (angleDeg * Math.PI) / 180;
                  const x = Math.cos(rad) * radiusX;
                  const y = Math.sin(rad) * radiusY;
                  // Depth factor: -1 (back) to +1 (front)
                  const depth = Math.sin(rad);
                  const norm = (depth + 1) / 2;
                  const scale = 0.7 + norm * 0.38;
                  const opacity = 0.5 + norm * 0.5;
                  const zIndex = depth < 0 ? 10 : 25 + Math.round(norm * 10);
                  const isSelected = selectedTech?.name === tech.name;
                  const icon = getDeviconUrl(tech.slug);

                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onClick={() => {
                        setSelectedTech(tech);
                        setIsPaused(true);
                      }}
                      onMouseEnter={() => setSelectedTech(tech)}
                      aria-label={tech.name}
                      className="absolute top-1/2 left-1/2 flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                      style={{
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`,
                        opacity,
                        zIndex: isSelected ? 40 : zIndex,
                      }}
                    >
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#121218] border flex items-center justify-center transition-all duration-200 ${
                          isSelected
                            ? "border-[#EF4444] shadow-[0_0_24px_rgba(239,68,68,0.6)]"
                            : "border-[var(--color-border)] hover:border-[#EF4444]"
                        }`}
                      >
                        {!imgErrors[tech.slug] ? (
                          <img
                            src={icon.url}
                            alt={tech.name}
                            loading="lazy"
                            onError={() =>
                              setImgErrors((prev) => ({
                                ...prev,
                                [tech.slug]: true,
                              }))
                            }
                            className={`w-6 h-6 sm:w-7 sm:h-7 object-contain pointer-events-none ${
                              icon.invert ? "invert" : ""
                            }`}
                          />
                        ) : (
                          <span className="font-display font-bold text-xs text-[#F87171]">
                            {tech.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <span
                        className={`whitespace-nowrap px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold border transition-all ${
                          isSelected
                            ? "bg-[var(--color-bg-elevated)] text-[var(--color-accent)] border-[#EF4444] shadow-[0_0_14px_rgba(239,68,68,0.45)]"
                            : "bg-[var(--color-bg-elevated)]/90 text-[var(--color-text)] border-[var(--color-border)]"
                        }`}
                      >
                        {tech.name}
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <p className="text-center text-xs text-[var(--color-text-subtle)]">
          Hover or click any technology to view details
        </p>
      </div>
    </section>
  );
}
