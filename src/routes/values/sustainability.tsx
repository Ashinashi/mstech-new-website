import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/animations";

export const Route = createFileRoute("/values/sustainability")({
  component: SustainabilityPage,
});

function SustainabilityPage() {
  return (
    <main className="min-h-screen bg-[#020d08] text-[#e0f2e9] pt-32 pb-24 overflow-hidden relative">
      {/* Eco-Friendly Green Theme UI */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#00ff73]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-8 relative z-10">
         <Reveal>
            <div className="text-center mb-24">
               <span className="inline-block px-4 py-2 rounded-full border border-[#00ff73]/30 text-[#00ff73] text-sm uppercase tracking-widest mb-8">Green Engineering</span>
               <h1 className="font-display text-5xl md:text-8xl font-black uppercase mb-8 text-white">
                  Sustainable <br/> Future.
               </h1>
               <p className="max-w-2xl mx-auto text-xl text-[#8abfa3] leading-relaxed">
                 Industrial progress must not come at the expense of our planet. We are deeply committed to environmentally responsible practices across all operations.
               </p>
            </div>
         </Reveal>

         <div className="grid md:grid-cols-3 gap-8">
            <Reveal delay={0.1}>
               <div className="bg-[#051a10] border border-[#00ff73]/20 p-10 rounded-3xl h-full hover:border-[#00ff73]/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-[#00ff73]/20 flex items-center justify-center mb-8">
                     <span className="text-[#00ff73] text-2xl font-bold">01</span>
                  </div>
                  <h3 className="text-2xl font-bold uppercase text-white mb-4">Energy Efficiency</h3>
                  <p className="text-[#8abfa3] leading-relaxed">
                    Our engineering teams design process equipment and heat transfer systems that significantly reduce energy consumption and emissions.
                  </p>
               </div>
            </Reveal>

            <Reveal delay={0.2}>
               <div className="bg-[#051a10] border border-[#00ff73]/20 p-10 rounded-3xl h-full hover:border-[#00ff73]/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-[#00ff73]/20 flex items-center justify-center mb-8">
                     <span className="text-[#00ff73] text-2xl font-bold">02</span>
                  </div>
                  <h3 className="text-2xl font-bold uppercase text-white mb-4">Waste Reduction</h3>
                  <p className="text-[#8abfa3] leading-relaxed">
                    We optimize material usage and implement advanced waste reduction protocols during heavy fabrication, lowering the carbon footprint of the facilities we build.
                  </p>
               </div>
            </Reveal>

            <Reveal delay={0.3}>
               <div className="bg-[#051a10] border border-[#00ff73]/20 p-10 rounded-3xl h-full hover:border-[#00ff73]/50 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-[#00ff73]/20 flex items-center justify-center mb-8">
                     <span className="text-[#00ff73] text-2xl font-bold">03</span>
                  </div>
                  <h3 className="text-2xl font-bold uppercase text-white mb-4">Eco-Compliance</h3>
                  <p className="text-[#8abfa3] leading-relaxed">
                    Sustainability is integrated into our long-term strategy. We ensure all EPC and construction projects adhere strictly to international environmental regulations.
                  </p>
               </div>
            </Reveal>
         </div>
      </div>
    </main>
  );
}
