import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** seconds of delay, used for gentle staggering */
  delay?: number;
  /** vertical travel in pixels */
  y?: number;
  once?: boolean;
}

/**
 * Scroll-triggered reveal. MotionConfig reducedMotion="user" (set at the app
 * root) removes the transform for people who prefer reduced motion.
 */
export function Reveal({ children, className, delay = 0, y = 26, once = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
