import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/construction_site.png";
import mechanicalImg from "@/assets/mechanical_factory.png";

export const Route = createFileRoute("/services/plant-erection")({
  component: PlantErectionPage,
});

function PlantErectionPage() {
  return (
    <main className="min-h-screen bg-white text-black pb-24">
      {/* HIGH CONTRAST LIGHT HERO */}
      <section className="relative h-[70vh] flex flex-col justify-center px-8 border-b-8 border-black">
         <Reveal>
            <h1 className="font-display text-6xl md:text-[120px] font-black uppercase text-black leading-[0.85] tracking-tighter max-w-7xl mx-auto w-full">
               PLANT <br/> ERECTION.
            </h1>
         </Reveal>
      </section>

      {/* LONG FORM CONTENT SECTION */}
      <section className="max-w-5xl mx-auto px-8 py-32 space-y-24">
         <Reveal>
            <div className="grid md:grid-cols-12 gap-12">
               <div className="md:col-span-4">
                  <h2 className="text-3xl font-black uppercase border-l-8 border-primary pl-4">The Final <br/> Assembly</h2>
               </div>
               <div className="md:col-span-8 space-y-6 text-lg text-gray-700 leading-relaxed font-medium">
                  <p>
                     Fabricating components in a workshop is only half the battle. The true test of engineering prowess comes during Plant Erection—the incredibly complex logistical and mechanical challenge of assembling thousands of massive components on a remote construction site.
                  </p>
                  <p>
                     MS TECH provides comprehensive plant erection services for the heavy engineering, power, and petrochemical sectors. We manage the entire mechanical installation process, ensuring that every piece of equipment, from a 500-ton reactor vessel to the smallest control valve, is positioned and secured perfectly.
                  </p>
               </div>
            </div>
         </Reveal>

         <div className="w-full h-px bg-gray-300" />

         <Reveal>
            <div className="grid md:grid-cols-12 gap-12">
               <div className="md:col-span-4">
                  <h2 className="text-3xl font-black uppercase border-l-8 border-primary pl-4">Heavy Lifting & Rigging</h2>
               </div>
               <div className="md:col-span-8 space-y-6 text-lg text-gray-700 leading-relaxed font-medium">
                  <p>
                     Positioning massive industrial components requires specialized heavy lifting expertise. Our site managers architect detailed rigging plans using advanced software to simulate the lifts before a single crane is mobilized.
                  </p>
                  <p>
                     We operate and coordinate fleets of high-capacity crawler cranes, multi-axle trailers, and hydraulic jacking systems to safely maneuver oversized loads into tight footprints. Our rigging crews are trained to handle critical lifts in extreme weather conditions and highly congested active plant environments.
                  </p>
               </div>
            </div>
         </Reveal>
      </section>

      {/* IMAGE BREAK */}
      <Reveal>
         <div className="w-full h-[600px] px-8 max-w-7xl mx-auto mb-32">
            <img src={bgImg} alt="Plant Erection" className="w-full h-full object-cover grayscale contrast-125 border-4 border-black" />
         </div>
      </Reveal>

      {/* MORE CONTENT */}
      <section className="max-w-5xl mx-auto px-8 space-y-24">
         <Reveal>
            <div className="grid md:grid-cols-12 gap-12">
               <div className="md:col-span-4">
                  <h2 className="text-3xl font-black uppercase border-l-8 border-primary pl-4">Mechanical Integration</h2>
               </div>
               <div className="md:col-span-8 space-y-6 text-lg text-gray-700 leading-relaxed font-medium">
                  <p>
                     Plant erection goes beyond structural steel. It involves the meticulous alignment of rotary equipment like turbines, compressors, and massive industrial pumps. We utilize laser alignment tools to achieve tolerances within hundredths of a millimeter, preventing premature bearing failure and ensuring smooth operation.
                  </p>
                  <p>
                     Simultaneously, our piping crews install miles of interconnected process piping, welding tie-ins and hydro-testing the networks to ensure absolute system integrity before the plant goes live.
                  </p>
               </div>
            </div>
         </Reveal>
      </section>
    </main>
  );
}
