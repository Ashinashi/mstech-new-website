import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";

export const Route = createFileRoute("/services/automation")({
  component: AutomationPage,
});

function AutomationPage() {
  return (
    <main className="min-h-screen bg-[#020510] text-white pt-32 pb-24 overflow-hidden relative">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-5xl px-8 relative z-10">
         <Reveal>
           <div className="mb-24">
             <div className="inline-block border border-blue-500/50 bg-blue-500/10 text-blue-400 px-4 py-1 rounded-full text-xs font-mono uppercase mb-6 tracking-widest shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                ESTERA Division
             </div>
             <h1 className="font-display text-5xl md:text-8xl font-black uppercase mb-12 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">
               Electrical <br/>Automation.
             </h1>
             <p className="text-gray-400 text-2xl leading-relaxed">
               The central nervous system of modern industry. We deliver high-end electrical engineering and intelligent automation to optimize plant control.
             </p>
           </div>
         </Reveal>

         {/* CONTENT SECTIONS */}
         <div className="space-y-24">
            
            <Reveal>
               <div className="bg-white/[0.02] border border-white/10 p-12 rounded-3xl backdrop-blur-sm">
                  <h2 className="text-3xl font-bold uppercase mb-6 border-b border-white/10 pb-4 text-blue-400">Programmable Logic Control (PLC)</h2>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                     <p>
                        Heavy machinery requires intelligent orchestration. Our automation engineers design, program, and integrate state-of-the-art PLC and SCADA (Supervisory Control and Data Acquisition) systems tailored to your specific process requirements.
                     </p>
                     <p>
                        By upgrading legacy relay-based logic to modern automated systems, we provide operators with granular, real-time control over temperatures, flow rates, and mechanical speeds. This drastically reduces human error, optimizes energy consumption, and provides rich data analytics for continuous process improvement.
                     </p>
                  </div>
               </div>
            </Reveal>

            <Reveal>
               <div className="bg-white/[0.02] border border-white/10 p-12 rounded-3xl backdrop-blur-sm">
                  <h2 className="text-3xl font-bold uppercase mb-6 border-b border-white/10 pb-4 text-blue-400">Power Distribution & Switchgear</h2>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                     <p>
                        A heavy industrial plant demands massive amounts of stable electricity. We manufacture and install comprehensive Low Tension (LT) and High Tension (HT) switchgear panels designed to safely manage and distribute megawatt-scale power.
                     </p>
                     <p>
                        Our Motor Control Centers (MCC) and power distribution boards are built with advanced circuit breakers and fault protection relays. These systems instantly detect electrical anomalies, isolating faults before they can damage highly expensive rotary equipment or cause catastrophic plant-wide blackouts.
                     </p>
                  </div>
               </div>
            </Reveal>

            <Reveal>
               <div className="bg-white/[0.02] border border-white/10 p-12 rounded-3xl backdrop-blur-sm">
                  <h2 className="text-3xl font-bold uppercase mb-6 border-b border-white/10 pb-4 text-blue-400">Instrumentation & Calibration</h2>
                  <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                     <p>
                        Precision control relies entirely on the accuracy of incoming data. Our technicians specialize in the installation and calibration of highly sensitive industrial instrumentation, including flow meters, pressure transmitters, and thermal sensors.
                     </p>
                     <p>
                        We ensure that every sensor communicates flawlessly with the central control room, providing exact metrics from the harshest process environments. Regular calibration and loop testing guarantee that your automated systems are reacting to truth, ensuring product quality and operational safety.
                     </p>
                  </div>
               </div>
            </Reveal>

         </div>
      </div>
    </main>
  );
}
