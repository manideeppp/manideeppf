import { motion } from "framer-motion";
import { Download, Mail, MapPin } from "lucide-react";
import { siteConfig } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { LinkedInIcon } from "../ui/SocialIcons";

export function ContactGrid() {
  return (
    <section id="contact" className="section-padding bg-[var(--color-bg-elevated)]">
      <div className="container-main">
        <SectionHeader
          label="Contact"
          title="Get in touch"
          subtitle="Reach out by email or LinkedIn — I typically respond within 24 hours."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Email */}
          <motion.a
            href={`mailto:${siteConfig.email}`}
            className="premium-card glass-hover rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            data-cursor
          >
            <Mail size={20} className="text-[var(--color-accent)]" />
            <p className="mt-3 text-xs text-[var(--color-text-subtle)]">Email</p>
            <p className="mt-1 text-sm font-medium break-all">{siteConfig.email}</p>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            href={siteConfig.social.linkedin}
            className="premium-card glass-hover rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            whileHover={{ y: -4 }}
            data-cursor
          >
            <LinkedInIcon size={20} className="text-[var(--color-accent)]" />
            <p className="mt-3 text-xs text-[var(--color-text-subtle)]">LinkedIn</p>
            <p className="mt-1 text-sm font-medium break-all">Connect on LinkedIn</p>
          </motion.a>

          {/* Resume */}
          <motion.a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-card glass-hover rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
            data-cursor
          >
            <Download size={20} className="text-[var(--color-accent)]" />
            <p className="mt-3 text-xs text-[var(--color-text-subtle)]">Resume</p>
            <p className="mt-1 text-sm font-medium">Download Resume</p>
          </motion.a>

          {/* Location */}
          <motion.div
            className="premium-card rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            <MapPin size={20} className="text-[var(--color-accent)]" />
            <p className="mt-3 text-xs text-[var(--color-text-subtle)]">Location</p>
            <p className="mt-1 text-sm font-medium">{siteConfig.location}</p>
          </motion.div>

          {/* Availability */}
          <motion.div
            className="premium-card rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2">
              <motion.span
                className="status-dot h-2.5 w-2.5 rounded-full bg-[var(--color-status)] shadow-[0_0_10px_var(--color-status-glow)]"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-medium text-[var(--color-status)]">{siteConfig.availability}</span>
            </div>
            <p className="mt-3 text-xs text-[var(--color-text-muted)]">
              Freelance, contract, and full-time opportunities welcome.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
