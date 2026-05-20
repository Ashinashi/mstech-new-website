import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import { Box, Anchor, Truck, FileText, Globe, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/industries/packing")({
  component: PackingPage,
});

function PackingPage() {
  const steps = [
    {
      num: "01",
      title: "VCI Preservation",
      icon: <Box className="w-5 h-5 text-sky-400" />,
      desc: "Application of Volatile Corrosion Inhibitors (VCI) films and custom vacuum sealing to prevent rust and moisture damage during oceanic transit.",
    },
    {
      num: "02",
      title: "Structural Saddles",
      icon: <FileText className="w-5 h-5 text-sky-400" />,
      desc: "Designing and engineering solid timber or steel cradles tailored to distribute weight and absorb dynamic shocks on roads or seas.",
    },
    {
      num: "03",
      title: "ISPM-15 Wood Crating",
      icon: <Anchor className="w-5 h-5 text-sky-400" />,
      desc: "Heat-treated timber box assembly certified under international phytosanitary standards to ensure seamless customs clearance at global ports.",
    },
    {
      num: "04",
      title: "Multimodal Forwarding",
      icon: <Truck className="w-5 h-5 text-sky-400" />,
      desc: "Complete logistics logistics management coordinating flat-racks, open-top containers, breakbulk vessels, and heavy road transport.",
    },
  ];

  const highlights = [
    { label: "Cargo Weight Limit", value: "Up to 120 Tons" },
    { label: "Standard Certificate", value: "ISPM-15 compliant" },
    { label: "Freight Dispatch", value: "100% Insured" },
    { label: "Global Coverage", value: "50+ Ports Served" },
  ];

  return (
    <main className="min-h-screen bg-[#080d1a] text-[#d1d7e0] pt-32 pb-24 overflow-hidden relative">
      {/* Flight & Marine Coordinates overlay */}
      <div className="absolute top-12 left-10 text-[9px] font-mono text-sky-500/10 pointer-events-none select-none">
        LAT: 25.2048° N / LON: 55.2708° E | SHPT-ID: MST-8902B-X | PLD: 45.3 T
      </div>
      <div className="absolute bottom-12 right-10 text-[9px] font-mono text-sky-500/10 pointer-events-none select-none">
        VESSEL ID: CON_44921A | DEST: HAMBURG DE | TRANSIT TIME: 22 DAYS
      </div>

      {/* Logistics path visual overlay */}
      <div className="absolute top-1/3 left-0 w-96 h-[1px] bg-gradient-to-r from-sky-500/10 via-sky-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-10 right-10 w-[700px] h-[700px] bg-sky-500/5 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Category Header */}
        <Reveal>
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-widest text-[#00b4d8]">
            <span>Industries</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-400">SM Tech Packing</span>
          </div>
        </Reveal>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-28">
          
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                SM TECH <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
                  FORWARDING.
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
                Securing industrial assets for international transit. We engineer seaworthy wooden packaging, heavy machinery stabilization, and supply chain logistics to deliver complex loads safely across all continents.
              </p>
            </Reveal>

            {/* Logistics Stats Table */}
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-800/80 py-8 font-mono">
                {highlights.map((h) => (
                  <div key={h.label} className="space-y-1">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">{h.label}</span>
                    <span className="block text-xl sm:text-2xl font-bold text-white tracking-tight">{h.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Logistics Image Frame */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-sky-500/10 rounded-[2.5rem] blur-2xl group-hover:bg-sky-500/20 transition-all duration-700 pointer-events-none -z-10" />
            
            <Reveal delay={0.3}>
              <div className="overflow-hidden rounded-[2.5rem] border border-sky-500/20 p-3 bg-[#0d1527] hover:border-sky-500/40 transition-colors duration-500 relative">
                
                {/* Visual Ship coordinates */}
                <div className="absolute top-6 left-6 z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[9px] font-mono text-[#00b4d8] flex items-center gap-1.5 shadow-lg">
                  <Globe className="w-3 h-3 animate-spin" />
                  <span>GPS: READY / CARGO ONBOARD</span>
                </div>

                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
                    alt="Industrial packaging shipping port crane container load"
                    className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-sky-950/20 mix-blend-overlay" />
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* 4-Step Pipeline */}
        <div>
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Secure Packaging Pipeline
              </h2>
              <div className="h-1 w-20 bg-[#00b4d8] mx-auto rounded-full" />
              <p className="text-gray-400">
                A rigorous, multi-stage preservation and containment pipeline guaranteeing that machinery arrives in identical factory-floor condition.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <Reveal key={st.num} delay={idx * 0.15}>
                <div className="bg-[#0b1224] border border-slate-800/80 hover:border-sky-500/30 p-8 rounded-3xl transition-all duration-300 h-full flex flex-col justify-between group relative">
                  <div className="absolute top-6 right-6 font-mono text-3xl font-black text-sky-500/10 group-hover:text-sky-500/25 transition-colors">
                    {st.num}
                  </div>
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center">
                      {st.icon}
                    </div>
                    <h3 className="text-lg font-bold uppercase text-white tracking-tight">{st.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed">{st.desc}</p>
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
