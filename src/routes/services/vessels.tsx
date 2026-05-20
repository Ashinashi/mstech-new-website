import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bgImg from "@/assets/oil_and_gas.png";

export const Route = createFileRoute("/services/vessels")({
  component: VesselsPage,
});

function VesselsPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-8">
         <Reveal>
            <h1 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tight text-black mb-12">
              Pressure Vessels <br/>
              <span className="text-primary">& Heat Exchangers.</span>
            </h1>
            <p className="text-2xl text-gray-600 leading-relaxed border-l-4 border-primary pl-6">
              Engineering the ultimate containment solutions for extreme pressures, corrosive chemicals, and volatile thermal transfers.
            </p>
         </Reveal>

         <div className="my-24 w-full h-[400px] overflow-hidden rounded-3xl shadow-2xl">
            <img src={bgImg} alt="Pressure Vessel" className="w-full h-full object-cover" />
         </div>

         {/* CONTENT */}
         <div className="space-y-24">
            <Reveal>
               <div className="space-y-6">
                  <h2 className="text-4xl font-black uppercase text-black">ASME Certified Containment</h2>
                  <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                     <p>
                        The design and fabrication of pressure vessels is one of the most strictly regulated sectors in heavy engineering. MS TECH possesses the highly coveted ASME "U" Stamp certification, a testament to our uncompromising quality control and deep metallurgical expertise.
                     </p>
                     <p>
                        We manufacture vast storage tanks, gas scrubbers, separators, and reaction vessels capable of operating safely at thousands of PSI. Our engineering teams perform rigorous thermodynamic calculations and stress analysis to determine the exact wall thickness, joint efficiency, and material grade required for your specific application.
                     </p>
                  </div>
               </div>
            </Reveal>

            <Reveal>
               <div className="space-y-6">
                  <h2 className="text-4xl font-black uppercase text-black">Advanced Metallurgy</h2>
                  <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                     <p>
                        Standard carbon steel is insufficient for many modern petrochemical processes. We specialize in fabricating vessels from exotic alloys, including Stainless Steel (304L/316L), Duplex, Super Duplex, Inconel, and Monel.
                     </p>
                     <p>
                        Welding these materials requires immense skill to prevent metallurgical degradation, such as carbide precipitation or loss of corrosion resistance. Our master welders utilize specialized TIG and SAW procedures in highly controlled environments to guarantee flawless welds that can withstand highly acidic or alkaline chemicals.
                     </p>
                  </div>
               </div>
            </Reveal>

            <Reveal>
               <div className="space-y-6">
                  <h2 className="text-4xl font-black uppercase text-black">Thermal Transfer Solutions</h2>
                  <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                     <p>
                        Alongside static vessels, we engineer highly efficient shell-and-tube heat exchangers. These critical components facilitate the transfer of thermal energy between distinct fluids without mixing them, optimizing the energy efficiency of the entire plant.
                     </p>
                     <p>
                        We design exchangers adhering to TEMA (Tubular Exchanger Manufacturers Association) standards. This involves complex baffle arrangements, precision tube-to-tubesheet expansion, and orbital welding to ensure maximum thermal conductivity while preventing cross-contamination under extreme pressure differentials.
                     </p>
                  </div>
               </div>
            </Reveal>
         </div>
      </div>
    </main>
  );
}
