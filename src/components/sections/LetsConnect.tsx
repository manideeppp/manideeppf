// import { motion } from "framer-motion";
// import { Mail } from "lucide-react";
// import { siteConfig } from "../../data/portfolio";
// import { Button } from "../ui/Button";
// import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

// const socials = [
//   { icon: GitHubIcon, href: siteConfig.social.github, label: "GitHub" },
//   { icon: LinkedInIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
//   {
//     icon: Mail,
//     href: `mailto:${siteConfig.social.email}`,
//     label: "Email",
//   },
// ];

// export function LetsConnect() {
//   return (
//     <section id="connect" className="section-padding">
//       <motion.div
//         className="container-main relative overflow-hidden rounded-3xl p-10 md:p-20"
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
//       >
//         <div
//           className="absolute inset-0"
//           style={{
//             background:
//               "radial-gradient(ellipse at 20% 0%, rgba(56,189,248,0.12), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(129,140,248,0.1), transparent 50%)",
//           }}
//         />

//         <div className="premium-card absolute inset-0 rounded-3xl" />
//         <div className="absolute inset-x-8 top-0 section-divider md:inset-x-16" />

//         <div className="relative text-center">
//           <motion.p
//             className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-accent)]"
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//           >
//             Let&apos;s Connect
//           </motion.p>

//           <motion.h2
//             className="font-display text-4xl font-bold md:text-6xl"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.1 }}
//           >
//             Let&apos;s build
//             <br />
//             <span className="text-gradient-shimmer">
//               impactful products
//             </span>
//           </motion.h2>

//           <motion.p
//             className="mx-auto mt-5 max-w-2xl text-[var(--color-text-muted)] leading-relaxed"
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//           >
//             Open to software engineering opportunities, freelance projects,
//             and collaborations in backend development, cloud platforms,
//             conversational AI, and scalable distributed systems.
//           </motion.p>

//           <motion.div
//             className="mt-10 flex flex-wrap justify-center gap-4"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.3 }}
//           >
//             <Button
//               href={`mailto:${siteConfig.social.email}`}
//               size="lg"
//             >
//               Get In Touch
//             </Button>
//           </motion.div>

//           <motion.div
//             className="mt-12 flex justify-center gap-4"
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.4 }}
//           >
//             {socials.map(({ icon: Icon, href, label }) => (
//               <motion.a
//                 key={label}
//                 href={href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label={label}
//                 className="premium-card flex h-14 w-14 items-center justify-center rounded-2xl text-[var(--color-text-muted)]"
//                 whileHover={{
//                   y: -6,
//                   scale: 1.08,
//                   color: "var(--color-accent-light)",
//                   boxShadow: "var(--shadow-glow)",
//                 }}
//                 whileTap={{ scale: 0.95 }}
//                 data-cursor
//               >
//                 <Icon size={22} />
//               </motion.a>
//             ))}
//           </motion.div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";

import { siteConfig } from "../../data/portfolio";
import { Button } from "../ui/Button";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

const socials = [
  {
    icon: GitHubIcon,
    href: siteConfig.social.github,
    label: "GitHub",
  },
  {
    icon: LinkedInIcon,
    href: siteConfig.social.linkedin,
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: `mailto:${siteConfig.social.email}`,
    label: "Email",
  },
];

export function LetsConnect() {
  return (
    <section id="connect" className="section-padding">
      <motion.div
        className="container-main relative overflow-hidden rounded-3xl p-10 md:p-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        {/* Background Glow */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 0%, rgba(56,189,248,0.12), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(129,140,248,0.1), transparent 50%)",
          }}
        />

        <div className="premium-card absolute inset-0 rounded-3xl" />
        <div className="absolute inset-x-8 top-0 section-divider md:inset-x-16" />

        <div className="relative text-center">
          <motion.p
            className="mb-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-[var(--color-accent)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            LET&apos;S CONNECT
          </motion.p>

          <motion.h2
            className="font-display text-4xl font-bold md:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Let&apos;s build
            <br />
            <span className="text-gradient-shimmer">
              impactful products
            </span>
          </motion.h2>

          <motion.p
            className="mx-auto mt-6 max-w-3xl leading-relaxed text-[var(--color-text-muted)]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Software Engineer with 2+ years of experience building
            scalable backend systems, cloud platforms, and AI-powered
            applications. Open to exciting engineering opportunities,
            collaborations, and impactful projects.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Button
              href={siteConfig.resumeUrl}
              size="lg"
            >
              <Download size={18} />
              Download Resume
            </Button>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            className="mt-12 flex justify-center gap-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="premium-card flex h-16 w-16 items-center justify-center rounded-2xl text-[var(--color-text-muted)]"
                whileHover={{
                  y: -6,
                  scale: 1.08,
                  color: "var(--color-accent-light)",
                  boxShadow: "var(--shadow-glow)",
                }}
                whileTap={{ scale: 0.95 }}
                data-cursor
              >
                <Icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}