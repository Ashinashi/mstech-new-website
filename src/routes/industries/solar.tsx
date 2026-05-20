import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import { Sun, BatteryCharging, Gauge, Globe, Zap, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/industries/solar")({
  component: SolarPage,
});

function SolarPage() {
  const stats = [
    { label: "Installed Capacity", value: "150+ Megawatts" },
    { label: "Annual Carbon Offset", value: "85,000 Tons" },
    { label: "Module Efficiency", value: "22.8% Premium" },
    { label: "O&M Support Response", value: "< 2 Hours" },
  ];

  const services = [
    {
      title: "Commercial Solar EPC",
      icon: <Sun className="w-5 h-5 text-emerald-400" />,
      desc: "Full engineering, procurement, and construction services. Custom structural racking built to withstand 180 km/h winds, optimal string design, and high-efficiency inverter setups.",
    },
    {
      title: "Grid & Net-Metering Integration",
      icon: <Zap className="w-5 h-5 text-emerald-400" />,
      desc: "Streamlining power exports back to high-voltage local grids. Automated synchronization, protection relays, and bidirectional metering setups to maximize investment returns.",
    },
    {
      title: "Industrial Battery Storage (BESS)",
      icon: <BatteryCharging className="w-5 h-5 text-emerald-400" />,
      desc: "Megawatt-scale battery systems incorporating thermal management and smart peak-shaving controllers, enabling continuous off-grid manufacturing runs.",
    },
    {
      title: "Drone-Assisted Metrology & O&M",
      icon: <Gauge className="w-5 h-5 text-emerald-400" />,
      desc: "Periodic thermal drone imaging to identify micro-cracks or hot spots, coupled with mechanized dry cleaning to keep conversion efficiency at 100%.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#020604] text-[#d1e7dd] pt-32 pb-24 overflow-hidden relative">
      {/* Green light beam overlays */}
      <div className="absolute top-10 left-10 w-[700px] h-[700px] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-lime-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Category Header */}
        <Reveal>
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-widest text-[#10b981]">
            <span>Industries</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-400">Solar Division</span>
          </div>
        </Reveal>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-28">
          
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                SOLAR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">
                  DIVISION.
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
                Engineering renewable solar systems for the heavy industrial sector. We design and install megawatt-range solar farms and intelligent micro-grids to drive cleaner, cheaper manufacturing operations.
              </p>
            </Reveal>

            {/* Environmental Metric Table */}
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4 border-t border-b border-emerald-950/80 py-8 font-mono">
                {stats.map((st) => (
                  <div key={st.label} className="space-y-1">
                    <span className="text-xs text-emerald-700/60 uppercase tracking-wider">{st.label}</span>
                    <span className="block text-xl sm:text-2xl font-bold text-white tracking-tight">{st.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Glassmorphism Solar Image Frame */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-emerald-500/10 rounded-[2.5rem] blur-3xl group-hover:bg-emerald-500/20 transition-all duration-700 pointer-events-none -z-10" />
            
            <Reveal delay={0.3}>
              <div className="overflow-hidden rounded-[2.5rem] border border-emerald-500/25 p-3 bg-emerald-950/5 backdrop-blur-md hover:border-emerald-500/40 transition-colors duration-500 relative">
                
                {/* Green Energy Status Tag */}
                <div className="absolute top-6 left-6 z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-emerald-500/20 text-[9px] font-mono text-emerald-400 flex items-center gap-1.5 shadow-lg">
                  <Globe className="w-3 h-3 text-emerald-400" />
                  <span>ECO-ENERGY ACTIVE</span>
                </div>

                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80"
                    alt="Industrial solar panels array field sunny day"
                    className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-emerald-950/20 mix-blend-overlay" />
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* Clean Tech Services Grid */}
        <div>
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Solar Infrastructure Services
              </h2>
              <div className="h-1 w-20 bg-emerald-400 mx-auto rounded-full" />
              <p className="text-gray-400">
                End-to-end solar solutions customized for manufacturing plants, heavy factories, and commercial logistics warehouses.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((ser, idx) => (
              <Reveal key={ser.title} delay={idx * 0.1}>
                <div className="bg-emerald-950/5 backdrop-blur-md border border-emerald-900/30 hover:border-emerald-500/30 p-8 rounded-3xl transition-all duration-300 h-full flex flex-col justify-between group relative">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                      {ser.icon}
                    </div>
                    <h3 className="text-lg font-bold uppercase text-white tracking-tight">{ser.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed">{ser.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
