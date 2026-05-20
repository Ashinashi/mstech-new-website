import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/ui/animations";
import bg1 from "@/assets/construction_site.png";
import bg2 from "@/assets/oil_and_gas.png";
import bg3 from "@/assets/mechanical_factory.png";

export const Route = createFileRoute("/services/")({
  component: ServicesOverviewPage,
});

function ServicesOverviewPage() {
  const services = [
    {
      title: "Heavy Fabrication",
      link: "/services/heavy-fabrication",
      img: bg3,
      desc: "Custom heavy fabrication for industrial, power, and manufacturing sectors. We specialize in complex steel structures.",
    },
    {
      title: "Plant Erection",
      link: "/services/plant-erection",
      img: bg1,
      desc: "End-to-end plant erection services from civil foundations to mechanical assembly and electrical integration.",
    },
    {
      title: "EPC Contracting",
      link: "/services/epc-contracting",
      img: bg2,
      desc: "Comprehensive Engineering, Procurement, and Construction services. Turnkey projects with advanced management.",
    },
    {
      title: "Industrial Maintenance",
      link: "/services/maintenance",
      img: bg3,
      desc: "Predictive and preventive maintenance services to minimize downtime and maximize operational efficiency.",
    },
    {
      title: "Electrical Automation",
      link: "/services/automation",
      img: bg1,
      desc: "Advanced electrical systems, PLC programming, switchgear installation, and industrial automation solutions.",
    },
    {
      title: "Pressure Vessels",
      link: "/services/vessels",
      img: bg2,
      desc: "Design and manufacturing of high-capacity pressure vessels and process equipment compliant with ASME codes.",
    },
  ];

  return (
    <main className="min-h-screen bg-white text-black pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-8">
         <Reveal>
            <h1 className="font-display text-6xl md:text-[100px] font-black uppercase text-center mb-32 tracking-tighter">
               Our <span className="text-primary">Services.</span>
            </h1>
         </Reveal>

         <div className="space-y-32">
            {services.map((svc, i) => (
               <div key={svc.title} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center group`}>
                  <div className="w-full md:w-1/2 overflow-hidden h-[400px] bg-gray-100 rounded-3xl">
                     <Reveal>
                        <img src={svc.img} alt={svc.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                     </Reveal>
                  </div>
                  <div className="w-full md:w-1/2 space-y-6">
                     <Reveal delay={0.2}>
                        <span className="text-primary font-bold text-5xl opacity-20 block font-mono">0{i+1}</span>
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">{svc.title}</h2>
                        <p className="text-xl text-gray-600 leading-relaxed">{svc.desc}</p>
                        <Link to={svc.link} className="inline-flex items-center gap-4 mt-8 font-bold uppercase tracking-widest text-sm hover:text-primary transition">
                           Explore Details <span className="text-primary text-xl">→</span>
                        </Link>
                     </Reveal>
                  </div>
               </div>
            ))}
         </div>
      </div>
    </main>
  );
}
