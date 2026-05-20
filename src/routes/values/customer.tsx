import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/construction_site.png";

export const Route = createFileRoute("/values/customer")({
  component: CustomerPage,
});

function CustomerPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Diagonal Split UI */}
      <div className="relative min-h-screen flex items-center">
         
         <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-black/80 z-10" />
            <img src={bgImg} alt="Customer Centricity" className="w-full h-full object-cover grayscale" />
         </div>

         {/* Diagonal Red Slash */}
         <div className="absolute top-0 right-0 bottom-0 w-1/2 bg-primary transform origin-bottom-right -skew-x-12 translate-x-32 z-10 shadow-2xl" />

         <div className="relative z-20 mx-auto max-w-7xl px-8 w-full grid md:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
               <Reveal>
                  <h1 className="font-display text-6xl md:text-8xl font-black uppercase text-white leading-[0.9]">
                     Client <br/> Success.
                  </h1>
               </Reveal>
               <Reveal delay={0.2}>
                  <p className="text-xl text-gray-300 leading-relaxed max-w-md">
                    We do not just act as contractors; we act as dedicated engineering partners. Customer centricity is about deeply understanding your unique operational challenges and tailoring our solutions to solve them.
                  </p>
               </Reveal>
            </div>

            <div className="space-y-12 pl-0 md:pl-16 relative z-30">
               <Reveal delay={0.4}>
                  <div className="bg-white text-black p-8 rounded-2xl shadow-2xl transform hover:-translate-y-2 transition duration-300">
                     <h3 className="font-bold uppercase text-2xl mb-4">Collaborative Approach</h3>
                     <p className="text-gray-600">We listen actively and collaborate closely from the initial consultation through to final handover, ensuring perfect integration.</p>
                  </div>
               </Reveal>
               <Reveal delay={0.6}>
                  <div className="bg-white text-black p-8 rounded-2xl shadow-2xl transform hover:-translate-y-2 transition duration-300 translate-x-0 md:-translate-x-12">
                     <h3 className="font-bold uppercase text-2xl mb-4">Lifecycle Support</h3>
                     <p className="text-gray-600">Our commitment extends far beyond project completion, providing robust after-sales support and predictive maintenance.</p>
                  </div>
               </Reveal>
            </div>
            
         </div>
      </div>
    </main>
  );
}
