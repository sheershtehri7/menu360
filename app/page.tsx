"use client";

import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, MousePointerClick, Play, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import MarketingChrome from "@/components/MarketingChrome";
import {
  DashboardShowcase,
  DemoAssetGrid,
  PillarGrid,
  PricingCards,
  ProofBand,
  ThemeShowcaseGrid,
} from "@/components/ProductSections";
import { journey } from "./siteContent";
import { MagneticWrap, TextSplit, ScaleReveal } from "@/components/ScrollAnimations";

const ARScene = dynamic(() => import("@/components/ARScene"), {
  ssr: false,
  loading: () => <div className="scene-loading">360</div>
});



const marqueeItems = [
  "🍕 QR table menus",
  "🍰 360° dish views",
  "✨ AR table preview",
  "🔥 Live order dashboard",
  "🎨 50 menu themes",
  "🛎️ Waiter calls",
  "📊 Revenue analytics",
  "📱 No app install"
];

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const numericValue = parseInt(value);

  useLayoutEffect(() => {
    if (!isInView || !ref.current || isNaN(numericValue)) return;
    const el = ref.current.querySelector("strong");
    if (!el) return;
    gsap.fromTo(el, { innerText: 0 }, {
      innerText: numericValue,
      duration: 1.5,
      ease: "power2.out",
      snap: { innerText: 1 },
    });
  }, [isInView, numericValue]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <strong>{value}</strong>{label}
    </motion.span>
  );
}

/*
  HorizontalScrollSection — CSS sticky + Framer Motion useScroll.
  The outer div is tall (250vh) to create scroll runway.
  The inner sticky div stays pinned while the cards translate horizontally.
  No GSAP pin needed — this is 100% native CSS sticky positioning.
*/
function HorizontalScrollSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

  return (
    <section className="hscroll-outer" ref={sectionRef} id="demo">
      <div className="hscroll-sticky">
        <div className="hscroll-copy">
          <div className="section-kicker"><MousePointerClick size={18} /> Product choreography</div>
          <TextSplit text="One QR scan, five memorable moments." tag="h2" mode="word" />
          <p>Scroll to follow the full Menu360° guest journey — from table scan to live kitchen action.</p>
        </div>
        <motion.div className="hscroll-track" style={{ x }}>
          {journey.map((step, index) => (
            <motion.div
              className="pin-card"
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-rise").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 70, rotateX: 8 },
          {
            opacity: 1, y: 0, rotateX: 0,
            duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 84%" }
          }
        );
      });

      // Dual marquee
      gsap.to(".marquee-track", {
        xPercent: -50, ease: "none", duration: 22, repeat: -1
      });
      gsap.to(".marquee-track-reverse", {
        xPercent: 50, ease: "none", duration: 26, repeat: -1
      });

      // Dashboard shell reveal (no pin, just scrub)
      gsap.to(".dashboard-shell", {
        rotateX: 0, rotateY: 0, scale: 1, ease: "none",
        scrollTrigger: {
          trigger: ".dashboard-wrap", start: "top 76%",
          end: "bottom 48%", scrub: 0.8
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <MarketingChrome>
      <div ref={root}>
        {/* ═══ HERO ═══ */}
        <section className="hero" id="top">
          <div className="hero-gradient-bg" aria-hidden="true" />

          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <Sparkles size={16} /> Visual QR ordering for restaurants
            </motion.div>
            <TextSplit
              text="Menu360°"
              tag="h1"
              className="hero-title-main"
              mode="letter"
              delay={0.5}
            />
            <motion.span
              className="hero-subtitle-italic"
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              where guests see food before they order.
            </motion.span>
            <motion.p
              initial={{ opacity: 0, y: 25, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              A QR-based restaurant menu platform with 360° dish views, AR table previews,
              cart ordering, live status tracking, and a real-time restaurant dashboard.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <MagneticWrap strength={0.3}>
                <Link className="primary-btn glow-btn" href="/demo">
                  Book demo <ArrowUpRight size={18} />
                </Link>
              </MagneticWrap>
              <MagneticWrap strength={0.2}>
                <Link className="ghost-btn" href="/visuals">
                  <Play size={18} /> Watch product flow
                </Link>
              </MagneticWrap>
            </motion.div>
            <motion.div
              className="hero-stats"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <AnimatedCounter value="50" label=" menu themes" />
              <AnimatedCounter value="3" label=" visual tiers" />
              <AnimatedCounter value="0" label=" app installs" />
            </motion.div>
          </div>

          <div className="hero-scene" aria-label="Animated 3D Menu360 preview">
            <ARScene />

          </div>
        </section>

        {/* ═══ MARQUEE ═══ */}
        <section className="marquee" aria-label="Product highlights">
          <div className="marquee-glow-left" />
          <div className="marquee-glow-right" />
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span key={`a-${index}`}>{item}<i>✦</i></span>
            ))}
          </div>
          <div className="marquee-track marquee-track-reverse">
            {[...marqueeItems, ...marqueeItems].reverse().map((item, index) => (
              <span key={`b-${index}`}>{item}<i>✦</i></span>
            ))}
          </div>
        </section>

        <PillarGrid />

        <DashboardShowcase />
        <ThemeShowcaseGrid />
        <ProofBand />
        <PricingCards />
        <DemoAssetGrid />

        {/* ═══ FINAL CTA ═══ */}
        <section className="final-cta">
          <ScaleReveal>
            <div className="section-kicker">Ready to launch</div>
          </ScaleReveal>
          <TextSplit
            text="Give your restaurant a QR menu that feels like a product experience, not a PDF replacement."
            tag="h2"
            mode="word"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Start with a branded mobile menu, add your dishes, generate table QR codes,
            and bring the dining room online with 360° visuals when your best dishes are ready.
          </motion.p>
          <MagneticWrap strength={0.3}>
            <Link className="primary-btn glow-btn" href="/demo">
              Book a Menu360° demo <ArrowUpRight size={18} />
            </Link>
          </MagneticWrap>
        </section>
      </div>
    </MarketingChrome>
  );
}
