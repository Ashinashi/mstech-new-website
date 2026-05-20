import { createFileRoute } from '@tanstack/react-router';
import { Reveal } from '@/components/ui/animations';
import labImg from '@/assets/powder_coating.png'; 

export const Route = createFileRoute('/segments/hospital')({
  component: HospitalPage,
});

function HospitalPage() {
  return (
    <main className="min-h-screen bg-white text-black pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-8">
        <Reveal>
           <div className="text-center mb-24">
              <span className="text-[#0056b3] font-bold tracking-widest uppercase text-sm border border-[#0056b3] px-6 py-2 rounded-full mb-8 inline-block">Medical Grade Division</span>
              <h1 className="font-display text-5xl md:text-7xl font-black uppercase text-gray-900 mb-6 mt-4">
                 Hospital Equipment
              </h1>
              <div className="h-1 w-24 bg-[#0056b3] mx-auto mb-8" />
              <p className="text-gray-600 text-xl max-w-2xl mx-auto leading-relaxed">
                 Precision-engineered medical infrastructure prioritizing patient care, absolute sterilization, and operational safety for modern healthcare facilities.
              </p>
           </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-16 items-center bg-gray-50 p-8 md:p-16 rounded-[3rem] border border-gray-200 shadow-xl">
           <Reveal>
              <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl">
                 <img src={labImg} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Medical Equipment" />
              </div>
           </Reveal>
           <Reveal delay={0.2}>
              <div className="space-y-10">
                 <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase">Surgical Grade Steel</h3>
                    <p className="text-gray-600 text-lg">Manufactured using non-corrosive, anti-microbial 304/316L stainless steel to ensure a completely sterile environment.</p>
                 </div>
                 <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase">Ergonomic Design</h3>
                    <p className="text-gray-600 text-lg">Built to support healthcare professionals with smooth mechanics, heavy-duty casters, and intuitive adjustments.</p>
                 </div>
                 <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase">ISO Certified</h3>
                    <p className="text-gray-600 text-lg">Strict adherence to international medical device manufacturing protocols.</p>
                 </div>
              </div>
           </Reveal>
        </div>
      </div>
    </main>
  );
}
