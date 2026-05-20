import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/construction_site.png";
import mechanicalImg from "@/assets/mechanical_factory.png";
import oilGasImg from "@/assets/oil_and_gas.png";

export const Route = createFileRoute("/services/heavy-fabrication")({
  component: HeavyFabricationPage,
});

function HeavyFabricationPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      {/* MASSIVE HERO SECTION */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={bgImg} alt="Heavy Fabrication" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-8 w-full">
          <Reveal>
            <p className="text-primary font-mono tracking-[0.5em] uppercase text-sm mb-6 border-l-2 border-primary pl-4">Service Division / 01</p>
            <h1 className="font-display text-5xl md:text-8xl font-black uppercase leading-[0.9] text-white">
              Heavy <br/> <span className="text-gray-400">Fabrication.</span>
            </h1>
            <p className="mt-8 text-xl text-gray-300 max-w-2xl leading-relaxed">
              Transforming raw steel into colossal structural marvels. We engineer and fabricate massive industrial components designed to withstand the world's most extreme environments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTENT HEAVY OVERVIEW */}
      <section className="mx-auto max-w-7xl px-8 py-32 grid lg:grid-cols-2 gap-24 items-start">
        <Reveal>
           <h2 className="font-display text-4xl md:text-6xl font-black uppercase text-white mb-8 border-b border-white/10 pb-8">
              Forging The <br/><span className="text-primary">Future.</span>
           </h2>
           <div className="space-y-8 text-lg text-gray-400 leading-relaxed">
              <p>
                 Heavy fabrication is the backbone of industrial infrastructure. At MS TECH, we do not merely weld metal; we orchestrate complex metallurgical symphonies. Our fabrication facilities are equipped to handle tens of thousands of tons of steel annually, transforming raw ingots and plates into the functional skeletons of modern industry.
              </p>
              <p>
                 Whether constructing the towering columns of a petrochemical refinery, the high-pressure containment vessels of a nuclear power plant, or the sprawling offshore platforms that extract deep-sea oil, our heavy fabrication division operates with microscopic precision on a macroscopic scale.
              </p>
              <p>
                 We utilize state-of-the-art CNC plasma cutters, automated submerged arc welding (SAW) stations, and massive hydraulic press brakes. This allows us to cut, bend, and bond steel alloys up to 200mm thick with absolute accuracy.
              </p>
           </div>
        </Reveal>
        
        <Reveal delay={0.2}>
           <div className="relative h-[600px] rounded-3xl overflow-hidden border border-white/10">
              <img src={mechanicalImg} alt="Fabrication Process" className="w-full h-full object-cover" />
           </div>
        </Reveal>
      </section>

      {/* DETAILED CAPABILITIES */}
      <section className="bg-[#111] py-32 border-y border-white/5">
         <div className="mx-auto max-w-7xl px-8">
            <Reveal>
               <h3 className="text-center font-display text-4xl uppercase tracking-widest text-white mb-20">Our Capabilities</h3>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-12">
               <Reveal delay={0.1}>
                  <div className="space-y-6">
                     <div className="text-4xl text-primary font-black mb-4">01</div>
                     <h4 className="text-2xl font-bold uppercase text-white">Structural Steel</h4>
                     <p className="text-gray-400 leading-relaxed">
                       Fabrication of primary and secondary steel structures including heavy columns, lattice girders, crane girders, and pipe racks. We pre-assemble complex modules in our yard to ensure flawless integration on your construction site.
                     </p>
                  </div>
               </Reveal>
               
               <Reveal delay={0.2}>
                  <div className="space-y-6">
                     <div className="text-4xl text-primary font-black mb-4">02</div>
                     <h4 className="text-2xl font-bold uppercase text-white">Process Skids</h4>
                     <p className="text-gray-400 leading-relaxed">
                       Modular process skids designed for plug-and-play installation. We fabricate the structural base, install the mechanical equipment, and pipe everything together, fully testing the unit before it leaves our facility.
                     </p>
                  </div>
               </Reveal>

               <Reveal delay={0.3}>
                  <div className="space-y-6">
                     <div className="text-4xl text-primary font-black mb-4">03</div>
                     <h4 className="text-2xl font-bold uppercase text-white">Exotic Alloys</h4>
                     <p className="text-gray-400 leading-relaxed">
                       Beyond carbon steel, our welders are certified to work with high-grade stainless steels, Duplex, Super Duplex, Inconel, and Titanium. We manage the strict thermal parameters required for these advanced materials.
                     </p>
                  </div>
               </Reveal>
            </div>
         </div>
      </section>

      {/* QUALITY AND TESTING */}
      <section className="mx-auto max-w-7xl px-8 py-32 flex flex-col md:flex-row gap-16 items-center">
         <Reveal className="w-full md:w-1/2">
            <div className="h-[500px] rounded-[3rem] overflow-hidden">
               <img src={oilGasImg} alt="Quality Testing" className="w-full h-full object-cover grayscale" />
            </div>
         </Reveal>
         
         <Reveal delay={0.2} className="w-full md:w-1/2 space-y-8">
            <h2 className="font-display text-4xl uppercase font-black">Zero Defect Tolerance</h2>
            <p className="text-lg text-gray-400 leading-relaxed">
               When fabricating equipment that operates under thousands of PSI of pressure or supports thousands of tons of weight, there is no margin for error. Our internal QA/QC department operates independently from production.
            </p>
            <ul className="space-y-4 text-gray-300 font-mono text-sm">
               <li className="flex items-center gap-4"><span className="text-primary w-2 h-2 rounded-full bg-primary" /> 100% Radiographic Testing (RT) on critical welds</li>
               <li className="flex items-center gap-4"><span className="text-primary w-2 h-2 rounded-full bg-primary" /> Ultrasonic Testing (UT) for internal flaws</li>
               <li className="flex items-center gap-4"><span className="text-primary w-2 h-2 rounded-full bg-primary" /> Magnetic Particle Inspection (MPI)</li>
               <li className="flex items-center gap-4"><span className="text-primary w-2 h-2 rounded-full bg-primary" /> Strict adherence to ASME Section VIII Div 1 & 2</li>
            </ul>
         </Reveal>
      </section>
    </main>
  );
}
