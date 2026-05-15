import { createFileRoute } from "@tanstack/react-router";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
  animate,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import heroBg from "@/assets/hero-bg.jpg";
import engineeringImg from "@/assets/engineering.jpg";
import factoryImg from "@/assets/factory.jpg";
import electricalImg from "@/assets/electrical.jpg";
import hitechImg from "@/assets/hitech.jpg";
import productRangeImg from "@/assets/product-range.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

import { Reveal, ScrollProgress, CountUp, SplitTitle, TiltCard, Marquee, GlowOrb } from "@/components/ui/animations";

/* ---------- Hero ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const orb1X = useTransform(smx, (v) => v * 30);
  const orb1Y = useTransform(smy, (v) => v * 30);
  const orb2X = useTransform(smx, (v) => v * -45);
  const orb2Y = useTransform(smy, (v) => v * -25);
  const titleTX = useTransform(smx, (v) => v * 20);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative min-h-screen overflow-hidden bg-hero"
    >
      {/* Floating orbs with mouse parallax */}
      <motion.div style={{ x: orb1X, y: orb1Y }}>
        <GlowOrb className="-top-40 -left-40" color="#1E3A8A" size={700} />
      </motion.div>
      <motion.div style={{ x: orb2X, y: orb2Y }}>
        <GlowOrb className="-bottom-32 right-0" color="#2563EB" size={600} />
      </motion.div>
      <GlowOrb className="top-1/3 right-1/4" color="#60A5FA" size={400} />

      <motion.img
        src={heroBg}
        alt=""
        style={{ y, opacity }}
        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#60A5FA 1px, transparent 1px), linear-gradient(90deg, #60A5FA 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Animated SVG beams */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-30" aria-hidden>
        <motion.line
          x1="0"
          y1="20%"
          x2="100%"
          y2="40%"
          stroke="#60A5FA"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.8, 0] }}
          transition={{ duration: 4, repeat: Infinity, repeatDelay: 1 }}
        />
        <motion.line
          x1="100%"
          y1="60%"
          x2="0"
          y2="80%"
          stroke="#2563EB"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.6, 0] }}
          transition={{ duration: 5, repeat: Infinity, repeatDelay: 0.5, delay: 1 }}
        />
      </svg>

      <motion.div
        style={{ opacity, y: titleY, x: titleTX }}
        className="relative z-10 mx-auto flex min-h-[100dvh] max-w-7xl flex-col items-center justify-center px-4 sm:px-6 text-center"
      >
        {/* Center Content */}
        <div className="flex flex-col items-center justify-center mt-12 md:mt-20">
          <div className="relative flex items-center justify-center">
          {/* Rotating ring around 28 */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 animate-spin-slow"
            style={{ width: "min(80vw, 30rem)", height: "min(80vw, 30rem)" }}
          >
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <defs>
                <linearGradient id="ring" x1="0" x2="1">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0" />
                  <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="96"
                stroke="url(#ring)"
                strokeWidth="0.5"
                fill="none"
                strokeDasharray="2 4"
              />
              <circle
                cx="100"
                cy="100"
                r="80"
                stroke="#2563EB"
                strokeOpacity="0.3"
                strokeWidth="0.3"
                fill="none"
              />
            </svg>
          </motion.div>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 animate-spin-reverse"
            style={{ width: "min(70vw, 26rem)", height: "min(70vw, 26rem)" }}
          >
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <circle
                cx="100"
                cy="100"
                r="96"
                stroke="#60A5FA"
                strokeOpacity="0.4"
                strokeWidth="0.3"
                fill="none"
                strokeDasharray="6 8"
              />
            </svg>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.7, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative font-display text-[30vw] sm:text-[20vw] lg:text-[14rem] xl:text-[16rem] font-black leading-[0.85] tracking-tighter"
          >
            <span className="text-electric animate-text-glow">28</span>
            <motion.span
              aria-hidden
              animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.7, 0.45] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 -z-10 aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl bg-[radial-gradient(circle,#60A5FA_0%,#2563EB_40%,transparent_70%)]"
            />
            {/* Shimmer sweep */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full animate-shimmer mix-blend-overlay"
            />
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-2 sm:-mt-2 md:-mt-6 flex items-center gap-4"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ originX: 1 }}
            className="h-px w-16 bg-gradient-to-r from-transparent to-primary-glow"
          />
          <span className="font-display text-2xl font-light uppercase tracking-[0.5em] ml-[0.5em]">
            <SplitTitle text="Years" />
          </span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{ originX: 0 }}
            className="h-px w-16 bg-gradient-to-l from-transparent to-primary-glow"
          />
        </motion.div>

        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-8 left-0 right-0 flex flex-col items-center justify-end w-full px-4">
          <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="inline-block rounded-full border border-primary-glow/30 bg-glass px-5 py-2 text-[10px] uppercase tracking-[0.5em] text-primary-glow"
        >
          Industrial Excellence Since 1996
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mx-auto mt-6 max-w-2xl text-center text-base text-muted-foreground md:text-lg"
        >
          “Shaping Industrial Progress with Innovative, Dependable & Scalable Solutions Worldwide.”
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-8 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.5em] text-muted-foreground"
        >
          <div className="relative h-12 w-px bg-primary-glow/20">
            <motion.div
              animate={{ y: [0, 48, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute inset-x-0 top-0 h-3 w-px bg-primary-glow shadow-[0_0_10px_#60A5FA]"
            />
          </div>
        </motion.div>
        </div>
      </motion.div>

      {/* Bottom curved arc */}
      <svg
        className="absolute bottom-0 left-0 w-full"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="arc1" x1="0" x2="1">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0" />
            <stop offset="50%" stopColor="#2563EB" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,200 Q720,40 1440,200 Z" fill="url(#arc1)" opacity="0.4" />
        <motion.path
          d="M0,200 Q720,80 1440,200"
          stroke="#60A5FA"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5 }}
          viewport={{ once: true }}
        />
        <motion.path
          d="M0,200 Q720,120 1440,200"
          stroke="#60A5FA"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: 3, delay: 0.4 }}
          viewport={{ once: true }}
        />
      </svg>
    </section>
  );
}

/* ---------- Beyond Expectations ---------- */

function BeyondSection() {
  const features = [
    "Engineering Strength",
    "Industrial Precision",
    "Trusted Performance",
    "Commitment to Quality",
    "Customer Centric Approach",
    "Advanced Technology",
    "Timely Delivery",
    "After-sales Service",
  ];

  return (
    <section className="relative overflow-hidden py-20 md:py-40">
      <GlowOrb className="-left-40 top-20" color="#1E3A8A" size={600} />
      <GlowOrb className="-right-32 bottom-10" color="#2563EB" size={500} />

      <div className="relative mx-auto grid max-w-7xl gap-10 sm:gap-20 px-4 sm:px-6 md:px-8 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="mb-4 text-[10px] uppercase tracking-[0.5em] text-primary-glow">
            /// MS TECH
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight">
            Beyond <br />
            <span className="text-electric italic font-light">Expectations.</span>
          </h2>
          <div className="mt-8 h-px w-24 bg-gradient-to-r from-primary-glow to-transparent" />
          <p className="mt-8 max-w-md text-muted-foreground leading-relaxed">
            For nearly three decades, MS TECH has been pushing the limits of what's possible. We combine exceptional craftsmanship, cutting-edge innovation, and industrial-grade reliability into every project we deliver. Our holistic approach ensures that each solution is tailored to meet the evolving demands of modern industries, guaranteeing optimal performance and enduring quality.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="relative">
            {/* floating glass card */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-electric opacity-20 blur-2xl" />
            <div className="relative grid grid-cols-1 gap-3 rounded-[2.5rem] border border-primary-glow/20 bg-glass p-8 shadow-card sm:grid-cols-2">
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="group flex items-center gap-3 rounded-2xl border border-primary-glow/10 bg-card-grad px-4 py-4 transition hover:border-primary-glow/40 hover:bg-primary/10"
                >
                  <span className="h-2 w-2 rounded-full bg-primary-glow shadow-[0_0_12px_#60A5FA] transition group-hover:scale-150" />
                  <span className="text-sm font-medium">{f}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Engineering hero with arc mask ---------- */

function EngineeringSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <section ref={ref} className="relative h-[100vh] overflow-hidden">
      {/* Image inside curved bottom mask */}
      <div className="absolute inset-0 clip-wave-b">
        <motion.img
          style={{ scale }}
          src={engineeringImg}
          alt="Engineering"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
      </div>

      <GlowOrb className="right-10 top-20" color="#60A5FA" size={500} />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 sm:px-6 md:px-8 pb-20 md:pb-40">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">
            /// Engineering
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95]">
            Manufacturing <br />
            <span className="text-electric italic font-light">Excellence.</span>
          </h2>
          <p className="mt-8 max-w-xl text-muted-foreground">
            At the core of MS Tech lies a commitment to manufacturing excellence, where precision
            engineering meets innovative thinking. Our expertise in delivering reliable and
            integrated industrial solutions enables us to support industries with products and
            services that uphold superior quality, efficiency, and global standards.By combining
            advanced technology, skilled expertise, and a dedication to continuous improvement, we
            provide engineering solutions that drive industrial progress and deliver lasting value
            across industries worldwide.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- About w/ overlapping glass card ---------- */

function AboutSection() {
  return (
    <section id="about" className="relative bg-background py-20 md:py-40 overflow-hidden">
      <GlowOrb className="left-1/2 top-10" color="#1E3A8A" size={600} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">/// About Us</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black">
            Our <span className="text-electric italic font-light">Story.</span>
          </h2>
        </Reveal>

        <div className="relative mt-20">
          {/* Background image with blob mask */}
          <Reveal>
            <div className="relative h-[480px] overflow-hidden clip-blob shadow-glow">
              <img src={factoryImg} alt="Factory" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-primary/30" />
            </div>
          </Reveal>

          {/* Floating glass content card */}
          <Reveal delay={0.2}>
            <div className="relative -mt-32 ml-auto max-w-2xl rounded-[2rem] border border-primary-glow/20 bg-glass p-6 sm:p-10 shadow-card md:-mt-48">
              <p className="text-lg leading-relaxed text-foreground/90">
                MS TECH Group of Industries is a multi-disciplinary engineering organization with a
                <span className="text-electric font-bold"> 28-year legacy</span> of delivering
                integrated solutions across manufacturing, electrical, and high-tech sectors. Our
                mission is to empower industries with reliable, innovative, and scalable systems.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="group relative overflow-hidden rounded-[2rem] border border-primary-glow/20 bg-card-grad p-6 sm:p-10 shadow-card transition hover:border-primary-glow/50">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary-glow">/// 01</p>
              <h3 className="mt-3 font-display text-4xl sm:text-5xl font-black text-electric">Vision</h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                To be a globally recognized leader in industrial engineering, setting new benchmarks
                in quality, innovation, and customer trust while delivering sustainable and
                future-ready solutions. We aspire to drive industrial progress through advanced
                technology, engineering excellence, and a commitment to reliability, creating
                lasting value for industries worldwide. By fostering innovation and strong
                partnerships, we aim to shape a smarter, more efficient, and sustainable future for
                global engineering.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="group relative overflow-hidden rounded-[2rem] border border-primary-glow/20 bg-card-grad p-6 sm:p-10 shadow-card transition hover:border-primary-glow/50 md:translate-y-12">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary-glow">/// 02</p>
              <h3 className="mt-3 font-display text-4xl sm:text-5xl font-black text-electric">Mission</h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                To deliver world-class engineering products and services that effectively address
                real industry challenges through innovation, precision, and technical excellence. We
                are committed to providing efficient, sustainable, and safe solutions that enhance
                industrial performance, reliability, and long-term growth. By embracing advanced
                technologies, maintaining the highest standards of quality, and fostering strong
                customer relationships, we strive to create lasting value and contribute to the
                success of industries worldwide.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services split ---------- */

function ServicesSection() {
  const services = [
    "Oil & Gas Solutions",
    "MS TECH Manufacturing",
    "Cement Industry Automation",
    "EPC Engineering & Project Consulting",
    "MS TECH Engineering Studio",
    "Civil Construction Services",
    "Advanced Steel Sector Solutions",
  ];
  const segments = [
    "High-Performance Heat Exchangers",
    "Heavy & Custom Fabrications",
    "Industrial Pipes & Insulation",
    "Advanced Process Equipment",
    "High-Capacity Pressure Vessels",
    "Large-Scale Industrial Construction",
    "Complete Plant Erection",
  ];

  return (
    <section id="services" className="relative overflow-hidden py-20 md:py-40">
      <GlowOrb className="-left-40 top-1/3" color="#2563EB" size={600} />

      {/* Diagonal background image */}
      <div className="absolute inset-y-0 right-0 w-2/3 clip-arc-r opacity-20">
        <img src={factoryImg} alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />

      <div className="relative mx-auto grid max-w-7xl gap-10 sm:gap-20 px-4 sm:px-6 md:px-8 md:grid-cols-2">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">/// MS TECH</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95]">
            Engineering
            <br />
            <span className="text-electric italic font-light">Services.</span>
          </h2>
          <ul className="mt-12 space-y-1">
            {services.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="group flex items-center gap-5 border-b border-primary-glow/10 py-4 text-base transition hover:border-primary-glow/50 hover:pl-3"
              >
                <span className="font-mono text-xs text-primary-glow/60">0{i + 1}</span>
                <span className="font-medium">{s}</span>
                <span className="ml-auto text-primary-glow opacity-0 transition group-hover:opacity-100">
                  →
                </span>
              </motion.li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 md:mt-0 md:translate-y-32">
            <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">/// Our</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95]">
              Business
              <br />
              <span className="text-electric italic font-light">Segments.</span>
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-3">
              {segments.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group flex items-center gap-4 rounded-2xl border border-primary-glow/15 bg-glass px-5 py-4 transition hover:border-primary-glow/50 hover:bg-primary/10"
                >
                  <span className="h-1.5 w-6 rounded-full bg-primary-glow shadow-[0_0_10px_#60A5FA]" />
                  <span className="font-medium">{s}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Estera (image-left blob, content-right) ---------- */

function EsteraSection() {
  return (
    <section id="estera" className="relative overflow-hidden py-20 md:py-40">
      <GlowOrb className="-right-32 top-1/2" color="#2563EB" size={600} />

      <div className="relative mx-auto grid max-w-7xl gap-10 sm:gap-16 px-4 sm:px-6 md:px-8 md:grid-cols-5 md:items-center">
        <Reveal className="md:col-span-2">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-electric opacity-30 blur-3xl" />
            <div className="relative h-[560px] overflow-hidden rounded-[3rem] border border-primary-glow/30 shadow-glow clip-arc-tl">
              <img
                src={electricalImg}
                alt="Estera Electrical"
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-primary-glow/30 bg-glass p-4">
                <p className="text-[10px] uppercase tracking-[0.4em] text-primary-glow">Division</p>
                <p className="font-display text-2xl font-black">Estera Electrical</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-10 md:mt-0 md:col-span-3">
          <p className="font-display text-2xl sm:text-3xl font-black text-electric">/// Estera</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95]">
            Electrical Products <br />
            <span className="text-electric italic font-light">Division.</span>
          </h2>
          <p className="mt-8 max-w-xl text-muted-foreground leading-relaxed">
            A specialist division of MS TECH delivering robust electrical solutions — switchgear,
            control panels, distribution systems and custom engineered products built for demanding
            industrial environments.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Low & Medium Voltage Switchgear",
              "Motor Control Centers (MCC)",
              "Power Distribution Boards",
              "Automation & Control Panels",
              "Custom Engineered Solutions",
              "Field Installation & Service",
            ].map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 rounded-xl border border-primary-glow/15 bg-glass px-4 py-3 text-sm"
              >
                <span className="font-mono text-xs text-primary-glow">⏵</span>
                {s}
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Hi-Tech (right hex/diagonal image) ---------- */

function HiTechSection() {
  return (
    <section id="hitech" className="relative overflow-hidden py-20 md:py-40">
      <GlowOrb className="-left-32 top-1/3" color="#1E3A8A" size={600} />

      <div className="relative mx-auto grid max-w-7xl gap-10 sm:gap-16 px-4 sm:px-6 md:px-8 md:grid-cols-5 md:items-center">
        <Reveal className="order-2 md:order-1 md:col-span-3 mt-10 md:mt-0">
          <p className="font-display text-2xl sm:text-3xl font-black text-electric">/// Hi-Tech</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95]">
            Precision <br />
            <span className="text-electric italic font-light">Engineering.</span>
          </h2>
          <p className="mt-8 max-w-xl text-muted-foreground leading-relaxed">
            HI-TECH, the precision-engineering arm of MS TECH, develops advanced mechanical
            assemblies, turbo systems, and high-performance components for automotive and heavy
            industry clients.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { n: 28, s: "+", l: "Years" },
              { n: 500, s: "+", l: "Projects" },
              { n: 50, s: "+", l: "Partners" },
              { n: 24, s: "/7", l: "Support" },
            ].map((item, i) => (
              <motion.div
                key={item.l}
                initial={{ opacity: 0, scale: 0.7, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, scale: 1.04 }}
                className="group relative overflow-hidden rounded-2xl border border-primary-glow/20 bg-glass p-5"
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/30 blur-2xl transition group-hover:bg-primary/60" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary-glow/20 to-transparent transition duration-700 group-hover:translate-x-full"
                />
                <div className="relative font-display text-3xl font-black text-electric">
                  <CountUp to={item.n} suffix={item.s} />
                </div>
                <div className="relative text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {item.l}
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2} className="order-1 md:order-2 md:col-span-2">
          <TiltCard className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-electric opacity-30 blur-3xl animate-gradient-shift" />
            <div className="relative h-[560px] overflow-hidden border border-primary-glow/30 shadow-glow clip-hex">
              <motion.img
                src={hitechImg}
                alt="Hi-Tech"
                initial={{ scale: 1.3 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-bl from-primary/20 via-transparent to-background/50" />
            </div>
            {/* Pulsing accent */}
            <div className="absolute -bottom-6 -left-6 h-24 w-24">
              <span className="absolute inset-0 rounded-full border border-primary-glow/40 bg-glass shadow-glow" />
              <span className="absolute inset-0 rounded-full border border-primary-glow/60 animate-pulse-ring" />
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Product Range with parallax glass ---------- */

function ProductRange() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const products = [
    "Heat Exchangers",
    "Pressure Vessels",
    "Storage Tanks",
    "Reactors",
    "Columns & Towers",
    "Heavy Fabrications",
    "Piping Systems",
    "Insulation",
    "Switchgear Panels",
    "Control Panels",
    "MCC Panels",
    "PDB Panels",
    "Automation Systems",
    "Turbochargers",
    "Mechanical Assemblies",
    "Process Skids",
    "Industrial Boilers",
    "Air Receivers",
    "Silos & Hoppers",
    "Steel Structures",
    "EPC Services",
    "Plant Erection",
    "Civil Works",
    "Maintenance Contracts",
  ];

  return (
    <section id="products" ref={ref} className="relative min-h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={productRangeImg}
          alt=""
          className="h-[120%] w-full object-cover opacity-50"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
      </motion.div>

      <GlowOrb className="left-10 top-1/4" color="#2563EB" size={500} />
      <GlowOrb className="right-10 bottom-1/4" color="#60A5FA" size={400} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-8 py-20 md:py-40">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">/// Catalogue</p>
          <h2 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl lg:text-[9rem] xl:text-[12rem] font-black leading-[0.85]">
            Product
            <br />
            <span className="text-electric italic font-light">Range.</span>
          </h2>
        </Reveal>

        {/* Glass overlay grid */}
        <Reveal delay={0.2}>
          <div className="mt-12 sm:mt-20 rounded-[2.5rem] border border-primary-glow/20 bg-glass p-6 sm:p-10 shadow-card">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-4">
              {products.map((p, i) => (
                <motion.div
                  key={p}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.025, duration: 0.5 }}
                  className="group flex items-center gap-3 border-b border-primary-glow/10 py-3 text-sm text-muted-foreground transition hover:border-primary-glow/40 hover:text-foreground"
                >
                  <span className="font-mono text-[10px] text-primary-glow/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p}</span>
                  <span className="ml-auto text-primary-glow opacity-0 transition group-hover:opacity-100">
                    →
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


function Index() {
  return (
    <main className="bg-background text-foreground">
      <ScrollProgress />
      <Hero />
      <BeyondSection />
      <Marquee
        items={[
          "Engineering Excellence",
          "Beyond Expectations",
          "28 Years Strong",
          "Industrial Precision",
          "Trusted Worldwide",
        ]}
      />
      <EngineeringSection />
      <AboutSection />
      <ServicesSection />
      <Marquee
        items={[
          "Heat Exchangers",
          "Pressure Vessels",
          "Switchgear",
          "Turbochargers",
          "EPC Services",
          "Plant Erection",
        ]}
      />
      <EsteraSection />
      <HiTechSection />
      <ProductRange />
    </main>
  );
}
