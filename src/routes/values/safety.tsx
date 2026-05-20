import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/about_worker.png";

export const Route = createFileRoute("/values/safety")({
  component: SafetyPage,
});

function SafetyPage() {
  return (
    <main className="min-h-screen bg-[#111] text-white pt-32 pb-24">
      {/* Industrial Warning Theme */}
      <div className="mx-auto max-w-6xl px-8 border-x-8 border-[#FFD700] min-h-[80vh] bg-black p-8 md:p-16 relative">
         {/* Tape Top */}
         <div className="absolute top-0 left-0 right-0 h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD700_10px,#FFD700_20px)]" />
         
         <Reveal>
            <h1 className="font-display text-6xl md:text-9xl font-black uppercase text-[#FFD700] leading-none mb-8">
               ZERO <br/> HARM.
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold uppercase text-white mb-16">Safety is Non-Negotiable</h2>
         </Reveal>

         <div className="grid md:grid-cols-2 gap-16">
            <Reveal delay={0.1}>
               <p className="text-lg text-gray-400 leading-relaxed mb-6">
                 In the heavy engineering and industrial construction sectors, there is absolutely no room for error when it comes to human life. At MS TECH, "Safety First" is not a slogan—it is a prerequisite for every action.
               </p>
               <ul className="space-y-4 font-mono text-sm text-gray-300">
                  <li className="flex items-center gap-4"><span className="text-[#FFD700] text-xl">■</span> OSHA Compliant Protocols</li>
                  <li className="flex items-center gap-4"><span className="text-[#FFD700] text-xl">■</span> Daily Site Risk Assessments</li>
                  <li className="flex items-center gap-4"><span className="text-[#FFD700] text-xl">■</span> Universal Stop-Work Authority</li>
               </ul>
            </Reveal>

            <Reveal delay={0.2}>
               <div className="border-4 border-[#FFD700] p-2">
                  <img src={bgImg} alt="Safety" className="w-full h-auto grayscale contrast-125 sepia-[0.3] hue-rotate-[-50deg]" />
               </div>
            </Reveal>
         </div>

         {/* Tape Bottom */}
         <div className="absolute bottom-0 left-0 right-0 h-4 bg-[repeating-linear-gradient(45deg,#000,#000_10px,#FFD700_10px,#FFD700_20px)]" />
      </div>
    </main>
  );
}
