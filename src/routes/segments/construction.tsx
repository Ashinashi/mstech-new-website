import { createFileRoute } from '@tanstack/react-router';
import { Reveal } from '@/components/ui/animations';
import bgImg from '@/assets/oil_and_gas.png';
import mechanicalImg from '@/assets/mechanical_factory.png';
import oilGasImg from '@/assets/construction_site.png';

export const Route = createFileRoute('/segments/construction')({
  component: SegmentPage,
});

function SegmentPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pb-24">
      {/* MASSIVE HERO SECTION */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={bgImg} alt="Industrial Construction" className="h-full w-full object-cover grayscale opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-8 w-full">
          <Reveal>
            <p className="text-primary font-mono tracking-[0.5em] uppercase text-sm mb-6 border-l-2 border-primary pl-4">Segment / 01</p>
            <h1 className="font-display text-5xl md:text-8xl font-black uppercase leading-[0.9] text-white">
              Industrial Construction
            </h1>
            <p className="mt-8 text-xl text-gray-300 max-w-2xl leading-relaxed">
              Transforming raw materials into high-performance solutions. We engineer and deliver massive industrial components designed to withstand the world's most extreme environments.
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
                 Our Industrial Construction division operates with microscopic precision on a macroscopic scale. We utilize state-of-the-art technology to manufacture and deliver products that form the backbone of modern infrastructure.
              </p>
              <p>
                 From initial design and engineering to final production and quality assurance, our team of experts ensures that every component meets rigorous international standards.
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
                     <h4 className="text-2xl font-bold uppercase text-white">Precision Engineering</h4>
                     <p className="text-gray-400 leading-relaxed">
                       Advanced manufacturing techniques to ensure flawless integration and performance in the most demanding operational conditions.
                     </p>
                  </div>
               </Reveal>
               
               <Reveal delay={0.2}>
                  <div className="space-y-6">
                     <div className="text-4xl text-primary font-black mb-4">02</div>
                     <h4 className="text-2xl font-bold uppercase text-white">Quality Assurance</h4>
                     <p className="text-gray-400 leading-relaxed">
                       Strict adherence to global quality and safety protocols. Every product undergoes comprehensive testing before deployment.
                     </p>
                  </div>
               </Reveal>

               <Reveal delay={0.3}>
                  <div className="space-y-6">
                     <div className="text-4xl text-primary font-black mb-4">03</div>
                     <h4 className="text-2xl font-bold uppercase text-white">Custom Solutions</h4>
                     <p className="text-gray-400 leading-relaxed">
                       Tailor-made designs adapted to the specific needs of our clients, ensuring optimal performance and cost-efficiency.
                     </p>
                  </div>
               </Reveal>
            </div>
         </div>
      </section>
    </main>
  );
}
