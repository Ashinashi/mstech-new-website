import { createFileRoute } from '@tanstack/react-router';
import { Reveal } from '@/components/ui/animations';
import mechanicalImg from '@/assets/mechanical_factory.png';
import assemblyImg from '@/assets/factory_assembly.png';

export const Route = createFileRoute('/segments/automobile')({
  component: AutomobilePage,
});

function AutomobilePage() {
  return (
    <main className="min-h-screen bg-[#111] text-white overflow-hidden">
      <div className="flex flex-col md:flex-row h-auto md:h-[70vh]">
         <div className="w-full md:w-1/2 bg-primary flex flex-col justify-center p-16 md:p-24 relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 opacity-10 pointer-events-none">
               <span className="text-[300px] font-black italic">A</span>
            </div>
            <Reveal>
               <h1 className="font-display text-5xl md:text-7xl font-black uppercase italic leading-none mb-6">Automobile<br/>Spare Parts</h1>
               <p className="text-white/90 text-xl font-medium max-w-md">High-tensile components engineered for extreme durability and road safety.</p>
            </Reveal>
         </div>
         <div className="w-full md:w-1/2 h-[50vh] md:h-auto">
            <img src={mechanicalImg} className="w-full h-full object-cover grayscale" alt="Manufacturing" />
         </div>
      </div>

      <div className="mx-auto max-w-7xl px-8 py-32 space-y-32">
         <div className="flex flex-col md:flex-row gap-16 items-center">
            <Reveal className="w-full md:w-1/2">
               <h2 className="font-display text-4xl font-black uppercase mb-6 text-white border-l-4 border-primary pl-6">Chassis &<br/>Transmission</h2>
               <p className="text-gray-400 text-lg leading-relaxed pl-6">
                  We manufacture critical drivetrain components including brake drums, disc rotors, and heavy-duty axles. Using advanced metallurgy, we ensure every part exceeds OEM specifications for wear resistance and thermal dissipation under intense stress.
               </p>
            </Reveal>
            <Reveal delay={0.2} className="w-full md:w-1/2">
               <div className="aspect-video bg-[#222] rounded-tl-[4rem] rounded-br-[4rem] overflow-hidden border-2 border-primary/20 shadow-2xl">
                  <img src={assemblyImg} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" alt="Assembly" />
               </div>
            </Reveal>
         </div>
      </div>
    </main>
  );
}
