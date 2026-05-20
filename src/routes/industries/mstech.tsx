import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/animations";
import engineeringImg from "@/assets/oil_and_gas.png";

export const Route = createFileRoute("/industries/mstech")({
  component: MSTechPage,
});

function MSTechPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* SIDEBAR LAYOUT FOR MSTECH */}
      <div className="flex flex-col md:flex-row min-h-screen items-start">
         
         <div className="w-full md:w-1/3 bg-primary text-white p-12 md:sticky md:top-[100px] md:h-[calc(100vh-100px)] overflow-y-auto z-10 flex flex-col justify-center">
            <Reveal>
               <span className="text-xs uppercase tracking-widest font-bold opacity-80 mb-4 block">/// Flagship Division</span>
               <h1 className="font-display text-6xl xl:text-8xl font-black uppercase leading-[0.9] mb-8">
                  MS <br/> TECH.
               </h1>
               <p className="text-lg opacity-90 leading-relaxed mb-12">
                  The cornerstone of our global operations. Delivering world-class industrial engineering, heavy fabrication, and EPC solutions.
               </p>
               <div className="space-y-4 font-mono text-sm opacity-70">
                  <p>EST. 1996</p>
                  <p>GLOBAL OPERATIONS</p>
                  <p>500+ PROJECTS</p>
               </div>
            </Reveal>
         </div>

         <div className="w-full md:w-2/3 bg-white p-8 md:p-16 xl:p-24 space-y-24">
            <Reveal delay={0.2}>
               <div className="w-full h-[500px] bg-gray-100 overflow-hidden">
                  <img src={engineeringImg} alt="MS TECH" className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700" />
               </div>
            </Reveal>

            <Reveal>
               <h2 className="text-4xl font-black uppercase mb-8 border-b-8 border-black pb-4">Core Capabilities</h2>
               <div className="grid md:grid-cols-2 gap-12 text-lg text-gray-700">
                  <div className="space-y-4">
                     <h4 className="font-bold text-black uppercase">Heavy Fabrication</h4>
                     <p>From pressure vessels to towering structural steel, our fabrication capacity is unmatched in scale and precision.</p>
                  </div>
                  <div className="space-y-4">
                     <h4 className="font-bold text-black uppercase">EPC Solutions</h4>
                     <p>End-to-end engineering, procurement, and construction for massive industrial setups.</p>
                  </div>
                  <div className="space-y-4">
                     <h4 className="font-bold text-black uppercase">Plant Erection</h4>
                     <p>Rapid, safe, and precise erection of complex mechanical components on site.</p>
                  </div>
                  <div className="space-y-4">
                     <h4 className="font-bold text-black uppercase">Maintenance</h4>
                     <p>Keeping global industries running with zero unplanned downtime.</p>
                  </div>
               </div>
            </Reveal>

            <Reveal>
               <div className="bg-black text-white p-16 text-center">
                  <h3 className="font-display text-4xl font-black uppercase mb-6">Partner With The Best</h3>
                  <button className="bg-primary text-white font-bold uppercase tracking-widest px-8 py-4 hover:bg-red-700 transition">Start A Project</button>
               </div>
            </Reveal>
         </div>

      </div>
    </main>
  );
}