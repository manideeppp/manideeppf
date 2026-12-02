import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Globe, Mail, MapPin } from "lucide-react";
import { siteConfig } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export function ContactGrid() {
  const contactCards = [
    {
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
    },
    {
      label: "GitHub",
      value: "github.com/manideeppp",
      href: siteConfig.social.github,
      icon: Code2,
    },
    {
      label: "LinkedIn",
      value: "LinkedIn Profile",
      href: siteConfig.social.linkedin,
      icon: Globe,
    },
    {
      label: "Location",
      value: siteConfig.location,
      href: "",
      icon: MapPin,
    },
  ];

  return (
    <section id="contact" className="relative py-16 sm:py-20 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        <SectionHeader
          label="Get In Touch"
          title="Let's Connect"
          subtitle="Reach out directly via email or connect on GitHub and LinkedIn."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            const inner = (
              <div className="group flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 sm:p-6 backdrop-blur-md shadow-[var(--shadow-card)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-card-hover)] transition-all duration-300">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)] shadow-sm group-hover:scale-105 transition-transform shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                      {card.label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[var(--color-text)] truncate">
                      {card.value}
                    </p>
                  </div>
                </div>
                {card.href && (
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2" />
                )}
              </div>
            );

            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      card.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
