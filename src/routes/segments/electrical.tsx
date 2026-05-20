import { createFileRoute } from '@tanstack/react-router';
import { Reveal } from '@/components/ui/animations';
import bgImg from '@/assets/electrical_switchgear.png';

export const Route = createFileRoute('/segments/electrical')({
  component: ElectricalPage,
});

function ElectricalPage() {
  return (
    <main className="min-h-screen bg-[#050510] text-white pt-32 pb-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-8 relative z-10">
        <Reveal>
          <div className="mb-24 flex flex-col items-start">
            <span className="bg-blue-500/10 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest mb-6">High-Voltage Systems</span>
            <h1 className="font-display text-5xl md:text-8xl font-black uppercase mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">
              Electrical <br/>Products.
            </h1>
            <p className="text-gray-400 text-xl max-w-2xl leading-relaxed">
              Powering the future of industry with intelligent, high-efficiency electrical switchgears, control panels, and automation systems designed for absolute reliability.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <Reveal delay={0.1}>
            <div className="bg-[#0a0a1a] p-12 rounded-3xl border border-blue-900/50 h-full">
              <h2 className="text-3xl font-bold uppercase mb-4 text-blue-400">Power Control</h2>
              <p className="text-gray-400 leading-relaxed text-lg">Manufacturing advanced Motor Control Centers (MCC) and Power Control Centers (PCC) that act as the unbreakable nervous system for heavy industrial plants.</p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
             <div className="rounded-3xl overflow-hidden h-full min-h-[300px] border border-blue-900/50">
               <img src={bgImg} alt="Electrical" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
             </div>
          </Reveal>
        </div>

        <Reveal>
           <div className="bg-gradient-to-r from-blue-900/20 to-transparent p-12 rounded-3xl border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold mb-4">Smart Grid Integration</h3>
              <p className="text-gray-300 text-lg">Our electrical products are IoT-ready, allowing real-time monitoring and predictive maintenance to ensure zero downtime in critical operations.</p>
           </div>
        </Reveal>
      </div>
    </main>
  );
}
