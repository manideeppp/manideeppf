import { motion } from "framer-motion";
import { Cloud, Monitor, Palette, Server } from "lucide-react";
import { expertise, siteConfig, stats } from "../../data/portfolio";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { SectionHeader } from "../ui/SectionHeader";

const iconMap: Record<string, typeof Monitor> = {
  Monitor,
  Server,
  Palette,
  Cloud,
};

export function Expertise() {
  return (
    <section id="about" className="relative py-16 sm:py-20 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-14">
        <SectionHeader
          label="About Me"
          title="Engineering Scalable Systems & Immersive Experiences"
          subtitle={siteConfig.tagline}
        />

        {/* Profile + Stats Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] p-3 backdrop-blur-md">
              <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-[var(--color-bg-elevated)]">
                <img
                  src="/manideep.png"
                  alt={siteConfig.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="font-display font-bold text-lg text-[var(--color-text)]">
                      {siteConfig.name}
                    </p>
                    <p className="text-xs text-[var(--color-accent-light)]">
                      SDE 1 @ Airtel Digital
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[var(--color-bg-elevated)]/80 border border-[var(--color-border)] text-[var(--color-text-muted)]">
                    {siteConfig.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Animated Stats */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="space-y-4 text-[var(--color-text-muted)] text-base sm:text-lg leading-relaxed"
            >
              <p>
                I&apos;m a Software Engineer at{" "}
                <span className="text-[var(--color-text)] font-medium">
                  Airtel Digital
                </span>{" "}
                and a Computer Science &amp; Engineering graduate from{" "}
                <span className="text-[var(--color-text)] font-medium">
                  NIT Rourkela
                </span>
                .
              </p>
              <p>
                My work sits at the intersection of{" "}
                <span className="text-[var(--color-accent-light)]">
                  Conversational Voice AI
                </span>
                ,{" "}
                <span className="text-[var(--color-accent-light)]">
                  Java &amp; Spring Boot backend architectures
                </span>
                , and{" "}
                <span className="text-[var(--color-accent-light)]">
                  cloud-native platforms
                </span>{" "}
                — alongside crafting modern, high-craft web applications.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 sm:p-5 hover:border-[var(--color-border-hover)] transition-colors"
                >
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text)]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-muted)]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Core Expertise Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {expertise.map((item, idx) => {
            const Icon = iconMap[item.icon] ?? Monitor;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 backdrop-blur-sm hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card-hover)] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)] mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--color-text)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
