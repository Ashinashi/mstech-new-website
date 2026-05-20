import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/construction_site.png";

export const Route = createFileRoute("/values/integrity")({
  component: IntegrityPage,
});

function IntegrityPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="grid lg:grid-cols-2 min-h-screen">
         {/* Sticky Left Side */}
         <div className="lg:sticky lg:top-0 h-[50vh] lg:h-screen w-full relative">
            <img src={bgImg} alt="Integrity" className="w-full h-full object-cover grayscale" />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
            <div className="absolute inset-0 flex items-center justify-center">
               <h1 className="font-display text-6xl md:text-8xl font-black uppercase text-white drop-shadow-2xl text-center">
                  True <br/> North.
               </h1>
            </div>
         </div>
         
         {/* Scrolling Right Side */}
         <div className="p-8 md:p-16 lg:p-24 space-y-24">
            <Reveal>
               <div className="space-y-6">
                  <div className="w-12 h-2 bg-primary" />
                  <h2 className="font-display text-4xl uppercase font-bold">Unwavering Ethics</h2>
                  <p className="text-xl text-gray-400 leading-relaxed">
                    At MS TECH, integrity is our true north. For over 28 years, we have conducted our business with the highest standards of professional behavior and transparency. We believe trust is earned through consistent, honest actions.
                  </p>
               </div>
            </Reveal>

            <Reveal delay={0.1}>
               <div className="space-y-6">
                  <div className="w-12 h-2 bg-primary" />
                  <h2 className="font-display text-4xl uppercase font-bold">Total Accountability</h2>
                  <p className="text-xl text-gray-400 leading-relaxed">
                    When challenges arise in complex EPC or fabrication projects, we communicate openly with our stakeholders. We do not cut corners, and we never compromise on the truth. We take full ownership of our work from start to finish.
                  </p>
               </div>
            </Reveal>

            <Reveal delay={0.2}>
               <div className="space-y-6">
                  <div className="w-12 h-2 bg-primary" />
                  <h2 className="font-display text-4xl uppercase font-bold">Fair Practices</h2>
                  <p className="text-xl text-gray-400 leading-relaxed">
                    Our commitment to integrity extends to our global supply chain and workforce. We ensure equitable, ethical practices are strictly upheld across all our international operations, cultivating decade-long relationships with industry leaders.
                  </p>
               </div>
            </Reveal>
         </div>
      </div>
    </main>
  );
}
