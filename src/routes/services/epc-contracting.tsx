import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/oil_and_gas.png";

export const Route = createFileRoute("/services/epc-contracting")({
  component: EPCContractingPage,
});

function EPCContractingPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24">
      {/* EPC HERO */}
      <div className="mx-auto max-w-7xl px-8 mb-32">
         <Reveal>
            <h1 className="font-display text-5xl md:text-8xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary to-white mb-8">
               EPC Contracting.
            </h1>
            <p className="text-2xl text-gray-400 max-w-3xl leading-relaxed">
               Engineering, Procurement, and Construction. We deliver turnkey industrial megaprojects from initial feasibility studies to final commissioning and handover.
            </p>
         </Reveal>
      </div>

      <div className="grid lg:grid-cols-12 gap-16 relative items-start mx-auto max-w-7xl px-8">
        
        {/* STICKY SIDEBAR */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-8 border-l border-white/10 pl-8">
           <h3 className="font-mono text-primary text-sm uppercase tracking-widest mb-12">Project Phases</h3>
           <a href="#engineering" className="block text-xl uppercase tracking-widest text-gray-500 hover:text-white transition">01. Engineering</a>
           <a href="#procurement" className="block text-xl uppercase tracking-widest text-gray-500 hover:text-white transition">02. Procurement</a>
           <a href="#construction" className="block text-xl uppercase tracking-widest text-gray-500 hover:text-white transition">03. Construction</a>
           <a href="#management" className="block text-xl uppercase tracking-widest text-gray-500 hover:text-white transition">04. Management</a>
        </div>

        {/* MASSIVE CONTENT AREA */}
        <div className="lg:col-span-8 space-y-32">
           <section id="engineering" className="space-y-6">
              <Reveal>
                 <h2 className="font-display text-5xl font-bold uppercase mb-8">01. Precision Engineering</h2>
                 <div className="space-y-6 text-xl text-gray-400 leading-relaxed">
                    <p>
                      The foundation of every successful EPC project lies in rigorous, forward-thinking engineering design. Our multidisciplinary engineering teams cover process, civil, structural, mechanical, electrical, and instrumentation domains.
                    </p>
                    <p>
                      Utilizing advanced 3D modeling software, computational fluid dynamics (CFD), and finite element analysis (FEA), we optimize plant layouts to minimize material usage while maximizing operational efficiency and safety. We don't just draft blueprints; we simulate the entire facility to identify and resolve clashes before they manifest on site.
                    </p>
                 </div>
              </Reveal>
           </section>

           <div className="w-full h-px bg-white/10" />

           <section id="procurement" className="space-y-6">
              <Reveal>
                 <h2 className="font-display text-5xl font-bold uppercase mb-8">02. Global Procurement</h2>
                 <div className="space-y-6 text-xl text-gray-400 leading-relaxed">
                    <p>
                      Securing the right materials at the right time is the lifeblood of a project timeline. Leveraging decades of industry experience, MS TECH has cultivated a vast global network of Tier-1 suppliers and manufacturers.
                    </p>
                    <p>
                      Our procurement division handles complex supply chain logistics, global sourcing, vendor quality surveillance, and expediting. We ensure that critical long-lead items like heavy-wall reactors, specialized turbines, and massive compressors arrive on site precisely when the construction schedule demands them, insulating our clients from supply chain volatility.
                    </p>
                 </div>
              </Reveal>
           </section>

           <div className="w-full h-[400px] overflow-hidden rounded-3xl">
              <img src={bgImg} alt="EPC Site" className="w-full h-full object-cover" />
           </div>

           <section id="construction" className="space-y-6">
              <Reveal>
                 <h2 className="font-display text-5xl font-bold uppercase mb-8">03. Flawless Construction</h2>
                 <div className="space-y-6 text-xl text-gray-400 leading-relaxed">
                    <p>
                      Execution is where our legacy is built. Our construction management teams mobilize massive workforces to execute civil foundations, structural steel erection, and heavy mechanical installations under aggressive timelines.
                    </p>
                    <p>
                      We strictly enforce internationally recognized safety standards (OSHA/NEBOSH) on all our sites. By utilizing advanced modular construction techniques, we pre-assemble large sections of the plant in our fabrication yards, significantly reducing on-site man-hours, mitigating weather delays, and enhancing overall build quality.
                    </p>
                 </div>
              </Reveal>
           </section>
        </div>
      </div>
    </main>
  );
}
