import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import { Flame, Zap, Maximize2, Activity, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/industries/laser")({
  component: LaserPage,
});

function LaserPage() {
  const capabilities = [
    {
      title: "Fiber Laser Cutting",
      thickness: "Up to 25mm Mild Steel / 20mm Stainless / 16mm Aluminum",
      desc: "Equipped with state-of-the-art 6kW fiber laser heads to slice through high-density metal plates with absolute structural integrity.",
      icon: <Zap className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Precision CNC Bending",
      thickness: "3-Meter Press Brake Capacity / Multi-Axis Tooling",
      desc: "Advanced folding machinery allowing complex angles and repeating bends with zero material stress or micro-fracturing.",
      icon: <Maximize2 className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Automated Sheet Punching",
      thickness: "High-speed CNC stamping and perforating lines",
      desc: "Multi-tool rotational punches to quickly process heavy grids, custom enclosures, and complex venting patterns.",
      icon: <Activity className="w-5 h-5 text-red-500" />,
    },
    {
      title: "Laser Fusion Welding",
      thickness: "Hermetic sealing & clean seams without grinding",
      desc: "Laser joint fusing that delivers high-strength welds at 5x the speed of traditional TIG, leaving virtually zero heat-affected zones.",
      icon: <Flame className="w-5 h-5 text-red-500" />,
    },
  ];

  const specs = [
    { name: "Laser Power Source", value: "6.0 kW Fiber" },
    { name: "Maximum Bed Travel", value: "3000 x 1500 mm" },
    { name: "Positioning Accuracy", value: "±0.03 mm" },
    { name: "Max Linear Feed Speed", value: "120 m / min" },
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-[#e5e5e5] pt-32 pb-24 overflow-hidden relative">
      {/* Laser line backgrounds */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-red-600/30 via-transparent to-red-600/10 pointer-events-none" />
      <div className="absolute top-[40%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-600/20 to-transparent pointer-events-none" />
      
      {/* Neon Crimson Glows */}
      <div className="absolute top-10 right-10 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Category Header */}
        <Reveal>
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            <span>Industries</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-400">SM Tech Laser</span>
          </div>
        </Reveal>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-28">
          
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                SM TECH <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                  LASER.
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
                Harnessing high-energy fiber optics for extreme precision manufacturing. We specialize in cutting, forming, and welding metallic sheets with zero tolerances and maximum repeat accuracy.
              </p>
            </Reveal>

            {/* Glowing Laser Spec Badges */}
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {specs.map((sp) => (
                  <div key={sp.name} className="border border-red-500/20 bg-red-950/10 backdrop-blur-md p-4 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.03)] hover:border-red-500/50 transition-colors duration-500">
                    <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">{sp.name}</span>
                    <span className="block text-md font-bold font-mono text-white tracking-tight">{sp.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Interactive Laser Cut Frame Image */}
          <div className="lg:col-span-5 relative group">
            {/* The laser pointer line overlay */}
            <div className="absolute -left-4 top-[10%] bottom-[10%] w-[2px] bg-gradient-to-b from-transparent via-red-500 to-transparent group-hover:scale-y-125 transition-transform duration-700 pointer-events-none" />
            <div className="absolute inset-0 bg-red-500/10 rounded-3xl blur-2xl group-hover:bg-red-500/25 transition-all duration-700 pointer-events-none -z-10" />
            
            <Reveal delay={0.3}>
              <div className="overflow-hidden rounded-3xl border border-red-500/30 p-2 bg-[#0c0c0c] hover:border-red-500/60 transition-colors duration-500 relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=80"
                    alt="Fiber Laser Cutting sparks"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  {/* Glowing Laser Cut Crosshair */}
                  <div className="absolute top-[35%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 pointer-events-none flex items-center justify-center">
                    <span className="absolute w-full h-[1px] bg-red-500 animate-pulse" />
                    <span className="absolute h-full w-[1px] bg-red-500 animate-pulse" />
                    <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* Capabilities Grid */}
        <div>
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Laser Processing Capabilities
              </h2>
              <div className="h-1 w-20 bg-red-500 mx-auto rounded-full shadow-[0_0_8px_#ef4444]" />
              <p className="text-gray-400">
                Operating high-power CNC laser centers that combine automated material handling with high cutting speeds for fast, flexible batch production.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.1}>
                <div className="bg-[#0f0909] border border-red-950 hover:border-red-500/40 p-8 rounded-2xl transition-all duration-300 h-full flex flex-col justify-between group relative overflow-hidden">
                  {/* Subtle red laser beam animation on card top */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                        {cap.icon}
                      </div>
                      <h3 className="text-xl font-bold uppercase text-white tracking-tight">{cap.title}</h3>
                    </div>
                    <span className="inline-block text-[11px] font-mono bg-red-950/40 text-red-400 px-3 py-1 rounded-full border border-red-500/10">
                      {cap.thickness}
                    </span>
                    <p className="text-gray-400 text-sm leading-relaxed pt-2">{cap.desc}</p>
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
