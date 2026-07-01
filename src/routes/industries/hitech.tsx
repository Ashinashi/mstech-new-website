import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/animations";
import hitechImg from "@/assets/mechanical_factory.png";

export const Route = createFileRoute("/industries/hitech")({
  component: HiTechPage,
});

function HiTechPage() {
  const productCategories = [
    {
      title: "Fuel & Tank Components",
      items: [
        "Pick Up Diesel Tank",
        "Jeep Diesel Tank",
        "Jeep Diesel Tank Shield",
        "Jeep Diesel Piece",
      ]
    },
    {
      title: "Body & Exterior Parts",
      items: [
        "Tharnet with Hole",
        "Bolero FB Pick Up Wheel Arch",
        "Jeep Mudguard",
        "Jeep Bonnet",
        "Jeep Major Glass Frame",
        "APE Glass Frame",
        "APE Front Mudguard",
        "APE Rear Mudguard",
        "Jeep Major Wheel Arch (Front & Rear)",
        "Pick Up Max Wheel Arch (Front & Back)",
        "Nissan Front Grill",
        "Nissan Running Board with Step",
        "Nissan Door Post",
        "Jeep Back Bumper",
        "Jeep Front Bumper End Piece",
        "Jeep Back Bumper End Piece",
        "Jeep Side Foot Step",
        "Jeep Back Foot Step",
      ]
    },
    {
      title: "Exhaust & Muffler Systems",
      items: [
        "Pick Up Muffler Large",
        "APE Muffler (Old Model)",
        "Jeep Turbo Muffler Small",
        "Jeep Muffler",
        "Jeep Turbo Exhaust Pipe",
        "Jeep Exhaust Pipe",
      ]
    },
    {
      title: "Mechanical & Structural Parts",
      items: [
        "Hydraulic Jack",
        "Grease Gun",
      ]
    },
    {
      title: "Chassis & Transmission",
      items: [
        "Marshal Brake Drum",
        "FC Brake Drum",
        "Disc Rotor",
        "Rear Hub Pick Up",
        "Rear Hub Jeep",
        "Front Spindle Assembly",
        "Front Axle Yoke",
        "Shackle Assembly",
        "Jeep Wheel Disc",
        "Pick Up Engine Mounting Bracket",
        "Jeep Gear Box Shield",
        "Jeep Air Door Piece",
        "Mahindra Plate",
        "Double Spring Aerial",
        "CD Box",
        "APE Diesel Panel",
        "APE Front Platform Heavy",
        "APE Front Horn Bumper",
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-black">
      {/* CLEAN FUTURISTIC LIGHT MODE */}
      <div className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden px-4">
         <div className="absolute inset-0 z-0">
            <img src={hitechImg} alt="HI TECH" className="w-full h-full object-cover opacity-10 blur-sm" />
         </div>
         
         <div className="relative z-10 space-y-8">
            <Reveal>
               <span className="bg-black text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.4em]">Advanced Engineering</span>
            </Reveal>
            <Reveal delay={0.1}>
               <h1 className="font-display text-7xl md:text-[120px] font-black uppercase tracking-tighter text-black mix-blend-overlay drop-shadow-sm">
                 HI TECH
               </h1>
            </Reveal>
             <Reveal delay={0.2}>
                <div className="flex flex-col items-center gap-8">
                  <p className="max-w-2xl mx-auto text-xl text-gray-600 font-light">
                    Pushing the boundaries of precision engineering. We specialize in high-performance turbocharger systems and next-generation mechanical assemblies.
                  </p>
                  <a href="https://hitechengineeringind.com/" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 bg-black text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-gray-800 transition-colors duration-300 shadow-xl">
                    View More Details
                  </a>
                </div>
             </Reveal>
         </div>
      </div>

      <div className="py-32 bg-[#0a0a0a] relative z-20 shadow-2xl rounded-t-[4rem] text-white">
         <div className="mx-auto max-w-7xl px-8">
            <Reveal>
              <h2 className="font-display text-6xl md:text-[100px] font-black uppercase tracking-tighter mb-24 text-center">
                Product Range
              </h2>
            </Reveal>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-12 space-y-12">
               {productCategories.map((category, idx) => (
                  <Reveal key={category.title} delay={idx * 0.1}>
                     <div className="break-inside-avoid bg-[#141414] border border-white/10 p-8 rounded-3xl hover:border-white/30 transition-colors duration-500 shadow-xl">
                        <h3 className="font-display text-2xl font-bold mb-6 text-primary border-b border-white/10 pb-4">
                           {category.title}
                        </h3>
                        <ul className="space-y-4">
                           {category.items.map((item, itemIdx) => (
                              <li key={itemIdx} className="text-gray-300 font-medium text-[15px] flex items-start gap-3">
                                 <span className="text-primary/50 mt-1.5 text-[10px]">■</span>
                                 {item}
                              </li>
                           ))}
                        </ul>
                     </div>
                  </Reveal>
               ))}
            </div>
         </div>
      </div>
    </main>
  );
}