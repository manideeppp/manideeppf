import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { siteConfig, navLinks } from "../../data/portfolio";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

const socialIcons = [
  { icon: GitHubIcon, href: siteConfig.social.github, label: "GitHub" },
  { icon: LinkedInIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
 // { icon: TwitterIcon, href: siteConfig.social.twitter, label: "Twitter" },
  { icon: Mail, href: siteConfig.social.email, label: "Email" },
];

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-[var(--color-border)] px-5 py-12 md:px-8">
      <div className="container-main">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl font-bold">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {siteConfig.title} 
            </p>
          </div>

          <ul className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-10 w-10 items-center justify-center rounded-xl text-[var(--color-text-muted)]"
                whileHover={{ y: -3, color: "var(--color-accent-light)", boxShadow: "var(--shadow-glow)" }}
                data-cursor
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-[var(--color-border)] pt-8">
          <p className="text-xs text-[var(--color-text-subtle)]">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <motion.button
            onClick={scrollTop}
            className="glass flex items-center gap-2 rounded-lg px-4 py-2 text-xs text-[var(--color-text-muted)]"
            whileHover={{ y: -2 }}
            data-cursor
          >
            Back to top
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
