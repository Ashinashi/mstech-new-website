import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CountUp, TiltCard } from "@/components/ui/animations";

import engineeringImg from "@/assets/engineering.jpg";

export const Route = createFileRoute("/industries/mstech")({
  component: MSTechPage,
});

function MSTechPage() {
  const services = [
    "Industrial Engineering",
    "EPC Solutions",
    "Heavy Fabrication",
    "Pressure Vessel Manufacturing",
    "Heat Exchanger Systems",
    "Plant Erection Services",
    "Industrial Construction",
    "Maintenance & Support",
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO SECTION */}
      <section className="relative h-[90vh] overflow-hidden">
        <img
          src={engineeringImg}
          alt="MS TECH"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[0.5em] text-primary-glow"
          >
            /// MS TECH Group
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-6xl font-black leading-[0.9] md:text-8xl"
          >
            MS TECH <br />
            <span className="text-electric italic font-light">
              Engineering.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-300"
          >
            MS TECH is a leading industrial engineering organization
            delivering world-class fabrication, EPC and manufacturing
            solutions with innovation, precision and reliability for
            industries worldwide.
          </motion.p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-32">
        <div className="mx-auto grid max-w-7xl gap-20 px-8 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">
              /// About MS TECH
            </p>

            <h2 className="mt-4 font-display text-5xl font-black md:text-6xl">
              Engineering <br />
              <span className="text-electric italic font-light">
                Excellence.
              </span>
            </h2>

            <p className="mt-8 leading-relaxed text-muted-foreground">
              With over 28 years of industrial expertise, MS TECH has
              built a strong reputation for delivering high-quality
              engineering solutions tailored for modern industrial needs.
            </p>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              Our integrated approach combines engineering innovation,
              advanced manufacturing and project execution to ensure
              maximum efficiency, durability and customer satisfaction
              across diverse industrial sectors.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[2rem] border border-primary-glow/20"
          >
            <img
              src={engineeringImg}
              alt="MS TECH Engineering"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-card-grad py-32">
        <div className="mx-auto max-w-7xl px-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.5em] text-primary-glow"
          >
            /// Our Services
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 font-display text-5xl font-black md:text-7xl"
          >
            Industrial <span className="text-electric italic font-light">Solutions.</span>
          </motion.h2>

          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="rounded-2xl border border-primary-glow/20 bg-glass p-6 shadow-card"
              >
                <div className="mb-4 h-2 w-12 rounded-full bg-primary-glow" />

                <h3 className="font-display text-2xl font-black">
                  {service}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Advanced engineering and industrial services designed
                  for performance, reliability and long-term value.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-32">
        <div className="mx-auto grid max-w-6xl gap-8 px-8 md:grid-cols-4">
          {[
            [28, "+", "Years Experience"],
            [500, "+", "Projects Completed"],
            [100, "+", "Industrial Clients"],
            [24, "/7", "Technical Support"],
          ].map(([num, suffix, text], i) => (
            <motion.div
              key={text as string}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <TiltCard className="h-full rounded-[2rem] border border-primary-glow/20 bg-glass p-10 text-center shadow-card">
                <h3 className="font-display text-5xl font-black text-electric">
                  <CountUp to={num as number} suffix={suffix as string} />
                </h3>

                <p className="mt-4 text-sm uppercase tracking-[0.3em] text-muted-foreground">
                  {text as string}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="pb-32">
        <div className="mx-auto max-w-5xl px-8">
          <div className="rounded-[3rem] border border-primary-glow/20 bg-glass px-10 py-20 text-center shadow-card">
            <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">
              /// Let's Work Together
            </p>

            <h2 className="mt-6 font-display text-5xl font-black md:text-6xl">
              Building Industries <br />
              <span className="text-electric italic font-light">
                Beyond Expectations.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl leading-relaxed text-muted-foreground">
              Partner with MS TECH for innovative industrial engineering,
              fabrication and EPC solutions designed for future-ready
              industries and global performance standards.
            </p>

            <button className="mt-10 rounded-full border border-primary-glow/30 bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:scale-105 hover:bg-primary-glow">
              Contact MS TECH
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}