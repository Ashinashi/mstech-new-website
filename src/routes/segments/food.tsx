import { createFileRoute } from '@tanstack/react-router';
import { Reveal } from '@/components/ui/animations';
import packingImg from '@/assets/industrial_packing.png';

export const Route = createFileRoute('/segments/food')({
  component: FoodPage,
});

function FoodPage() {
  return (
    <main className="min-h-screen bg-[#FFFDF8] text-black pt-32 pb-24 overflow-hidden relative">
      <div className="mx-auto max-w-7xl px-8 relative z-10">
        
        {/* Organic shapes background */}
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#F39C12]/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-40 -left-40 w-[500px] h-[500px] bg-[#27AE60]/10 rounded-full blur-3xl -z-10" />

        <Reveal>
           <div className="text-center mb-20">
             <h1 className="font-display text-6xl md:text-[100px] font-black lowercase tracking-tighter text-[#2C3E50] mb-6">
                food <span className="text-[#D35400] italic">products.</span>
             </h1>
             <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium leading-relaxed">
                From automated processing to hygienic packaging, we engineer the machinery that feeds the world safely and efficiently.
             </p>
           </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
           <Reveal delay={0.1} className="md:col-span-2">
              <div className="h-[500px] rounded-[3rem] overflow-hidden shadow-2xl">
                 <img src={packingImg} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Food Packaging" />
              </div>
           </Reveal>
           <Reveal delay={0.2} className="md:col-span-1">
              <div className="bg-[#2C3E50] h-[500px] rounded-[3rem] p-12 flex flex-col justify-center text-white shadow-2xl">
                 <h3 className="text-4xl font-black mb-6 lowercase">zero<br/>crevice<br/><span className="text-[#F39C12]">engineering.</span></h3>
                 <p className="text-gray-300 text-lg leading-relaxed">
                    Our processing lines are built allowing for high-pressure washdowns, preventing any bacterial buildup in the manufacturing process and ensuring absolute FDA compliance.
                 </p>
              </div>
           </Reveal>
        </div>
      </div>
    </main>
  );
}
