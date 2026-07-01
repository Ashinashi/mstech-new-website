import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

import engineeringImg from "@/assets/oil_and_gas.png";
import electricalImg from "@/assets/construction_site.png";
import factoryImg from "@/assets/about_worker.png";
import hitechImg from "@/assets/mechanical_factory.png";
import powderCoatingImg from "@/assets/powder_coating.png";
import industrialPackingImg from "@/assets/industrial_packing.png";
import laserCuttingImg from "@/assets/laser_cutting.png";
import solarFarmImg from "@/assets/solar_farm.png";

export const Route = createFileRoute("/industries/")({
  component: ServicesPage,
});

function ServicesPage() {
  const services = [
    {
      title: "ESTERA",
      description: "ESTERA specializes in intelligent power distribution and PLC automation.",
      image: electricalImg,
      link: "/industries/estera",
    },
    {
      title: "SM Tech",
      description: "Delivering core industrial solutions and comprehensive EPC services with a focus on sustainable infrastructure development.",
      image: factoryImg,
      link: "/industries/smtech",
    },
    {
      title: "HI-TECH",
      description: "Specializing in the advanced manufacturing of high-strength fiber and composite materials critical for heavy machinery.",
      image: hitechImg,
      link: "/industries/hitech",
    },
    /* {
      title: "MS Tech Engineering Company",
      description: "The backbone of our precision engineering. We design and construct massive pressure vessels and complex steel architectures.",
      image: engineeringImg,
      link: "/industries/mstech",
    },
    {
      title: "UK Engineering & Powder Coating",
      description: "Providing premium surface finishing, industrial-grade powder coating, and anti-corrosion treatments.",
      image: powderCoatingImg,
      link: "/industries/uk-engineering",
    },
    {
      title: "SM Tech Packing & Forwarding",
      description: "Offering secure, robust logistics and industrial packaging solutions for the safe global forwarding of heavy machinery.",
      image: industrialPackingImg,
      link: "/industries/packing",
    },
    {
      title: "SM Tech Laser Industries",
      description: "Harnessing cutting-edge technology for high-precision laser cutting, CNC machining, and advanced metal fabrication.",
      image: laserCuttingImg,
      link: "/industries/laser",
    },
    {
      title: "Solar Division",
      description: "Driving the transition to renewable energy with comprehensive solar infrastructure. We design and install large-scale industrial solar plants.",
      image: solarFarmImg,
      link: "/industries/solar",
    } */
  ];

  return (
    <main className="min-h-screen bg-background px-8 pt-48 pb-28 text-foreground">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] uppercase tracking-[0.5em] text-primary-glow"
        >
          /// Our Divisions
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9]"
        >
          Explore Our <br />
          <span className="text-electric italic font-light">
            Services.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground"
        >
          Discover the specialized divisions of MS TECH Group delivering
          engineering excellence, industrial innovation and high-performance
          solutions worldwide.
        </motion.p>

        <div className="mt-24 grid gap-8 md:grid-cols-2">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <Link to={service.link}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 120 }}
                  className="group relative h-[420px] overflow-hidden rounded-[2.5rem] border border-primary-glow/20 shadow-card"
                >
                  {/* Background Image */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                  {/* Glow */}
                  <div className="absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl opacity-0 transition duration-700 group-hover:opacity-100" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-10">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-primary-glow">
                      /// Division
                    </p>

                    <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white">
                      {service.title}
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-300">
                      {service.description}
                    </p>

                    <div className="mt-6 flex items-center gap-3 text-primary-glow">
                      <span className="text-xs uppercase tracking-[0.3em]">
                        Explore
                      </span>

                      <span className="transition group-hover:translate-x-2">
                        →
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}