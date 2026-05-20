import { createFileRoute } from "@tanstack/react-router";
import { Reveal, TiltCard } from "@/components/ui/animations";
import aboutWorkerImg from "@/assets/about_worker.png";
import constructionImg from "@/assets/construction_site.png";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground pt-32 pb-24">
      {/* Header Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 mb-20 text-center">
        <Reveal>
          <div className="flex items-center justify-center gap-4 mb-4">
             <span className="h-px w-12 bg-primary"></span>
             <span className="text-primary font-bold tracking-widest uppercase text-sm">About MS TECH</span>
             <span className="h-px w-12 bg-primary"></span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-black uppercase leading-tight mb-8">
            Our <span className="text-primary">Legacy.</span>
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground leading-relaxed">
            Since 1996, MS TECH has been at the forefront of industrial innovation and engineering excellence. We are a global leader committed to delivering robust, scalable, and high-performance solutions for the most demanding industries.
          </p>
        </Reveal>
      </div>

      {/* History and Expertise */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 mb-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
             <div className="relative h-[600px] w-full border-l-8 border-primary">
                <img src={aboutWorkerImg} alt="History of MS Tech" className="h-full w-full object-cover" />
             </div>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="font-display text-4xl sm:text-5xl font-black uppercase mb-6 text-foreground">
              A Tradition of <br/>Engineering Excellence
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Founded nearly three decades ago, MS TECH began with a simple yet ambitious goal: to provide unparalleled engineering services that exceed industry standards. Over the years, we have grown from a localized operation into a multifaceted industrial conglomerate.
              </p>
              <p>
                Our expertise spans across heavy fabrication, EPC contracting, electrical automation, and the manufacturing of critical process equipment like heat exchangers and pressure vessels. Every project we undertake is a testament to our dedication to quality, safety, and precision.
              </p>
              <p>
                By integrating cutting-edge technology with time-honored craftsmanship, we ensure that our solutions not only solve today's challenges but are also resilient enough for tomorrow's demands. Our team of seasoned engineers, technicians, and project managers work cohesively to deliver turnkey projects on time and within budget.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                 <h4 className="font-display text-3xl font-black text-primary mb-2">28+</h4>
                 <p className="text-sm font-bold uppercase text-gray-500">Years of Experience</p>
              </div>
              <div>
                 <h4 className="font-display text-3xl font-black text-primary mb-2">500+</h4>
                 <p className="text-sm font-bold uppercase text-gray-500">Projects Completed</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl font-black uppercase text-foreground">Our Core Purpose</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-white p-10 md:p-14 shadow-card border-b-4 border-primary hover:-translate-y-2 transition-transform h-full">
                <h3 className="font-display text-3xl font-black text-foreground mb-6 uppercase">Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To be a globally recognized leader in industrial engineering, setting new benchmarks in quality, innovation, and customer trust while delivering sustainable and future-ready solutions. We aspire to drive industrial progress through advanced technology, engineering excellence, and a commitment to reliability, creating lasting value for industries worldwide.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="bg-white p-10 md:p-14 shadow-card border-b-4 border-primary hover:-translate-y-2 transition-transform h-full">
                <h3 className="font-display text-3xl font-black text-foreground mb-6 uppercase">Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To deliver world-class engineering products and services that effectively address real industry challenges through innovation, precision, and technical excellence. We are committed to providing efficient, sustainable, and safe solutions that enhance industrial performance, reliability, and long-term growth.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 mt-24">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-black uppercase text-foreground">Our Core Values</h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { title: "Integrity", desc: "We conduct our business with the highest standards of professional behavior and ethics. Transparency and honesty are the foundation of our client relationships." },
            { title: "Innovation", desc: "We continuously seek new and better ways to solve complex engineering problems, adopting the latest technologies to stay ahead of the curve." },
            { title: "Safety First", desc: "The well-being of our workforce and clients is non-negotiable. We strictly adhere to global safety protocols in every project phase." },
            { title: "Quality", desc: "Excellence is not an act, but a habit. We maintain rigorous quality control to ensure flawless execution and enduring products." },
            { title: "Customer Centricity", desc: "We listen to our clients, understand their unique needs, and tailor our solutions to ensure maximum satisfaction and success." },
            { title: "Sustainability", desc: "We are committed to environmentally responsible practices, minimizing our footprint and promoting energy-efficient industrial solutions." },
          ].map((value, index) => (
             <Reveal key={value.title} delay={index * 0.1} className="h-full">
               <TiltCard className="h-full">
                 <div className="bg-secondary text-white p-8 border-t-2 border-primary h-full flex flex-col">
                    <h4 className="font-display text-xl font-bold uppercase mb-4">{value.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
                 </div>
               </TiltCard>
             </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
