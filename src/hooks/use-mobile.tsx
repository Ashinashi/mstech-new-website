import { createFileRoute } from "@tanstack/react-router";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { useRef } from "react";

import heroBg from "@/assets/hero-bg.jpg";
import engineeringImg from "@/assets/engineering.jpg";
import factoryImg from "@/assets/factory.jpg";
import electricalImg from "@/assets/electrical.jpg";
import hitechImg from "@/assets/hitech.jpg";
import productRangeImg from "@/assets/product-range.jpg";

import {
  Reveal,
  ScrollProgress,
  CountUp,
  SplitTitle,
  TiltCard,
  Marquee,
  GlowOrb,
} from "@/components/ui/animations";

import { useResponsive } from "@/hooks/useResponsive";

export const Route = createFileRoute("/")({
  component: Index,
});

/* ---------- HERO ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { isMobile } = useResponsive();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smx = useSpring(mx, {
    stiffness: 60,
    damping: 20,
  });

  const smy = useSpring(my, {
    stiffness: 60,
    damping: 20,
  });

  const orb1X = useTransform(smx, (v) => v * 20);
  const orb1Y = useTransform(smy, (v) => v * 20);

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        if (isMobile) return;

        const r = (
          e.currentTarget as HTMLElement
        ).getBoundingClientRect();

        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative min-h-[100svh] overflow-hidden bg-black"
    >
      {/* BACKGROUND */}

      <motion.img
        src={heroBg}
        alt=""
        style={{ y, opacity }}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />

      <div className="absolute inset-0 bg-black/70" />

      {/* ORBS */}

      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="hidden md:block"
      >
        <GlowOrb
          className="-top-40 -left-40"
          color="#2563EB"
          size={600}
        />
      </motion.div>

      {/* CONTENT */}

      <motion.div
        style={{ opacity }}
        className="
        relative z-10
        mx-auto
        flex
        min-h-[100svh]
        max-w-7xl
        flex-col
        items-center
        justify-center
        px-4
        sm:px-6
        text-center
      "
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="
          mb-4
          rounded-full
          border
          border-blue-400/20
          bg-white/5
          px-4
          py-2
          text-[9px]
          sm:text-[10px]
          uppercase
          tracking-[0.4em]
          text-blue-300
        "
        >
          Group of Industries
        </motion.p>

        {/* MAIN NUMBER */}
<div className="relative flex flex-col items-center">
  <motion.h1
    initial={{
      opacity: 0,
      scale: 0.7,
    }}
    animate={{
      opacity: 1,
      scale: 1,
    }}
    transition={{
      duration: 1.2,
    }}
    className="
      relative
      font-black
      leading-none
      tracking-tighter
      text-[34vw]
      sm:text-[24vw]
      md:text-[15rem]
    "
  >
    <span className="text-blue-400">28</span>
  </motion.h1>

  {/* YEARS */}
  <div
    className="
      mt-4
      sm:mt-2
      flex
      items-center
      gap-2
      sm:gap-4
    "
  >
    <div className="h-px w-8 sm:w-16 bg-blue-400" />

    <span
      className="
        text-sm
        sm:text-xl
        uppercase
        tracking-[0.4em]
        text-white
      "
    >
      <SplitTitle text="Years" />
    </span>

    <div className="h-px w-8 sm:w-16 bg-blue-400" />
  </div>
</div>

        {/* DESCRIPTION */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="
          mx-auto
          mt-8
          max-w-2xl
          px-2
          text-sm
          leading-relaxed
          text-gray-300
          sm:text-base
          md:text-lg
        "
        >
          Shaping Industrial Progress with Innovative,
          Dependable & Scalable Solutions Worldwide.
        </motion.p>

        {/* SCROLL INDICATOR */}

        <div className="mt-10 sm:mt-16">
          <div className="relative h-10 w-px bg-blue-400/30">
            <motion.div
              animate={{
                y: [0, 30, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="absolute top-0 h-3 w-px bg-blue-400"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- BEYOND ---------- */

function BeyondSection() {
  const features = [
    "Engineering Strength",
    "Industrial Precision",
    "Trusted Performance",
    "Commitment to Quality",
    "Advanced Technology",
    "Timely Delivery",
  ];

  return (
    <section className="relative py-20 md:py-32">
      <div
        className="
        mx-auto
        grid
        max-w-7xl
        gap-12
        px-4
        sm:px-6
        md:grid-cols-2
        md:items-center
      "
      >
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-blue-400">
            /// MS TECH
          </p>

          <h2
            className="
            mt-4
            text-4xl
            font-black
            leading-tight
            sm:text-5xl
            md:text-7xl
          "
          >
            Beyond
            <br />

            <span className="italic text-blue-400">
              Expectations.
            </span>
          </h2>

          <p
            className="
            mt-6
            max-w-xl
            text-sm
            leading-relaxed
            text-gray-400
            sm:text-base
          "
          >
            We combine exceptional craftsmanship,
            innovation and industrial reliability into
            every project.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div
            className="
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-2
          "
          >
            {features.map((f) => (
              <div
                key={f}
                className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-4
                text-sm
              "
              >
                {f}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- ENGINEERING ---------- */

function EngineeringSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[70svh] md:h-[100svh]">
        <img
          src={engineeringImg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div
          className="
          relative z-10
          mx-auto
          flex
          h-full
          max-w-7xl
          flex-col
          justify-end
          px-4
          pb-16
          sm:px-6
          md:pb-32
        "
        >
          <h2
            className="
            text-4xl
            font-black
            leading-tight
            sm:text-5xl
            md:text-7xl
          "
          >
            Manufacturing
            <br />

            <span className="italic text-blue-400">
              Excellence.
            </span>
          </h2>

          <p
            className="
            mt-6
            max-w-xl
            text-sm
            leading-relaxed
            text-gray-300
            sm:text-base
          "
          >
            Delivering reliable and integrated
            industrial engineering solutions.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- PRODUCT RANGE ---------- */

function ProductRange() {
  const products = [
    "Heat Exchangers",
    "Pressure Vessels",
    "Storage Tanks",
    "Reactors",
    "Columns & Towers",
    "Heavy Fabrications",
    "Switchgear Panels",
    "Control Panels",
    "Automation Systems",
    "Turbochargers",
    "Process Skids",
    "Industrial Boilers",
  ];

  return (
    <section className="relative py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2
          className="
          text-4xl
          font-black
          leading-tight
          sm:text-5xl
          md:text-7xl
        "
        >
          Product
          <br />

          <span className="italic text-blue-400">
            Range.
          </span>
        </h2>

        <div
          className="
          mt-12
          grid
          grid-cols-1
          gap-4
          sm:grid-cols-2
          md:grid-cols-4
        "
        >
          {products.map((p, i) => (
            <div
              key={p}
              className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-4
            "
            >
              <div className="text-xs text-blue-400">
                {String(i + 1).padStart(2, "0")}
              </div>

              <div className="mt-2 text-sm sm:text-base">
                {p}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- INDEX ---------- */

function Index() {
  return (
    <main className="overflow-x-hidden bg-black text-white">
      <ScrollProgress />

      <Hero />

      <BeyondSection />

      <Marquee
        items={[
          "Engineering Excellence",
          "Beyond Expectations",
          "28 Years Strong",
          "Industrial Precision",
        ]}
      />

      <EngineeringSection />

      <ProductRange />
    </main>
  );
}

export default Index;