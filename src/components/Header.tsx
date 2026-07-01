import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Facebook, Twitter, Instagram, Youtube, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", href: "/" },
    { 
      name: "About", 
      href: "/about",
      subItems: [
        { name: "Integrity", href: "/values/integrity" },
        { name: "Innovation", href: "/values/innovation" },
        { name: "Safety First", href: "/values/safety" },
        { name: "Quality", href: "/values/quality" },
        { name: "Customer Centricity", href: "/values/customer" },
        { name: "Sustainability", href: "/values/sustainability" },
      ]
    },
    { 
      name: "Industries", 
      href: "/industries",
      subItems: [
        { name: "ESTERA", href: "/industries/estera" },
        { name: "SM Tech", href: "/industries/smtech" },
        { name: "HI-TECH", href: "/industries/hitech" },
        /* { name: "MS Tech Engineering Company", href: "/industries/mstech" }, */
        /* { name: "UK Engineering & Powder Coating", href: "/industries/uk-engineering" }, */
        /* { name: "SM Tech Packing & Forwarding", href: "/industries/packing" }, */
        /* { name: "SM Tech Laser Industries", href: "/industries/laser" }, */
        /* { name: "Solar Division", href: "/industries/solar" }, */
      ]
    },
    { 
      name: "Services", 
      href: "/services",
      subItems: [
        { name: "Heavy Fabrication", href: "/services/heavy-fabrication" },
        { name: "Plant Erection", href: "/services/plant-erection" },
        { name: "EPC Contracting", href: "/services/epc-contracting" },
        { name: "Industrial Maintenance", href: "/services/maintenance" },
        { name: "Electrical Automation", href: "/services/automation" },
        { name: "Pressure Vessels", href: "/services/vessels" },
      ]
    },
    { 
      name: "Segments", 
      href: "/segments",
      subItems: [
        { name: "Electrical Products", href: "/segments/electrical" },
        { name: "Solar Energy Solutions", href: "/segments/solar" },
        { name: "Automobile Spare Parts Manufacturing", href: "/segments/automobile" },
        { name: "Hospital Equipment", href: "/segments/hospital" },
        { name: "Industrial Construction", href: "/segments/construction" },
        { name: "Food Products", href: "/segments/food" },
      ]
    },
    { name: "Brand", href: "/brand" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* HEADER */}
      <div className={`${location.pathname === '/' ? 'absolute' : 'sticky'} inset-x-0 top-0 z-50 font-body transform-gpu`}>
        {/* TOP BAR */}
        <div className="hidden lg:flex justify-between items-center bg-[#1a1a1a] text-white/70 text-xs py-2 px-8 border-b border-white/5">
          <div className="flex items-center gap-6">
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition"><Twitter size={14} /></a>
              <a href="https://www.facebook.com/profile.php?id=61588607604437" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><Facebook size={14} /></a>
              <a href="https://www.instagram.com/mstechengineering_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><Instagram size={14} /></a>
              <a href="https://www.youtube.com/@MSTechIndia-t3z" target="_blank" rel="noopener noreferrer" className="hover:text-white transition"><Youtube size={14} /></a>
            </div>
            <p>Welcome to MS TECH Group</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-primary" />
              <span className="hover:text-white transition cursor-pointer">operations@mstechengineering.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-primary" />
              <span className="hover:text-white transition cursor-pointer">+91 86060 92682</span>
            </div>
          </div>
        </div>

        {/* NAVBAR */}
        <div className="bg-[#050505] w-full border-b border-white/5 shadow-2xl">
          <motion.header
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[1440px] relative flex items-center justify-between px-4 py-3 sm:px-6 md:px-8 lg:px-12"
          >
            {/* LOGO */}
            <div className="flex items-center lg:-ml-6 xl:-ml-12">
              <Logo
                isDark={false}
                className="origin-left scale-90 sm:scale-95 lg:scale-100"
              />
            </div>

            {/* DESKTOP NAV */}
            <nav className="hidden lg:flex gap-5 xl:gap-8 text-sm font-semibold text-white tracking-wider items-center lg:mx-auto">
              {navItems.map((n, i) => (
                <div key={n.name} className="relative group">
                  <motion.a
                    href={n.href}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-1 transition-colors duration-300 hover:text-primary py-4 relative group/link"
                  >
                    {n.name}
                    {n.subItems && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-70 group-hover:rotate-180 transition-transform duration-300"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    )}
                    <span className="absolute bottom-2 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover/link:w-full" />
                  </motion.a>

                  {/* Dropdown Menu */}
                  {n.subItems && (
                    <div className="absolute top-[80%] left-0 mt-0 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50">
                      <div className="bg-[#111] border border-white/10 rounded-xl shadow-xl overflow-hidden py-2 flex flex-col">
                        {n.subItems.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            className="px-4 py-2.5 text-[10px] text-gray-300 hover:text-primary hover:bg-white/5 transition-all duration-200 uppercase tracking-[0.2em] border-l-2 border-transparent hover:border-primary pl-4 hover:pl-5"
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA BUTTON */}
            <div className="hidden lg:block lg:-mr-6 xl:-mr-12">
              <a href="/contact" className="bg-primary text-white text-xs font-bold px-6 py-2 tracking-widest uppercase hover:bg-primary-deep transition">
                GET A FREE QUOTE
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            >
              <Menu size={20} />
            </button>
          </motion.header>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />

            {/* SIDEBAR */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35 }}
              className="fixed right-0 top-0 z-50 flex h-screen w-[80%] max-w-[320px] flex-col bg-[#050816] p-6 shadow-2xl lg:hidden"
            >
              <div className="flex justify-end">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-white backdrop-blur-md"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mt-14 flex flex-col gap-6 overflow-y-auto pb-20">
                {navItems.map((n, i) => (
                  <div key={n.name} className="flex flex-col gap-4 border-b border-white/10 pb-4">
                    <motion.a
                      href={n.href}
                      onClick={() => !n.subItems && setOpen(false)}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="text-lg uppercase tracking-[0.2em] text-white/80 transition-all duration-300 hover:text-primary hover:pl-2 flex justify-between items-center"
                    >
                      {n.name}
                    </motion.a>

                    {n.subItems && (
                      <div className="flex flex-col gap-3 pl-4 border-l border-white/10 ml-2">
                        {n.subItems.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setOpen(false)}
                            className="text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-primary transition-colors duration-200"
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}