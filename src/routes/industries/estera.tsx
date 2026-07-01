import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/animations";
import electricalImg from "@/assets/estera_electrical.png";

export const Route = createFileRoute("/industries/estera")({
  component: EsteraPage,
});

function EsteraPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#00e5ff] overflow-hidden pt-32 pb-24">
      {/* NEON ELECTRICAL THEME */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#00e5ff]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-8 relative z-10">
         <Reveal>
            <div className="border-l-4 border-[#00e5ff] pl-8 mb-24">
               <h1 className="font-display text-6xl md:text-9xl font-black uppercase text-white mb-4 tracking-tighter">
                 ESTERA
               </h1>
               <p className="font-mono text-xl tracking-[0.5em] text-[#00e5ff] uppercase">Electrical Division</p>
            </div>
         </Reveal>

         {/* ASYMMETRIC GRID */}
         <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-8 bg-[#111] border border-[#00e5ff]/20 p-12 rounded-3xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-[#00e5ff]/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
               <Reveal delay={0.1}>
                  <span className="text-[#00e5ff] font-mono tracking-widest uppercase mb-4 block text-sm">Division</span>
                  <h3 className="text-4xl md:text-6xl font-bold text-white mb-2 uppercase leading-none">Estera Electrical</h3>
                  <h4 className="text-2xl md:text-3xl font-bold text-gray-500 mb-8 uppercase">Products</h4>
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
                    A specialist division of MS TECH delivering robust electrical solutions — switchgear, control panels, distribution systems and custom engineered products built for demanding industrial environments.
                  </p>
                  
                  <div className="space-y-4">
                     {[
                       "Low & Medium Voltage Switchgear",
                       "Motor Control Centers (MCC)",
                       "Power Distribution Boards",
                       "Automation & Control Panels"
                     ].map((item, i) => (
                       <div key={i} className="flex items-center text-gray-200 font-medium text-lg">
                          <span className="w-2 h-2 bg-[#00e5ff] rounded-full mr-4 shadow-[0_0_10px_#00e5ff]" />
                          {item}
                       </div>
                     ))}
                  </div>
               </Reveal>
            </div>

            <div className="md:col-span-4 h-full min-h-[400px] md:min-h-full rounded-3xl overflow-hidden border border-[#00e5ff]/20 relative">
               <img src={electricalImg} alt="Estera Electrical Products" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-80 hover:opacity-100 hover:mix-blend-normal transition duration-500" />
            </div>
         </div>
      </div>
    </main>
  );
}