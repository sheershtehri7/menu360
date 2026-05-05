"use client";

import { motion, useMotionValue, useSpring, useInView } from "framer-motion";
import { ReactNode, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ——— Reveal3D: Element rotates in from 3D perspective on scroll ——— */
export function Reveal3D({
  children,
  className = "",
  rotateFrom = "left",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  rotateFrom?: "left" | "right" | "top" | "bottom";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const rotateMap = {
    left: { rotateY: -35, x: -60 },
    right: { rotateY: 35, x: 60 },
    top: { rotateX: 35, y: -60 },
    bottom: { rotateX: -35, y: 60 },
  };

  const from = rotateMap[rotateFrom];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        ...from,
        scale: 0.88,
        filter: "blur(6px)",
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              rotateX: 0,
              rotateY: 0,
              x: 0,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }
          : undefined
      }
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1200, transformStyle: "preserve-3d", willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

/* ——— StaggerReveal: Children cascade in with stagger ——— */
export function StaggerReveal({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 40, scale: 0.92, filter: "blur(4px)" },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ——— TextSplit: Split text and reveal word-by-word or letter-by-letter ——— */
export function TextSplit({
  text,
  className = "",
  tag: Tag = "h2",
  mode = "word",
  delay = 0,
}: {
  text: string;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "word" | "letter";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const units = mode === "word" ? text.split(" ") : text.split("");
  const separator = mode === "word" ? "\u00A0" : "";

  return (
    <Tag ref={ref as any} className={`text-split ${className}`} aria-label={text}>
      {units.map((unit, i) => (
        <motion.span
          key={`${unit}-${i}`}
          className="split-unit"
          initial={{ opacity: 0, y: 30, rotateX: 45, filter: "blur(4px)" }}
          animate={
            isInView
              ? { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }
              : undefined
          }
          transition={{
            duration: 0.5,
            delay: delay + i * (mode === "word" ? 0.06 : 0.02),
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: "inline-block", transformOrigin: "bottom", willChange: "transform, opacity" }}
        >
          {unit}{separator}
        </motion.span>
      ))}
    </Tag>
  );
}

/* ——— ScaleReveal: Element scales from small to full on scroll ——— */
export function ScaleReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.7, filter: "blur(8px)" }}
      animate={isInView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : undefined}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

/* ——— MagneticWrap: Element subtly pulls toward cursor on hover ——— */
export function MagneticWrap({
  children,
  className = "",
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 200, damping: 20, mass: 0.5 });

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * strength);
      y.set((e.clientY - cy) * strength);
    },
    [x, y, strength]
  );

  const handleLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy, display: "inline-block" }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}

/* ——— ParallaxLayer: GSAP-driven parallax ——— */
export function ParallaxLayer({
  children,
  className = "",
  speed = 0.3,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const tl = gsap.to(ref.current, {
      y: () => speed * 200,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
      },
    });

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

/* ——— GlassmorphSpotlight: Moving spotlight gradient that follows cursor ——— */
export function GlassmorphSpotlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      spotX.set(((e.clientX - rect.left) / rect.width) * 100);
      spotY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [spotX, spotY]
  );

  return (
    <motion.div
      ref={ref}
      className={`glass-spotlight ${className}`}
      onMouseMove={handleMouse}
      style={
        {
          "--spot-x": spotX,
          "--spot-y": spotY,
        } as any
      }
    >
      {children}
    </motion.div>
  );
}
