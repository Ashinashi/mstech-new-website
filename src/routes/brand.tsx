import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import { Logo } from "@/components/Logo";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/brand")({
  component: BrandPage,
});

function BrandPage() {
  return (
    <main className="relative min-h-screen bg-black text-white pt-32 pb-24 overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-24">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-12 bg-primary"></span>
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Identity</span>
              <span className="h-px w-12 bg-primary"></span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-black uppercase mb-8 drop-shadow-xl">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow">Brand.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-gray-400 text-lg leading-relaxed">
              The MS TECH brand is synonymous with strength, precision, and industrial reliability. Our identity reflects our commitment to engineering a better tomorrow.
            </p>
          </Reveal>
        </div>

        {/* Brand Elements */}
        <div className="grid md:grid-cols-2 gap-16 mb-24 items-center">
          <Reveal>
             <div className="bg-white p-16 rounded-3xl border border-black/5 flex items-center justify-center relative overflow-hidden group shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Logo isDark={true} className="scale-150 relative z-10" />
             </div>
          </Reveal>
          <Reveal delay={0.2}>
             <h2 className="font-display text-4xl font-black uppercase mb-6">The Mark of <br/>Excellence</h2>
             <p className="text-gray-400 leading-relaxed mb-6">
                Our logo represents the solid foundation and forward momentum of MS TECH. The bold typography paired with the striking red accent symbolizes our industrial might and the passion we bring to every project.
             </p>
             <p className="text-gray-400 leading-relaxed">
                When you see the MS TECH brand, you are looking at a promise of quality, a guarantee of safety, and a commitment to technological advancement.
             </p>
          </Reveal>
        </div>

        {/* Brand Promise / Guarantee */}
        <Reveal>
          <div className="bg-[#111] border border-white/10 p-12 rounded-3xl">
            <h3 className="font-display text-4xl font-black uppercase mb-12 text-center">Our Brand Promise</h3>
            <div className="grid md:grid-cols-3 gap-8">
               <div className="p-8 border border-white/5 bg-black/50 rounded-2xl hover:border-primary/50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                     <span className="text-primary font-bold text-xl">01</span>
                  </div>
                  <h4 className="text-xl font-bold uppercase text-white mb-4">Zero-Defect Engineering</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    Our brand stands for absolute precision. Every component manufactured under the MS TECH name undergoes rigorous, uncompromising quality control to ensure flawless performance in extreme environments.
                  </p>
               </div>
               
               <div className="p-8 border border-white/5 bg-black/50 rounded-2xl hover:border-primary/50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                     <span className="text-primary font-bold text-xl">02</span>
                  </div>
                  <h4 className="text-xl font-bold uppercase text-white mb-4">Global Compliance</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    We engineer to the highest international standards. The MS TECH badge guarantees full compliance with global safety, structural, and environmental regulations across all continents.
                  </p>
               </div>

               <div className="p-8 border border-white/5 bg-black/50 rounded-2xl hover:border-primary/50 transition-colors duration-300">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-6">
                     <span className="text-primary font-bold text-xl">03</span>
                  </div>
                  <h4 className="text-xl font-bold uppercase text-white mb-4">Sustainable Innovation</h4>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    We are committed to building the future responsibly. Our brand represents a continuous push towards energy-efficient manufacturing processes and sustainable industrial infrastructure.
                  </p>
               </div>
            </div>
          </div>
        </Reveal>

        {/* Estera Brands Section */}
        <div className="mt-24">
          <Reveal>
            <div className="text-center mb-16">
              <h3 className="font-display text-4xl sm:text-5xl font-black uppercase text-white mb-4">Our Estera Portfolio</h3>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Discover the diverse range of specialized product lines under the Estera brand, engineered to meet the highest global standards.
              </p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Estera Electrical Products", desc: "Advanced switchgears, MCCs, and automation panels for smart manufacturing." },
              { name: "Estera Solar", desc: "High-efficiency renewable energy infrastructure and solar installations." },
              { name: "Estera Fiber Doors", desc: "Durable, weather-resistant composite and fiber doors for commercial and residential use." },
              { name: "Estera Hospital Equipments", desc: "Precision-engineered medical and hospital equipment prioritizing patient care and safety." },
              { name: "Estera American Ladders", desc: "Industrial-grade ladders designed for maximum stability and heavy-duty performance." },
            ].map((brand, idx) => (
              <Reveal key={brand.name} delay={idx * 0.1}>
                <div className="bg-[#111] border border-primary/20 hover:border-primary/60 transition-colors duration-300 p-8 rounded-2xl h-full flex flex-col group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors duration-500" />
                  <div className="flex items-start gap-4 mb-6 relative z-10">
                     <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center p-1.5 group-hover:bg-white/20 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                        <img src={logoImg} alt="MS TECH Logo" className="w-full h-full object-contain" />
                     </div>
                     <h4 className="font-display text-xl font-bold uppercase text-white mt-1">{brand.name}</h4>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed mt-auto relative z-10">
                     {brand.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}
