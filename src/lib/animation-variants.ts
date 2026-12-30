import type { Variants } from "motion/react";
import { EASE_OUT, EASE_IN_OUT } from "@/lib/easing";

// Shared stagger primitives
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 1, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_OUT },
  },
};

export const diagonalWipe: Variants = {
  hidden: { clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)" },
  visible: {
    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    transition: { duration: 0.9, ease: EASE_IN_OUT },
  },
};

// Spring-driven stagger, weightier, premium feel on card grids
export const springStaggerItem: Variants = { hidden: { opacity: 1, y: 10 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 170, damping: 24, mass: 0.8 }, }, };
