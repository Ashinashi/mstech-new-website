import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import { Palette, Shield, Thermometer, Layers, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/industries/uk-engineering")({
  component: UKEngineeringPage,
});

function UKEngineeringPage() {
  const steps = [
    {
      num: "01",
      title: "Grit Blasting & Prep",
      icon: <Layers className="w-5 h-5 text-yellow-500" />,
      desc: "Removal of all scale, rust, and surface imperfections using high-velocity grit blasting to achieve an anchoring profile for maximum paint bonding.",
    },
    {
      num: "02",
      title: "Zinc Phosphating",
      icon: <Shield className="w-5 h-5 text-yellow-500" />,
      desc: "Submersing parts in a multi-stage chemical pretreatment bath to coat them with a micro-crystalline zinc-phosphate layer, offering robust anti-rust security.",
    },
    {
      num: "03",
      title: "Electrostatic Powder Spray",
      icon: <Palette className="w-5 h-5 text-yellow-500" />,
      desc: "Applying dry thermosetting powder with electrostatic guns, ensuring uniform coverage across highly complex welds, deep recess holes, and corners.",
    },
    {
      num: "04",
      title: "High-Temp Curing Oven",
      icon: <Thermometer className="w-5 h-5 text-yellow-500" />,
      desc: "Baking coated metals in a gas-fired convection oven at 200°C for 20 minutes, allowing the powder to melt, flow, and crosslink into a high-strength skin.",
    },
  ];

  const swatches = [
    { color: "bg-[#e63946]", label: "RAL 3020", name: "Traffic Red" },
    { color: "bg-[#457b9d]", label: "RAL 5015", name: "Sky Blue" },
    { color: "bg-[#1d3557]", label: "RAL 5011", name: "Steel Blue" },
    { color: "bg-[#a8dadc]", label: "RAL 7035", name: "Light Grey" },
    { color: "bg-[#2a9d8f]", label: "RAL 6018", name: "Yellow Green" },
    { color: "bg-[#f4a261]", label: "RAL 1015", name: "Light Ivory" },
  ];

  const finishes = [
    { type: "Satin & Gloss", detail: "Gloss levels from 30% to 90% for a highly reflective, easy-to-clean premium finish." },
    { type: "Sand Texture", detail: "Provides a granular matte surface offering superior scratch hiding and excellent anti-slip properties." },
    { type: "Wrinkle Finish", detail: "An aesthetic heavy-duty texture ideal for masking casting flaws and electrical enclosures." },
    { type: "Metallic Flake", detail: "Infused with metallic particles (aluminum/brass) to produce a rich sheen under direct lighting." },
  ];

  return (
    <main className="min-h-screen bg-[#141517] text-[#e2e2e7] pt-32 pb-24 overflow-hidden relative">
      {/* Subtle background line pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[700px] h-[700px] bg-yellow-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 relative z-10">
        
        {/* Category Header */}
        <Reveal>
          <div className="flex items-center gap-2 mb-6 font-mono text-xs uppercase tracking-widest text-yellow-500">
            <span>Industries</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-400">UK Engineering & Powder Coating</span>
          </div>
        </Reveal>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-28">
          
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none text-white">
                UK Engineering & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-400 to-red-500 animate-pulse">
                  POWDER COATING.
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
                Providing architectural and industrial-grade surface finishes. We deliver electrostatic powder coating, abrasive sandblasting, and chemical anti-corrosion treatments that protect and beautify metal profiles.
              </p>
            </Reveal>

            {/* RAL Color Swatches interactive display */}
            <Reveal delay={0.15}>
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-wider text-slate-500 font-mono">Select RAL Swatches Available</span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {swatches.map((sw) => (
                    <div key={sw.label} className="bg-[#1c1d21] border border-white/5 p-3 rounded-xl hover:border-white/20 transition-all duration-300 group cursor-pointer flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-lg ${sw.color} shadow-inner mb-2 group-hover:scale-105 transition-transform duration-300`} />
                      <span className="text-[10px] font-mono text-white block leading-none">{sw.label}</span>
                      <span className="text-[8px] text-gray-500 text-center leading-none mt-1 truncate w-full">{sw.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Powder Coating Image Frame */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-yellow-500/10 rounded-[2.5rem] blur-3xl group-hover:bg-yellow-500/20 transition-all duration-700 pointer-events-none -z-10" />
            
            <Reveal delay={0.3}>
              <div className="overflow-hidden rounded-[2.5rem] border border-yellow-500/20 p-3 bg-[#1d1e22] hover:border-yellow-500/40 transition-colors duration-500 relative">
                
                <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80"
                    alt="Powder coating process metallic surface finish color sprayer"
                    className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-yellow-950/10 mix-blend-overlay" />
                </div>
              </div>
            </Reveal>
          </div>

        </div>

        {/* Curing & Coating Stages */}
        <div className="mb-28">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Our Pretreatment & Coating Cycle
              </h2>
              <div className="h-1 w-20 bg-yellow-500 mx-auto rounded-full" />
              <p className="text-gray-400">
                A thorough four-stage surface finishing workflow that guarantees exceptional powder adhesion and up to 1000 hours of salt-spray corrosion resistance.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <Reveal key={st.num} delay={idx * 0.15}>
                <div className="bg-[#1c1d21] border border-white/5 hover:border-yellow-500/25 p-8 rounded-3xl transition-all duration-300 h-full flex flex-col justify-between group relative">
                  <div className="absolute top-6 right-6 font-mono text-3xl font-black text-yellow-500/10 group-hover:text-yellow-500/25 transition-colors">
                    {st.num}
                  </div>
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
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

        {/* Finishing Options Grid */}
        <div>
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                Available Powder Textures & Finishes
              </h2>
              <div className="h-1 w-20 bg-yellow-500 mx-auto rounded-full" />
              <p className="text-gray-400">
                Offering a rich portfolio of specialized texture profiles to match client aesthetic needs and durability requirements.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {finishes.map((f, idx) => (
              <Reveal key={f.type} delay={idx * 0.1}>
                <div className="bg-[#1a1b1e] border-l-4 border-yellow-500 p-6 rounded-r-2xl shadow-md space-y-2">
                  <h3 className="text-lg font-bold uppercase text-white tracking-tight">{f.type}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{f.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
