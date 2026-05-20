import { createFileRoute } from '@tanstack/react-router';
import { Reveal } from '@/components/ui/animations';
import solarImg from '@/assets/solar_farm.png';

export const Route = createFileRoute('/segments/solar')({
  component: SolarPage,
});

function SolarPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-black pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-8">
        <Reveal>
           <div className="text-center mb-20">
              <h1 className="font-display text-5xl md:text-7xl font-black uppercase text-[#1A1A1A] tracking-tighter mb-6">
                 Solar Energy <br/> <span className="text-[#2ECC71]">Solutions</span>
              </h1>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto">
                 Pioneering sustainable infrastructure. We deliver end-to-end solar power solutions that drastically reduce carbon footprints and energy costs for large-scale industrial operations.
              </p>
           </div>
        </Reveal>

        <Reveal delay={0.2}>
           <div className="w-full h-[600px] rounded-[3rem] overflow-hidden shadow-2xl mb-24 relative group">
              <img src={solarImg} alt="Solar Farm" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-12">
                 <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-8 md:divide-x divide-white/20">
                    <div className="text-white">
                       <p className="text-5xl font-black text-[#2ECC71]">500+</p>
                       <p className="text-white/90 uppercase font-bold tracking-widest mt-2">MW Installed</p>
                    </div>
                    <div className="text-white md:pl-8">
                       <p className="text-5xl font-black text-[#2ECC71]">100%</p>
                       <p className="text-white/90 uppercase font-bold tracking-widest mt-2">Green Energy</p>
                    </div>
                    <div className="text-white md:pl-8">
                       <p className="text-5xl font-black text-[#2ECC71]">0</p>
                       <p className="text-white/90 uppercase font-bold tracking-widest mt-2">Carbon Emissions</p>
                    </div>
                 </div>
              </div>
           </div>
        </Reveal>
      </div>
    </main>
  );
}
