"use client";

import { motion, useMotionValue, useTransform, useSpring, useInView } from "framer-motion";
import { ArrowUpRight, Check, LucideIcon, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  dashboardModules, demoAssets, featureGroups, journey,
  pageIntro, plans, productPillars, proofPoints, roadmap, themeFamilies
} from "@/app/siteContent";
import {
  Reveal3D, StaggerReveal, StaggerItem, TextSplit,
  ScaleReveal, MagneticWrap, GlassmorphSpotlight
} from "./ScrollAnimations";

export const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0 }
};

/* ——— TiltCard with smooth spring damping ——— */
export function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), springConfig);

  return (
    <motion.div
      className={`${className}`}
      style={{
        rotateX, rotateY, transformStyle: "preserve-3d",
      }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        x.set(px - 0.5);
        y.set(py - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
    >
      {children}
    </motion.div>
  );
}

/* ——— Page Hero ——— */
export function PageHero({
  eyebrow, title, copy, cta = "Book product demo", visual = false
}: { eyebrow: string; title: string; copy: string; cta?: string; visual?: boolean }) {
  return (
    <section className={visual ? "subhero subhero-with-visual" : "subhero subhero-simple"}>
      <div className="subhero-copy">
        <ScaleReveal>
          <div className="section-kicker">{eyebrow}</div>
        </ScaleReveal>
        <TextSplit text={title} tag="h1" mode="word" delay={0.2} />
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >{copy}</motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <MagneticWrap strength={0.3}>
            <Link className="primary-btn glow-btn" href="/demo">
              {cta} <ArrowUpRight size={18} />
            </Link>
          </MagneticWrap>
          <Link className="ghost-btn" href="/features">
            <Play size={18} /> Explore features
          </Link>
        </motion.div>
      </div>
      {visual && <ProductPhoneStack />}
    </section>
  );
}

/* ——— Phone Stack ——— */
export function ProductPhoneStack() {
  const previews = [
    ["Menu", "Blushy Kitchen", "360° Cheesecake", "₹220", "/images/dessert-plate.jpg"],
    ["Orders", "New order", "Table 7", "Preparing", "/images/dining-table.jpg"],
    ["Themes", "50 styles", "Minimal · Dark", "Apply", "/images/organic-bowl.jpg"]
  ];
  return (
    <div className="phone-stack" aria-label="Menu360 product previews">
      {previews.map(([label, title, meta, action, image], index) => (
        <Reveal3D
          key={label}
          rotateFrom={index === 0 ? "left" : index === 1 ? "right" : "bottom"}
          delay={0.3 + index * 0.15}
        >
          <motion.div
            className={`mini-phone phone-${index + 1}`}
            animate={{ y: [0, index % 2 === 0 ? -10 : 10, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
          >
            <span>{label}</span>
            <strong>{title}</strong>
            <div className="phone-plate">
              <Image src={image!} alt="" fill sizes="230px" />
            </div>
            <p>{meta}</p>
            <button>{action}</button>
          </motion.div>
        </Reveal3D>
      ))}
    </div>
  );
}

/* ——— Pillar Grid ——— */
export function PillarGrid() {
  return (
    <section className="feature-section compact-section" id="features">
      <ScaleReveal>
        <div className="section-kicker">Product pillars</div>
      </ScaleReveal>
      <TextSplit
        text="A visual menu guests want to explore, backed by tools restaurants can run."
        tag="h2"
        className="section-title"
        mode="word"
      />
      <StaggerReveal className="feature-grid" stagger={0.12}>
        {productPillars.map((feature, index) => {
          const Icon = feature.icon;
          const directions: ("left" | "right" | "top" | "bottom")[] = ["left", "right", "top", "bottom"];
          return (
            <StaggerItem key={feature.title}>
              <Reveal3D rotateFrom={directions[index % 4]} delay={index * 0.05}>
                <TiltCard className="feature-card">
                  <span className="feature-num">0{index + 1}</span>
                  <div className="feature-image">
                    <Image src={feature.image} alt={feature.imageAlt} fill sizes="(max-width: 720px) 100vw, (max-width: 1060px) 50vw, 25vw" />
                  </div>
                  <Icon className="feature-icon" size={42} />
                  <h3>{feature.title}</h3>
                  <p>{feature.copy}</p>
                </TiltCard>
              </Reveal3D>
            </StaggerItem>
          );
        })}
      </StaggerReveal>
    </section>
  );
}

/* ——— Journey Strip ——— */
export function JourneyStrip() {
  return (
    <section className="journey-section">
      <div className="section-kicker">Customer journey</div>
      <TextSplit text="Scan, see, spin, order, track." tag="h2" className="section-title" mode="word" />
      <StaggerReveal className="journey-grid" stagger={0.1}>
        {journey.map((step, index) => (
          <StaggerItem key={step.title}>
            <article className="journey-card">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}

/* ——— Dashboard Showcase ——— */
export function DashboardShowcase() {
  return (
    <section className="dashboard-section" id="dashboard">
      <div className="dashboard-text gsap-rise">
        <div className="section-kicker">Operator dashboard</div>
        <TextSplit text="Every table interaction lands in one live command center." tag="h2" mode="word" />
        <p>
          Restaurant teams get the playful customer-facing menu and the operational tools they need
          to keep dishes, orders, themes, QR codes, and service requests under control.
        </p>
      </div>
      <ScaleReveal>
        <DashboardMock />
      </ScaleReveal>
    </section>
  );
}

/* ——— Dashboard Mock ——— */
export function DashboardMock() {
  return (
    <div className="dashboard-wrap">
      <div className="dashboard-shell">
        <div className="dash-titlebar">
          <span /><span /><span />
          <strong>Menu360° Restaurant Dashboard</strong>
        </div>
        <div className="dash-body">
          <aside>
            <div className="mini-brand">Menu360°</div>
            {["Overview", "Live Orders", "Dishes", "Themes", "QR Codes", "Waiter Calls"].map((item, index) => (
              <div className={index === 0 ? "active" : ""} key={item}>{item}</div>
            ))}
          </aside>
          <div className="dash-main">
            <div className="dash-top">
              <span>Live dining room</span>
              <button>Open · accepting orders</button>
            </div>
            <div className="metric-grid">
              {[
                ["Orders", "47", "today"], ["Revenue", "₹12.4k", "+18%"],
                ["Pending", "3", "urgent"], ["Top dish", "Cake", "89 sold"]
              ].map(([label, value, change]) => (
                <div className="metric" key={label}>
                  <small>{label}</small><strong>{value}</strong><span>{change}</span>
                </div>
              ))}
            </div>
            <div className="chart-row">
              <div className="line-chart">
                <svg viewBox="0 0 400 160" role="img" aria-label="Revenue trend">
                  <path d="M0 132 C42 122 62 112 91 118 C130 126 137 76 179 80 C221 84 226 36 267 42 C310 48 322 19 400 23" />
                  <path className="fill" d="M0 132 C42 122 62 112 91 118 C130 126 137 76 179 80 C221 84 226 36 267 42 C310 48 322 19 400 23 L400 160 L0 160Z" />
                </svg>
              </div>
              <div className="dish-stack">
                <span>Accept order</span><span>Mark ready</span><span>Call waiter</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ——— Feature Group Grid ——— */
export function FeatureGroupGrid() {
  return (
    <section className="content-section">
      <StaggerReveal className="content-grid" stagger={0.12}>
        {featureGroups.map((group) => (
          <StaggerItem key={group.title}>
            <GlassmorphSpotlight className="content-card">
              <span>{group.eyebrow}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}><Check size={16} /> {item}</li>
                ))}
              </ul>
            </GlassmorphSpotlight>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}

/* ——— Dashboard Modules ——— */
export function DashboardModules() {
  return (
    <section className="content-section alt-section">
      <div className="section-kicker">Dashboard modules</div>
      <TextSplit text="Everything a restaurant team needs after the QR scan." tag="h2" className="section-title" mode="word" />
      <StaggerReveal className="module-grid" stagger={0.1}>
        {dashboardModules.map((module) => {
          const Icon = module.icon;
          return (
            <StaggerItem key={module.label}>
              <IconCard icon={Icon} title={module.label} copy={module.value} />
            </StaggerItem>
          );
        })}
      </StaggerReveal>
    </section>
  );
}

function IconCard({ icon: Icon, title, copy }: { icon: LucideIcon; title: string; copy: string }) {
  return (
    <GlassmorphSpotlight className="module-card">
      <Icon size={30} /><h3>{title}</h3><p>{copy}</p>
    </GlassmorphSpotlight>
  );
}

/* ——— Theme Showcase Grid ——— */
export function ThemeShowcaseGrid() {
  return (
    <section className="theme-section">
      <div className="section-kicker">50 menu themes</div>
      <TextSplit text="Make each restaurant feel designed, not templated." tag="h2" className="section-title" mode="word" />
      <StaggerReveal className="theme-family-grid" stagger={0.1}>
        {themeFamilies.map((theme) => (
          <StaggerItem key={theme.name}>
            <motion.article
              className="theme-family"
              style={{ background: theme.gradient }}
              whileHover={{ scale: 1.03, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={theme.image} alt="" fill sizes="(max-width: 720px) 100vw, (max-width: 1060px) 50vw, 33vw" />
              <span>{theme.count}</span>
              <h3>{theme.name}</h3>
              <p>{theme.tone}</p>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}

/* ——— Pricing Cards ——— */
export function PricingCards() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-head gsap-rise">
        <ScaleReveal>
          <div className="section-kicker">Pricing</div>
        </ScaleReveal>
        <TextSplit text="Pick the amount of visual ambition your menu needs." tag="h2" mode="word" />
      </div>
      <StaggerReveal className="pricing-grid" stagger={0.15}>
        {plans.map((plan, i) => {
          const directions: ("left" | "bottom" | "right")[] = ["left", "bottom", "right"];
          return (
            <StaggerItem key={plan.name}>
              <Reveal3D rotateFrom={directions[i]} delay={i * 0.1}>
                <TiltCard className={`price-card ${plan.tint} ${plan.featured ? "featured gradient-border" : ""}`}>
                  {plan.featured && <div className="popular">Most popular</div>}
                  <h3>{plan.name}</h3>
                  <p className="plan-note">{plan.note}</p>
                  <div className="price">{plan.price}<span>/mo</span></div>
                  <ul>
                    {plan.perks.map((perk) => (
                      <li key={perk}><Check size={17} /> {perk}</li>
                    ))}
                  </ul>
                  <MagneticWrap strength={0.2}>
                    <Link href="/demo">{plan.featured ? "Book professional demo" : "Get started"}</Link>
                  </MagneticWrap>
                </TiltCard>
              </Reveal3D>
            </StaggerItem>
          );
        })}
      </StaggerReveal>
    </section>
  );
}

/* ——— Proof Band ——— */
export function ProofBand() {
  return (
    <section className="proof-band">
      {proofPoints.map((point, i) => (
        <Reveal3D key={point.label} rotateFrom="bottom" delay={i * 0.1}>
          <div>
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </div>
        </Reveal3D>
      ))}
    </section>
  );
}

/* ——— Demo Asset Grid ——— */
export function DemoAssetGrid() {
  return (
    <section className="content-section">
      <div className="section-kicker">Product tour</div>
      <TextSplit text="Show the experience from guest phone to restaurant dashboard." tag="h2" className="section-title" mode="word" />
      <StaggerReveal className="asset-grid" stagger={0.08}>
        {demoAssets.map((asset, index) => (
          <StaggerItem key={asset.title}>
            <motion.article
              className="asset-card"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="asset-frame">
                <Image src={asset.image} alt={asset.imageAlt} fill sizes="(max-width: 720px) 100vw, (max-width: 1060px) 50vw, 33vw" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{asset.title}</h3>
              <p>{asset.copy}</p>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}

/* ——— Roadmap Honesty ——— */
export function RoadmapHonesty() {
  return (
    <section className="content-section alt-section">
      <div className="section-kicker">Launch roadmap</div>
      <TextSplit text="Built for MVP now, ready to grow into deeper operations." tag="h2" className="section-title" mode="word" />
      <StaggerReveal className="module-grid" stagger={0.1}>
        {roadmap.map((item) => (
          <StaggerItem key={item.title}>
            <IconCard icon={item.icon} title={item.title} copy={item.copy} />
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}

export function ProductIntroPage({ page }: { page: keyof typeof pageIntro }) {
  const intro = pageIntro[page];
  return <PageHero eyebrow={intro.eyebrow} title={intro.title} copy={intro.copy} visual />;
}
