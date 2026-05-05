"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

const pageVariants = {
  initial: {
    opacity: 0,
    y: 40,
    scale: 0.97,
    filter: "blur(8px)",
  },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      staggerChildren: 0.06,
      when: "beforeChildren" as const,
    },
  },
  exit: {
    opacity: 0,
    y: -30,
    scale: 0.98,
    filter: "blur(6px)",
    transition: {
      duration: 0.45,
      ease: [0.65, 0, 0.35, 1] as [number, number, number, number],
    },
  },
};

const overlayVariants = {
  initial: { scaleY: 1 },
  enter: {
    scaleY: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: 0.1,
    },
  },
  exit: {
    scaleY: 1,
    transition: {
      duration: 0.45,
      ease: [0.65, 0, 0.35, 1] as [number, number, number, number],
    },
  },
};

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        style={{ willChange: "transform, opacity, filter" }}
      >
        {/* Color wash overlay during transition */}
        <motion.div
          className="page-transition-overlay"
          variants={overlayVariants}
          initial="initial"
          animate="enter"
          exit="exit"
        />
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/* Stagger child wrapper — wrap sections that should cascade in */
export function StaggerChild({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        initial: { opacity: 0, y: 30, filter: "blur(4px)" },
        enter: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
