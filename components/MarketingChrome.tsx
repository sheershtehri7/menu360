"use client";

import { motion, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { navItems } from "@/app/siteContent";
import SmoothScroller from "./SmoothScroller";
import PageTransition from "./PageTransition";

function CursorAura() {
  const [ready, setReady] = useState(false);
  const [hovering, setHovering] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 330, damping: 32, mass: 0.25 });
  const sy = useSpring(my, { stiffness: 330, damping: 32, mass: 0.25 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      setReady(true);
      mx.set(event.clientX);
      my.set(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const t = event.target as HTMLElement;
      if (t.closest("a, button, [role='button'], .interactive")) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [mx, my]);

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: mx, y: my, opacity: ready ? 1 : 0 }}
        animate={{ scale: hovering ? 0.5 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: sx, y: sy, opacity: ready ? 1 : 0 }}
        animate={{
          scale: hovering ? 2.2 : 1,
          borderColor: hovering ? "rgba(255, 143, 193, 0.6)" : "rgba(37, 20, 31, 0.35)",
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </>
  );
}

export function MarketingNav() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 100], [
    "rgba(255, 250, 245, 0.55)",
    "rgba(255, 250, 245, 0.88)",
  ]);
  const navShadow = useTransform(scrollY, [0, 100], [
    "0 8px 30px rgba(64, 34, 50, 0.06)",
    "0 18px 60px rgba(64, 34, 50, 0.14)",
  ]);

  return (
    <>
      {/* 
        IMPORTANT: Using a regular <nav> instead of motion.nav.
        Framer Motion's animate={{ y }} overrides CSS transform: translateX(-50%)
        which is needed to center the fixed nav. We use CSS animation instead.
      */}
      <nav
        className="nav nav-entrance"
        style={{
          background: navBg.get(),
          boxShadow: navShadow.get(),
        }}
      >
        <Link className="brand" href="/" aria-label="Menu360 home">
          <motion.span
            className="brand-mark"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            360
          </motion.span>
          <span>
            <strong>Menu360°</strong>
            <small>visual QR ordering</small>
          </span>
        </Link>
        <div className="nav-links">
          {navItems.slice(0, 5).map((item) => (
            <Link key={item.href} href={item.href} className="nav-link-animated">
              {item.label}
              <span className="nav-link-underline" />
            </Link>
          ))}
        </div>
        <Link className="nav-cta glow-btn" href="/demo">
          Book demo <ArrowUpRight size={16} />
        </Link>
        <button className="mobile-toggle" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu size={22} />
        </button>
      </nav>

      {/* Scroll-reactive style updater */}
      <NavStyleUpdater />

      {open && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <X size={22} />
          </motion.button>
          {navItems.slice(0, 6).map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -40, filter: "blur(4px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{
                delay: 0.15 + i * 0.06,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </>
  );
}

/* Separate component to update nav styles on scroll without breaking transform */
function NavStyleUpdater() {
  const { scrollY } = useScroll();

  useEffect(() => {
    const nav = document.querySelector(".nav") as HTMLElement;
    if (!nav) return;

    const unsubscribe = scrollY.on("change", (y) => {
      const t = Math.min(y / 100, 1);
      const bgAlpha = 0.55 + t * 0.33; // 0.55 -> 0.88
      const blurVal = 12 + t * 16; // 12 -> 28
      const shadowAlpha = 0.06 + t * 0.08; // 0.06 -> 0.14
      nav.style.background = `rgba(255, 250, 245, ${bgAlpha})`;
      nav.style.backdropFilter = `blur(${blurVal}px) saturate(160%)`;
      nav.style.boxShadow = `0 ${8 + t * 10}px ${30 + t * 30}px rgba(64, 34, 50, ${shadowAlpha})`;
    });

    return () => unsubscribe();
  }, [scrollY]);

  return null;
}

export function MarketingFooter() {
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer>
      <motion.div
        className="footer-mark"
        whileHover={{ rotate: 360, scale: 1.15 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        360
      </motion.div>
      <p>
        Menu360° turns restaurant browsing into a visual, QR-first ordering moment:
        guests scan, inspect, rotate, preview, order, and track without installing an app.
      </p>
      <div className="footer-links">
        {navItems.map((item, i) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <Link href={item.href}>{item.label}</Link>
          </motion.div>
        ))}
      </div>
      <span>© {currentYear} Menu360°. Built for modern restaurants.</span>
    </footer>
  );
}

export default function MarketingChrome({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroller>
      <main>
        <CursorAura />
        <MarketingNav />
        <PageTransition>
          {children}
        </PageTransition>
        <MarketingFooter />
      </main>
    </SmoothScroller>
  );
}
