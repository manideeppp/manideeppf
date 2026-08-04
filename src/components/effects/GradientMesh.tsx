import { motion } from "framer-motion";

export function GradientMesh() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-1/2 -left-1/4 h-[700px] w-[700px] rounded-full opacity-[0.14] blur-[140px]"
        style={{ background: "radial-gradient(circle, #38bdf8 0%, transparent 65%)" }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-1/4 -bottom-1/2 h-[550px] w-[550px] rounded-full opacity-[0.1] blur-[120px]"
        style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 65%)" }}
        animate={{ x: [0, -40, 0], y: [0, -25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/4 left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full opacity-[0.07] blur-[100px]"
        style={{ background: "radial-gradient(circle, #7dd3fc 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.07, 0.12, 0.07] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
