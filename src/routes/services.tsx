import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal, GlowOrb, TiltCard } from "@/components/ui/animations";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  const servicesData = [
    {
      id: "01",
      title: "Heavy Fabrication",
      description: "Custom heavy fabrication for industrial, power, and manufacturing sectors. We specialize in complex steel structures, industrial piping, and precision-engineered assemblies that withstand extreme conditions.",
      icon: "🏭",
    },
    {
      id: "02",
      title: "Plant Erection & Commissioning",
      description: "End-to-end plant erection services from civil foundations to mechanical assembly and electrical integration. Ensuring safe, efficient, and timely commissioning of heavy industrial plants.",
      icon: "🏗️",
    },
    {
      id: "03",
      title: "EPC Contracting",
      description: "Comprehensive Engineering, Procurement, and Construction services. We deliver turnkey projects with advanced project management, ensuring quality control and adherence to global safety standards.",
      icon: "📋",
    },
    {
      id: "04",
      title: "Industrial Maintenance",
      description: "Predictive and preventive maintenance services to minimize downtime and maximize operational efficiency. Our expert teams provide rapid response for critical machinery and plant shutdowns.",
      icon: "🔧",
    },
    {
      id: "05",
      title: "Electrical Automation",
      description: "Advanced electrical systems, PLC programming, switchgear installation, and industrial automation solutions to modernize your facility and optimize energy consumption.",
      icon: "⚡",
    },
    {
      id: "06",
      title: "Pressure Vessels & Exchangers",
      description: "Design and manufacturing of high-capacity pressure vessels, heat exchangers, and process equipment compliant with ASME and international engineering codes.",
      icon: "🛢️",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-8 pt-48 pb-24 text-foreground">
      <GlowOrb className="-left-40 top-40" color="#2563EB" size={800} />
      <GlowOrb className="right-0 top-1/2" color="#60A5FA" size={500} />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">/// What we do</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9]">
            Engineering <br />
            <span className="text-electric italic font-light">Services.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            From complex EPC projects to precision manufacturing, MS TECH delivers scalable, high-performance industrial solutions across the globe. Explore our comprehensive service offerings designed to meet the demands of tomorrow.
          </p>
        </Reveal>

        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.1}>
              <TiltCard>
                <div className="group relative h-full overflow-hidden rounded-[2rem] border border-primary-glow/20 bg-glass p-10 transition-all hover:border-primary-glow/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                  {/* Glow effect on hover */}
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-glow/30 blur-3xl opacity-0 transition group-hover:opacity-100" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{service.icon}</span>
                    <span className="font-mono text-xs font-bold text-primary-glow/50">{service.id}</span>
                  </div>

                  <h3 className="mt-10 font-display text-2xl font-black tracking-wide text-white">
                    {service.title}
                  </h3>
                  
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-primary-glow opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-2">
                    <span className="text-[10px] uppercase tracking-[0.2em]">Learn More</span>
                    <span>→</span>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Call to Action */}
        <Reveal delay={0.6}>
          <div className="mt-32 rounded-[2.5rem] border border-primary-glow/30 bg-gradient-to-br from-primary-deep/20 to-background p-12 text-center shadow-card relative overflow-hidden">
            <GlowOrb className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" color="#2563EB" size={400} />
            <div className="relative z-10">
              <h2 className="font-display text-3xl sm:text-4xl font-black">Ready to start your project?</h2>
              <p className="mt-4 text-muted-foreground">Contact our engineering team to discuss your requirements.</p>
              <a href="/contact" className="mt-8 inline-block rounded-full bg-gradient-to-r from-primary-deep to-primary-glow px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:shadow-[0_0_20px_rgba(96,165,250,0.6)]">
                Get in Touch
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
