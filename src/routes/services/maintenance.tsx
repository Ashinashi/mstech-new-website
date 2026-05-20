import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg1 from "@/assets/mechanical_factory.png";

export const Route = createFileRoute("/services/maintenance")({
  component: MaintenancePage,
});

function MaintenancePage() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      {/* TEXT HEAVY HERO */}
      <section className="mx-auto max-w-5xl px-8 pt-32 pb-24 text-center">
         <Reveal>
            <p className="text-primary font-bold uppercase tracking-[0.5em] mb-6">Service Division / 04</p>
            <h1 className="font-display text-5xl md:text-8xl font-black uppercase text-white mb-12">
               Industrial <br/> Maintenance.
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
               Unplanned downtime costs millions. Our comprehensive maintenance programs ensure your critical assets operate at peak thermodynamic and mechanical efficiency, extending their lifecycle and safeguarding your bottom line.
            </p>
         </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-8">
         <div className="w-full h-[500px] overflow-hidden rounded-[3rem] mb-32 border border-white/10">
            <img src={bgImg1} alt="Maintenance" className="w-full h-full object-cover" />
         </div>
      </section>

      {/* CONTENT BLOCKS */}
      <section className="mx-auto max-w-5xl px-8 space-y-32">
         
         <Reveal>
            <div className="space-y-6">
               <h2 className="font-display text-4xl uppercase font-bold text-white border-b border-primary pb-4 inline-block">Predictive & Preventive Care</h2>
               <div className="space-y-6 text-lg text-gray-400 leading-relaxed mt-8">
                  <p>
                     Modern industry cannot afford to operate on a "fix it when it breaks" philosophy. MS TECH utilizes advanced predictive maintenance strategies, including vibration analysis, thermal imaging, and acoustic emission testing, to monitor the real-time health of your rotary and static equipment.
                  </p>
                  <p>
                     By establishing baseline operational metrics, our engineers can identify microscopic anomalies in bearing wear, pipe thinning, and thermal hotspots weeks or months before a catastrophic failure occurs. This allows us to schedule targeted interventions during planned, low-impact windows, ensuring absolute reliability of the production line.
                  </p>
               </div>
            </div>
         </Reveal>

         <Reveal>
            <div className="space-y-6">
               <h2 className="font-display text-4xl uppercase font-bold text-white border-b border-primary pb-4 inline-block">Turnarounds & Planned Shutdowns</h2>
               <div className="space-y-6 text-lg text-gray-400 leading-relaxed mt-8">
                  <p>
                     Executing a plant turnaround is a monumental logistical challenge. Entire sections of a refinery or power plant must be safely taken offline, purged, disassembled, inspected, repaired, and brought back online within an incredibly tight schedule.
                  </p>
                  <p>
                     Our specialized shutdown teams are deployed globally to manage these high-stakes operations. Working around the clock in synchronized shifts, we handle the rapid overhaul of heat exchangers, the replacement of degraded pressure vessel internals, and the recalibration of complex piping networks, ensuring the facility is returned to full production capacity ahead of schedule.
                  </p>
               </div>
            </div>
         </Reveal>

         <Reveal>
            <div className="space-y-6">
               <h2 className="font-display text-4xl uppercase font-bold text-white border-b border-primary pb-4 inline-block">Emergency Response</h2>
               <div className="space-y-6 text-lg text-gray-400 leading-relaxed mt-8">
                  <p>
                     Despite the best preventive measures, extreme industrial environments can yield unexpected failures. When a critical asset goes offline, every minute equates to massive revenue loss.
                  </p>
                  <p>
                     MS TECH maintains highly mobile, rapid-response mechanical and electrical teams capable of deploying to your site immediately. Equipped with specialized tooling and deep engineering expertise, we quickly diagnose the root cause of the failure and execute robust, code-compliant repairs to restore operations safely and swiftly.
                  </p>
               </div>
            </div>
         </Reveal>

      </section>
    </main>
  );
}
