import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/animations";

export const Route = createFileRoute("/values/innovation")({
  component: InnovationPage,
});

function InnovationPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-24 relative overflow-hidden">
      {/* Abstract Glowing Orbs Background */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-8 relative z-10 text-center">
         <Reveal>
            <h1 className="font-display text-6xl md:text-[100px] font-black uppercase tracking-tighter mb-8 leading-none">
              Future <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-glow to-blue-500">Forward.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-24">
              In an ever-evolving industrial landscape, standing still is falling behind. Innovation is the driving force that propels our engineering solutions into the future.
            </p>
         </Reveal>

         {/* Futuristic Grid */}
         <div className="grid md:grid-cols-3 gap-6">
            <Reveal delay={0.1}>
               <div className="h-[400px] bg-white/[0.02] border border-white/10 rounded-3xl p-8 flex flex-col justify-end text-left backdrop-blur-md hover:bg-white/[0.05] transition-colors relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="font-display text-3xl font-bold uppercase mb-4 relative z-10">R & D</h3>
                  <p className="text-gray-400 text-sm relative z-10">Investing heavily in research and development to discover the next generation of industrial materials and processes.</p>
               </div>
            </Reveal>

            <Reveal delay={0.2}>
               <div className="h-[400px] bg-white/[0.02] border border-white/10 rounded-3xl p-8 flex flex-col justify-end text-left backdrop-blur-md hover:bg-white/[0.05] transition-colors relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="font-display text-3xl font-bold uppercase mb-4 relative z-10">Automation</h3>
                  <p className="text-gray-400 text-sm relative z-10">Integrating advanced PLC automation in our electrical divisions and utilizing cutting-edge metallurgical techniques.</p>
               </div>
            </Reveal>

            <Reveal delay={0.3}>
               <div className="h-[400px] bg-white/[0.02] border border-white/10 rounded-3xl p-8 flex flex-col justify-end text-left backdrop-blur-md hover:bg-white/[0.05] transition-colors relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="font-display text-3xl font-bold uppercase mb-4 relative z-10">Bespoke Tech</h3>
                  <p className="text-gray-400 text-sm relative z-10">Developing proprietary techniques that give our clients a competitive edge, preparing their plants for tomorrow's demands.</p>
               </div>
            </Reveal>
         </div>
      </div>
    </main>
  );
}
