import { motion, useScroll, useSpring, useInView, animate, useMotionValue } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export const Reveal = ({
  children,
  delay = 0,
  className = "",
  y = 40,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-primary-deep via-primary to-primary-glow shadow-[0_0_20px_#60A5FA]"
    />
  );
};

export const CountUp = ({
  to,
  suffix = "",
  duration = 2,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref}>
      {Math.round(val)}
      {suffix}
    </span>
  );
};

export const SplitTitle = ({ text, className = "" }: { text: string; className?: string }) => (
  <span className={`inline-block ${className}`}>
    {text.split("").map((ch, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 60, rotateX: -90 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: i * 0.04, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
        style={{ transformOrigin: "50% 100%" }}
      >
        {ch === " " ? "\u00A0" : ch}
      </motion.span>
    ))}
  </span>
);

export const TiltCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRX = useSpring(rx, { stiffness: 200, damping: 20 });
  const sRY = useSpring(ry, { stiffness: 200, damping: 20 });
  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * 12);
        rx.set(-py * 12);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: sRX, rotateY: sRY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const Marquee = ({ items }: { items: string[] }) => (
  <div className="relative overflow-hidden border-y border-primary-glow/15 bg-card-grad py-6">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...items, ...items].map((it, i) => (
        <span
          key={i}
          className="mx-10 inline-flex items-center gap-6 font-display text-2xl font-black uppercase tracking-widest md:text-4xl"
        >
          <span className="text-electric italic font-light">{it}</span>
          <span className="h-2 w-2 rounded-full bg-primary-glow shadow-[0_0_18px_#60A5FA]" />
        </span>
      ))}
    </div>
  </div>
);

export const GlowOrb = ({
  className = "",
  color = "#2563EB",
  size = 600,
}: {
  className?: string;
  color?: string;
  size?: number;
}) => (
  <div
    aria-hidden
    className={`pointer-events-none absolute rounded-full blur-[120px] opacity-50 animate-float-glow ${className}`}
    style={{
      width: size,
      height: size,
      background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    }}
  />
);

export const CurvedDivider = ({ flip = false }: { flip?: boolean }) => (
  <div className={`relative h-24 w-full ${flip ? "rotate-180" : ""}`} aria-hidden>
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="cdg" x1="0" x2="1">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="50%" stopColor="#1E3A8A" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <path d="M0,40 Q360,100 720,50 T1440,40 L1440,100 L0,100 Z" fill="url(#cdg)" />
    </svg>
  </div>
);
