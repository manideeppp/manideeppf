import { motion } from "framer-motion";
import { SectionHeader } from "../ui/SectionHeader";
import { fadeUp } from "../../lib/utils";

export function Expertise() {
  return (
    <section id="about" className="section-padding">
      <div className="container-main">
        <SectionHeader
          label="About Me"
          title="Who I Am"
          subtitle="A glimpse into my journey as a Software Engineer."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="premium-card rounded-2xl p-8 md:p-10"
        >
          <p className="text-lg leading-relaxed text-[var(--color-text-muted)]">
            Software Engineer with 2+ years of experience building scalable
            backend systems, cloud platforms, and AI-powered applications.
            Currently at Airtel Digital, I work on conversational AI and cloud
            infrastructure, leveraging Java, Spring Boot, and Large Language
            Models (LLMs) to create reliable and impactful user experiences.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-[var(--color-text-muted)]">
            Passionate about solving complex engineering challenges,
            optimizing system performance, and building intelligent solutions
            that deliver real-world business impact. My interests span backend
            engineering, distributed systems, cloud-native architectures, and
            AI-driven products.
          </p>
        </motion.div>
      </div>
    </section>
  );
}