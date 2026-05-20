import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/oil_and_gas.png";

export const Route = createFileRoute("/values/quality")({
  component: QualityPage,
});

function QualityPage() {
  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] pt-32 pb-24">
      {/* Minimalist Elegant UI */}
      <div className="mx-auto max-w-5xl px-8 text-center">
         <Reveal>
            <p className="uppercase tracking-[0.4em] text-sm font-bold text-primary mb-6">Excellence as a Habit</p>
            <h1 className="font-display text-5xl md:text-7xl font-black uppercase mb-12">
               Uncompromising <br/> Quality.
            </h1>
         </Reveal>

         <Reveal delay={0.2}>
            <div className="w-full h-[400px] overflow-hidden mb-24">
               <img src={bgImg} alt="Quality" className="w-full h-full object-cover" />
            </div>
         </Reveal>

         <div className="grid md:grid-cols-2 gap-16 text-left">
            <Reveal>
               <h3 className="font-display text-3xl font-bold uppercase mb-6 border-b-2 border-black pb-4">Stringent Codes</h3>
               <p className="text-lg text-gray-600 leading-relaxed">
                 Our QA/QC divisions operate with complete autonomy, ensuring every weld and structural beam meets stringent international codes, including ASME, API, and ISO standards. We employ advanced non-destructive testing (NDT) to guarantee integrity.
               </p>
            </Reveal>
            <Reveal delay={0.2}>
               <h3 className="font-display text-3xl font-bold uppercase mb-6 border-b-2 border-black pb-4">Built to Last</h3>
               <p className="text-lg text-gray-600 leading-relaxed">
                 This relentless pursuit of perfection means MS TECH solutions are built to last. Our clients rely on us for equipment that withstands extreme pressures and corrosive environments without fail.
               </p>
            </Reveal>
         </div>
      </div>
    </main>
  );
}
