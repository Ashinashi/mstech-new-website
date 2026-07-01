import { createFileRoute, Link } from "@tanstack/react-router";
import {
  motion,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Factory, Droplet, Settings, ArrowRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import factoryWeldingImg from "@/assets/hero_worker.png";
import factoryAssemblyImg from "@/assets/factory.jpg";
import mechanicalImg from "@/assets/mechanical_factory.png";
import factoryImg from "@/assets/factory.jpg";
import engineeringImg from "@/assets/engineering.jpg";
import electricalImg from "@/assets/estera_electrical.png";
import hitechImg from "@/assets/hitech.jpg";
import solarFarmImg from "@/assets/solar_farm.png";
import laserCuttingImg from "@/assets/laser_cutting.png";
import industrialPackingImg from "@/assets/industrial_packing.png";
import powderCoatingImg from "@/assets/powder_coating.png";
import electricalSwitchgearImg from "@/assets/estera_electrical.png";

import workerImg1 from "@/assets/south_indian_workers_metal_box_1.png";
import workerImg2 from "@/assets/south_indian_workers_metal_box_3.png";
import workerImg3 from "@/assets/south_indian_workers_metal_box_4.png";

export const Route = createFileRoute("/")({
  component: Index,
});

import { Reveal, ScrollProgress, CountUp } from "@/components/ui/animations";

/* ---------- Hero ---------- */

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    { img: factoryWeldingImg },
    { img: mechanicalImg },
    { img: factoryAssemblyImg },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center bg-black text-white overflow-hidden pt-24">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img src={slide.img} alt={`Slide ${index + 1}`} className="absolute inset-0 h-full w-full object-cover" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 sm:px-6 md:px-8 pt-20 pb-48 text-center flex flex-col items-center">
        <Reveal>
          <p className="font-bold tracking-widest text-lg sm:text-xl mb-4 text-white drop-shadow-md">
            Industrial Excellence Since 1996
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-black leading-tight tracking-tight mb-4 drop-shadow-lg">
            28 Years Of <br />
            Shaping Progress.
          </h1>
          <p className="mx-auto max-w-2xl text-base font-light text-white/50 mb-12 tracking-wide">
            Shaping Industrial Progress with Innovative, Dependable & Scalable Solutions Worldwide.
          </p>
          
          <div className="flex flex-col items-center gap-12">
            <Link to="/contact" className="bg-primary hover:bg-primary-deep text-white px-8 py-4 text-sm font-bold tracking-widest uppercase transition-colors shadow-lg">
              Get to Know Us
            </Link>
            
            {/* Dots (now in normal flow to avoid overlapping) */}
            <div className="flex justify-center gap-3 z-30">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide ? "bg-white scale-125" : "bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Red Banner */}
      <div className="absolute bottom-0 left-0 w-full bg-primary py-10 px-8 z-30">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-wide">
            A High Quality Industrial Services
          </h2>
          <button className="bg-[#1a1a1a] hover:bg-black text-white px-8 py-4 text-sm font-bold tracking-widest uppercase transition-colors">
            Discover More
          </button>
        </div>
      </div>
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
    <section className="relative py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          {/* Left: Image with floating stats */}
          <Reveal className="relative">
            <div className="relative h-[600px] w-full">
              <img src={workerImg1} alt="Factory Assembly" className="h-full w-full object-cover" />
            </div>
          </Reveal>

          {/* Right: Content */}
          <Reveal delay={0.2}>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">About Company</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black leading-tight uppercase text-foreground mb-6">
              Beyond <br />
              <span className="text-primary">Expectations.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              For nearly three decades, MS TECH has been pushing the limits of what's possible. We combine exceptional craftsmanship, cutting-edge innovation, and industrial-grade reliability into every project we deliver. Our holistic approach ensures optimal performance and enduring quality.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div key={f} className="flex items-center gap-3">
                  <div className="h-5 w-5 flex items-center justify-center bg-primary rounded-full text-white shrink-0">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
                  </div>
                  <span className="font-bold text-foreground text-sm uppercase">{f}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Engineering hero ---------- */

function EngineeringSection() {
  return (
    <section className="relative py-24 md:py-32 bg-secondary text-white overflow-hidden clip-angled">
      <div className="absolute inset-0">
        <img src={workerImg2} alt="Engineering" className="h-full w-full object-cover opacity-20 mix-blend-luminosity" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8 text-center flex flex-col items-center">
        <Reveal>
          <div className="bg-primary h-20 w-20 flex items-center justify-center rounded-full mb-8 mx-auto cursor-pointer hover:scale-110 transition-transform shadow-[0_0_20px_rgba(230,57,70,0.5)]">
             <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-6">
            Manufacturing Excellence.
          </h2>
          <p className="max-w-3xl text-gray-300 mx-auto leading-relaxed text-lg">
            At the core of MS Tech lies a commitment to manufacturing excellence, where precision engineering meets innovative thinking. By combining advanced technology and skilled expertise, we provide engineering solutions that drive industrial progress.
          </p>
        </Reveal>
      </div>
    </section>
  );
}



/* ---------- Estera ---------- */

function EsteraSection() {
  return (
    <section id="estera" className="relative py-20 md:py-32 bg-secondary text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <Reveal>
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Division</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-black leading-tight uppercase mb-6">
              Estera Electrical <br />Products
            </h2>
            <p className="text-gray-300 leading-relaxed mb-8">
              A specialist division of MS TECH delivering robust electrical solutions — switchgear, control panels, distribution systems and custom engineered products built for demanding industrial environments.
            </p>
            <ul className="space-y-4">
              {[
                "Low & Medium Voltage Switchgear",
                "Motor Control Centers (MCC)",
                "Power Distribution Boards",
                "Automation & Control Panels"
              ].map(item => (
                <li key={item} className="flex items-center gap-4">
                  <span className="text-primary"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4V8z" fill="white"/></svg></span>
                  <span className="font-bold uppercase text-sm tracking-wider">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="relative">
             <div className="relative h-[500px] border-l-8 border-primary">
                <img src={electricalSwitchgearImg} alt="Estera Electrical Division" className="h-full w-full object-cover" />
             </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hi-Tech ---------- */

function HiTechSection() {
  return (
    <section id="hitech" className="relative py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          <Reveal className="relative order-2 md:order-1">
             <div className="relative h-[500px] border-r-8 border-primary">
                <img src={workerImg3} alt="Hi-Tech" className="h-full w-full object-cover" />
             </div>
          </Reveal>
          <Reveal delay={0.2} className="order-1 md:order-2">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Hi-Tech</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-black leading-tight uppercase mb-6 text-foreground">
              Precision <br />Engineering
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              HI-TECH, the precision-engineering arm of MS TECH, develops advanced mechanical assemblies, turbo systems, and high-performance components for automotive and heavy industry clients.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { n: 28, s: "+", l: "Years" },
                { n: 500, s: "+", l: "Projects" },
                { n: 50, s: "+", l: "Partners" },
                { n: 24, s: "/7", l: "Support" },
              ].map(item => (
                <div key={item.l} className="bg-muted p-6 border-l-4 border-primary">
                   <div className="font-display text-3xl font-black text-foreground">
                     <CountUp to={item.n} suffix={item.s} />
                   </div>
                   <div className="text-xs uppercase tracking-widest font-bold text-gray-500 mt-2">{item.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Product Range ---------- */

function ProductRange() {
  const products = [
    "Heat Exchangers", "Pressure Vessels", "Storage Tanks", "Reactors",
    "Columns & Towers", "Heavy Fabrications", "Piping Systems", "Insulation",
    "Switchgear Panels", "Control Panels", "MCC Panels", "PDB Panels",
    "Automation Systems", "Turbochargers", "Mechanical Assemblies", "Process Skids",
    "Industrial Boilers", "Air Receivers", "Silos & Hoppers", "Steel Structures",
    "EPC Services", "Plant Erection", "Civil Works", "Maintenance Contracts",
  ];

  return (
    <section id="products" className="relative py-20 md:py-32 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
             <span className="h-px w-12 bg-primary"></span>
             <span className="text-primary font-bold tracking-widest uppercase text-sm">Catalogue</span>
             <span className="h-px w-12 bg-primary"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-black uppercase text-foreground">Product Range</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p, i) => (
             <Reveal key={p} delay={(i % 4) * 0.05}>
                <div className="bg-white p-4 flex items-center justify-between border-b-2 border-transparent hover:border-primary transition-colors cursor-default shadow-sm">
                   <span className="font-bold text-sm uppercase text-foreground">{p}</span>
                   <span className="text-gray-300">
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                   </span>
                </div>
             </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GroupCompaniesSection() {
  const companies = [
    { 
      title: "SM Tech", 
      desc: "Delivering core industrial solutions and comprehensive EPC services with a focus on sustainable infrastructure development. We handle end-to-end project management from conceptualization to full-scale commissioning.",
      img: workerImg1,
      span: "md:col-span-2 md:row-span-2"
    },
    { 
      title: "HI-TECH Fiber Industries", 
      desc: "Specializing in the advanced manufacturing of high-strength fiber and composite materials. Our facilities produce lightweight, durable components critical for the heavy machinery sectors.",
      img: hitechImg,
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      title: "MS Tech Engineering Company", 
      desc: "The backbone of our precision engineering. We design and construct massive pressure vessels, heat exchangers, and complex steel architectures to global industrial standards.",
      img: engineeringImg,
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      title: "UK Engineering & Powder Coating", 
      desc: "Providing premium surface finishing, industrial-grade powder coating, and anti-corrosion treatments to ensure heavy equipment withstands the harshest environments.",
      img: powderCoatingImg,
      span: "md:col-span-2 md:row-span-1"
    },
    { 
      title: "SM Tech Packing & Forwarding", 
      desc: "Offering secure, robust logistics and industrial packaging solutions for the safe global forwarding of heavy machinery and delicate engineering components.",
      img: industrialPackingImg,
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      title: "SM Tech Laser Industries", 
      desc: "Harnessing cutting-edge technology for high-precision laser cutting, CNC machining, and advanced metal fabrication required for intricate industrial parts.",
      img: laserCuttingImg,
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      title: "Solar Division", 
      desc: "Driving the transition to renewable energy with comprehensive solar infrastructure. We design and install large-scale industrial solar power plants.",
      img: solarFarmImg,
      span: "md:col-span-2 md:row-span-1"
    },
  ];

  return (
    <section className="relative py-20 md:py-32 bg-black text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-black to-black opacity-50" />
      
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8">
        <div className="text-center mb-20">
          <Reveal>
            <div className="flex flex-col items-center justify-center gap-2 mb-4">
               <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Ecosystem</span>
               <span className="h-0.5 w-12 bg-primary"></span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight">
              MS Tech Group of Industries
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-4">
          {companies.map((company, i) => (
            <Reveal 
              key={company.title} 
              delay={i * 0.1} 
              className={`group relative overflow-hidden rounded-2xl ${company.span}`}
            >
              <div className="absolute inset-0">
                <img 
                  src={company.img} 
                  alt={company.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
              </div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
                  <h3 className="font-display text-2xl md:text-3xl font-black text-white mb-3">
                    {company.title}
                  </h3>
                  <div className="h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:h-auto group-hover:opacity-100 group-hover:mt-4">
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {company.desc}
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-widest hover:text-white transition-colors">
                      Learn More <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground font-body">
      <ScrollProgress />
      <Hero />
      <BeyondSection />
      <GroupCompaniesSection />
      <EngineeringSection />
      <EsteraSection />
      <HiTechSection />
      <ProductRange /> 
    </main>
  );
}
