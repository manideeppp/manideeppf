import { motion } from "framer-motion";
import type { TechItem } from "../../data/portfolio";

/** Pick icon color for max contrast on the light inner disc */
function getIconColor(tech: TechItem): string {
  const useBlack = new Set(["E8E8E8", "C9C9C9", "FFFFFF"]);
  if (useBlack.has(tech.color)) return "000000";
  return tech.color;
}

interface TechSphereProps {
  tech: TechItem;
}

export function TechSphere({ tech }: TechSphereProps) {
  const iconColor = getIconColor(tech);

  return (
    <motion.div
      className="group relative flex shrink-0 flex-col items-center gap-3"
      whileHover={{ y: -8, scale: 1.06 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      data-cursor
    >
      <div
        className="relative flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-full md:h-24 md:w-24"
        style={{
          background: `
            radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18) 0%, transparent 45%),
            radial-gradient(circle at 50% 100%, rgba(0,0,0,0.35) 0%, transparent 55%),
            linear-gradient(145deg, #${tech.color}cc 0%, #${tech.color}66 50%, #121218 100%)
          `,
          boxShadow: `
            inset 0 2px 4px rgba(255,255,255,0.15),
            inset 0 -6px 12px rgba(0,0,0,0.3),
            0 10px 28px -8px rgba(0,0,0,0.55),
            0 0 0 1px rgba(255,255,255,0.08),
            0 0 40px -10px #${tech.color}88
          `,
        }}
      >
        {/* Bright inner disc — icons sit here for clarity */}
        <div
          className="relative flex h-[68%] w-[68%] items-center justify-center rounded-full bg-[#f8f7f4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]"
        >
          <img
            src={`https://cdn.simpleicons.org/${tech.slug}/${iconColor}`}
            alt={tech.name}
            width={40}
            height={40}
            className="h-9 w-9 object-contain md:h-11 md:w-11"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <span className="text-center text-[0.7rem] font-medium tracking-wide text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-accent-light)]">
        {tech.name}
      </span>
    </motion.div>
  );
}

interface MarqueeRowProps {
  items: TechItem[];
  reverse?: boolean;
  duration?: number;
}

// export function TechSphereMarquee({ items, reverse = false, duration = 30 }: MarqueeRowProps) {
//   const doubled = [...items, ...items];

//   return (
//     <div className="relative overflow-hidden py-4">
//       <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--color-bg)] to-transparent md:w-24" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--color-bg)] to-transparent md:w-24" />

//       <motion.div
//         className="flex w-max items-start gap-10 md:gap-14"
//         animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
//         transition={{ duration, repeat: Infinity, ease: "linear" }}
//       >
//         {doubled.map((tech, i) => (
//           <TechSphere key={`${tech.slug}-${i}`} tech={tech} />
//         ))}
//       </motion.div>
//     </div>
//   );
// }

export function TechSphereMarquee({ items }: MarqueeRowProps) {
  return (
    <div className="relative overflow-hidden py-4">
      <div className="flex w-max flex-wrap items-start gap-10 md:gap-14">
        {items.map((tech) => (
          <TechSphere key={tech.slug} tech={tech} />
        ))}
      </div>
    </div>
  );
}
