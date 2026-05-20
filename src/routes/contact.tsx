import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Youtube, Twitter, Facebook, Instagram } from "lucide-react";
import { Reveal, GlowOrb } from "@/components/ui/animations";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-8 pt-48 pb-24 text-foreground">
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.5em] text-primary-glow">/// Get in touch</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9]">
            Let's Build the <br />
            <span className="text-electric italic font-light">Future.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Whether you are looking for advanced engineering solutions, large-scale plant erection, or precision equipment, MS TECH Group is ready to partner with you. Reach out to our global team today.
          </p>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Contact Form */}
          <Reveal delay={0.2}>
            <div className="rounded-[2rem] border border-primary-glow/20 bg-glass p-8 shadow-card md:p-12">
              <h3 className="mb-8 font-display text-2xl font-black">Send us a message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">First Name</label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Last Name</label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email Address</label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                    placeholder="Enter your email address"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Subject</label>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Message</label>
                  <textarea
                    rows={5}
                    className="w-full resize-none rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-xl bg-gradient-to-r from-primary-deep to-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:opacity-90"
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </Reveal>

          {/* Contact Info */}
          <Reveal delay={0.4} className="flex flex-col justify-center gap-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary-glow">Global Headquarters</p>
              <h4 className="mt-2 text-2xl font-bold">MS TECH GROUP</h4>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                VII/100-C, Jaihind Nagar, Meprathupady, Near Tank City<br />
                Valayanchirangara P.O., Perumbavoor – 683 556<br />
                Dist. Ernakulam (Kerala) India
              </p>
            </div>
            
            <div className="h-px w-full bg-gradient-to-r from-primary-glow/30 to-transparent" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary-glow">Contact Details</p>
              <div className="mt-4 space-y-4">
                <div className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-glass text-primary transition group-hover:border-primary">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email Us</p>
                    <p className="text-sm text-muted-foreground">operations@mstechengineering.com</p>
                  </div>
                </div>

                <div className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-glass text-primary transition group-hover:border-primary">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Call Us</p>
                    <p className="text-sm text-muted-foreground">+91 86060 92682</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-primary-glow/30 to-transparent" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary-glow">Follow Us</p>
              <div className="mt-4 flex gap-4">
                {[
                  { id: "YouTube", icon: (
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#FF0000">
                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.507 9.388.507 9.388.507s7.518 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837z" />
                      <polygon points="9.545 15.568 15.818 12 9.545 8.432" fill="#FFFFFF" />
                    </svg>
                  ), href: "https://www.youtube.com/@MSTechIndia-t3z" },
                  { id: "Twitter", icon: <Twitter size={20} color="#1DA1F2" fill="#1DA1F2" />, href: "#" },
                  { id: "Facebook", icon: <Facebook size={20} color="#1877F2" fill="#1877F2" />, href: "https://www.facebook.com/profile.php?id=61588607604437" },
                  { id: "Instagram", icon: <Instagram size={20} color="#E4405F" />, href: "https://www.instagram.com/mstechengineering_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" }
                ].map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.href !== "#" ? "_blank" : undefined}
                    rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm transition-transform hover:scale-110 hover:shadow-md"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
