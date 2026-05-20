import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bg1 from "@/assets/mechanical_factory.png";
import bg2 from "@/assets/construction_site.png";
import bg3 from "@/assets/oil_and_gas.png";

export const Route = createFileRoute("/segments/")({
  component: SegmentsOverviewPage,
});

function SegmentsOverviewPage() {
  const segments = [
    { title: "Electrical Products", link: "/segments/electrical", img: bg1 },
    { title: "Solar Energy Solutions", link: "/segments/solar", img: bg2 },
    { title: "Automobile Spare Parts Manufacturing", link: "/segments/automobile", img: bg3 },
    { title: "Hospital Equipment", link: "/segments/hospital", img: bg1 },
    { title: "Industrial Construction", link: "/segments/construction", img: bg2 },
    { title: "Food Products", link: "/segments/food", img: bg3 },
  ];

  return (
    <main className="min-h-screen bg-black text-white pt-32 pb-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-8">
         <Reveal>
            <div className="border-l-8 border-primary pl-8 mb-24">
               <h1 className="font-display text-7xl md:text-[110px] font-black uppercase leading-none">
                 Market <br/> Segments.
               </h1>
            </div>
         </Reveal>

         {/* Accordion / Horizontal Strip Layout */}
         <div className="flex flex-col gap-4">
            {segments.map((seg, i) => (
               <Reveal key={seg.title} delay={i * 0.1}>
                  <Link to={seg.link} className="group block relative h-40 md:h-48 rounded-2xl overflow-hidden border border-white/10 hover:h-80 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                     <img src={seg.img} alt={seg.title} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-80 transition duration-500 mix-blend-luminosity group-hover:mix-blend-normal" />
                     <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-transparent" />
                     
                     <div className="absolute inset-y-0 left-0 flex items-center px-8 md:px-16">
                        <h2 className="text-3xl md:text-5xl font-display font-black uppercase text-white tracking-tighter transform group-hover:translate-x-8 transition duration-500">
                           {seg.title}
                        </h2>
                     </div>

                     <div className="absolute bottom-8 left-8 md:left-16 opacity-0 group-hover:opacity-100 transition duration-500 transform translate-y-4 group-hover:translate-y-0">
                        <span className="bg-primary text-white text-xs font-bold px-4 py-2 uppercase tracking-widest">
                           View Segment
                        </span>
                     </div>
                  </Link>
               </Reveal>
            ))}
         </div>
      </div>
    </main>
  );
}
