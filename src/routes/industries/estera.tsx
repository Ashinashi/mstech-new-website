import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/animations";
import electricalImg from "@/assets/electrical_switchgear.png";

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
                  <h3 className="text-3xl font-bold text-white mb-6 uppercase">Advanced Automation</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    ESTERA specializes in intelligent power distribution and PLC automation. We design and manufacture low and medium voltage switchgears, motor control centers, and highly complex industrial automation panels.
                  </p>
               </Reveal>
            </div>

            <div className="md:col-span-4 h-full min-h-[300px] rounded-3xl overflow-hidden border border-[#00e5ff]/20">
               <img src={electricalImg} alt="ESTERA" className="w-full h-full object-cover mix-blend-luminosity opacity-70 hover:opacity-100 hover:mix-blend-normal transition duration-500" />
            </div>

            <div className="md:col-span-4 bg-[#111] border border-[#00e5ff]/20 p-12 rounded-3xl flex flex-col justify-center items-center text-center">
               <Reveal delay={0.2}>
                  <span className="text-5xl font-black text-white block mb-2">24/7</span>
                  <span className="text-[#00e5ff] font-mono uppercase text-sm tracking-widest">Power Reliability</span>
               </Reveal>
            </div>

            <div className="md:col-span-8 bg-[#111] border border-[#00e5ff]/20 p-12 rounded-3xl">
               <Reveal delay={0.3}>
                  <div className="grid sm:grid-cols-2 gap-8">
                     <div>
                        <h4 className="text-white font-bold uppercase mb-2 text-xl">Switchgears</h4>
                        <p className="text-gray-500 text-sm">Custom engineered LT & HT panels ensuring maximum safety and efficiency.</p>
                     </div>
                     <div>
                        <h4 className="text-white font-bold uppercase mb-2 text-xl">Control Systems</h4>
                        <p className="text-gray-500 text-sm">State-of-the-art PLC and SCADA integration for full plant control.</p>
                     </div>
                  </div>
               </Reveal>
            </div>
         </div>
      </div>
    </main>
  );
}