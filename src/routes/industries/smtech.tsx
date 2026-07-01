import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import { Cpu, Wrench, ShieldCheck, Settings, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/industries/smtech")({
  component: SMTechPage,
});

function SMTechPage() {
  const stats = [
    { label: "Machining Tolerance", value: "±0.005 mm" },
    { label: "CNC Production Line", value: "5-Axis High Speed" },
    { label: "Facility Footprint", value: "14,500 m²" },
    { label: "Yearly Cast Output", value: "12,000+ Tons" },
  ];

  const capabilities = [
    {
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      title: "5-Axis CNC Machining",
      desc: "Ultra-precision turning and milling for aerospace, automotive, and heavy machinery components with microscopic tolerance controls.",
    },
    {
      icon: <Wrench className="w-6 h-6 text-cyan-400" />,
      title: "Heavy Mechanical Assembly",
      desc: "Complete structural assembly of massive industrial equipment, industrial gearboxes, and large-scale plant systems.",
    },
    {
      icon: <Settings className="w-6 h-6 text-cyan-400" />,
      title: "Custom Rotors & Lathe Work",
      desc: "Large-diameter lathe operations, surface treatments, and dynamic balancing of high-speed industrial turbine rotors.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-cyan-400" />,
      title: "NDT Quality Assurance",
      desc: "Rigorous Non-Destructive Testing, including ultrasonic testing, magnetic particle analysis, and coordinate measuring machines (CMM).",
    },
  ];

  const steps = [
    { num: "01", step: "CAD/CAM Integration", detail: "Translating engineering specifications into optimal toolpath designs." },
    { num: "02", step: "Raw Material Profiling", detail: "Ultrasonic testing of high-grade alloy materials to eliminate internal defects." },
    { num: "03", step: "Precision Fabricating", detail: "Executing multi-axis machining sequences and high-strength welding operations." },
    { num: "04", step: "Laser Metrology & Testing", detail: "Final laser coordinate validation before dispatching to the client." },
  ];

  return (
    <main className="min-h-screen bg-[#0a0f18] text-[#e2e8f0] pt-32 pb-24 overflow-hidden relative">
      {/* CAD Grid Overlay Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.07] pointer-events-none" />
      
      {/* Ambient Technical Glow */}
      <div className="absolute top-1/4 left-1/3 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Breadcrumb / Category */}
        <Reveal>
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-widest text-cyan-400">
            <span>Industries</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-400">SM Tech Mechanical</span>
          </div>
        </Reveal>

        {/* Hero Section with Cad Blueprint aesthetic */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-28">
          
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                SM TECH <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  MECHANICAL.
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
                Driving industrial engineering through absolute mechanical precision. From high-tolerance custom tooling to massive assembly components, we manufacture the core systems that move the global economy.
              </p>
              <a href="https://smtechengineeringindia.com/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-block px-8 py-3 bg-cyan-500 text-white font-bold uppercase tracking-widest text-sm rounded hover:bg-cyan-400 transition-colors duration-300 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                View More Details
              </a>
            </Reveal>

            {/* Technical Stats Table */}
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-800 py-8 font-mono">
                {stats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</span>
                    <span className="block text-xl sm:text-2xl font-bold text-white tracking-tight">{stat.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Technical Drawing Framed Unsplash Image */}
          <div className="lg:col-span-5 relative">
            <Reveal delay={0.3}>
              <div className="relative border border-cyan-500/20 p-4 bg-slate-900/40 backdrop-blur-md rounded-2xl">
                {/* CAD corner marks */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400/50" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-cyan-400/50" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-cyan-400/50" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400/50" />
                
                <div className="overflow-hidden rounded-lg aspect-[4/3] relative group">
                  <img
                    src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
                    alt="SM Tech CNC Machining Station"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-cyan-950/20 mix-blend-overlay" />
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* Capabilities Grid */}
        <div className="mb-28">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Engineering Capabilities
              </h2>
              <div className="h-1 w-20 bg-cyan-400 mx-auto rounded-full" />
              <p className="text-gray-400">
                Operating high-spec machining hubs outfitted with advanced robotic equipment to meet cleanroom standards and heavy-industry certifications.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.1}>
                <div className="bg-slate-900/30 border border-slate-800 hover:border-cyan-500/40 p-8 rounded-2xl hover:shadow-[0_0_30px_rgba(34,211,238,0.05)] transition-all duration-300 h-full flex gap-6">
                  <div className="w-12 h-12 shrink-0 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center">
                    {cap.icon}
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold uppercase text-white tracking-tight">{cap.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Workflow Timeline */}
        <div>
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Our Production Cycle
              </h2>
              <div className="h-1 w-20 bg-cyan-400 mx-auto rounded-full" />
              <p className="text-gray-400">
                Every project runs through a verified sequence of engineering checks, assuring complete structural integrity and standard compliance.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 font-mono">
            {steps.map((st, idx) => (
              <Reveal key={st.num} delay={idx * 0.15}>
                <div className="bg-slate-900/20 border-t-2 border-slate-800 hover:border-cyan-400 p-6 space-y-4 rounded-b-xl transition-all duration-300">
                  <span className="text-3xl font-black text-cyan-500/30 block">{st.num}</span>
                  <h4 className="text-lg font-bold text-white uppercase">{st.step}</h4>
                  <p className="text-gray-400 font-sans text-xs leading-relaxed">{st.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}