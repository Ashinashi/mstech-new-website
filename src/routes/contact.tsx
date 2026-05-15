import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Reveal, GlowOrb } from "@/components/ui/animations";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-8 pt-48 pb-24 text-foreground">
      <GlowOrb className="-left-40 top-20" color="#2563EB" size={800} />
      <GlowOrb className="-right-40 bottom-20" color="#60A5FA" size={600} />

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
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Last Name</label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email Address</label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-primary-glow/20 bg-background/50 px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary-glow focus:bg-background/80"
                    placeholder="john@example.com"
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
                  className="w-full rounded-xl bg-gradient-to-r from-primary-deep to-primary-glow px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition hover:shadow-[0_0_30px_rgba(96,165,250,0.6)]"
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
                Plot No. 42, Industrial Area, Phase II<br />
                City, State, Country - 123456
              </p>
            </div>
            
            <div className="h-px w-full bg-gradient-to-r from-primary-glow/30 to-transparent" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary-glow">Contact Details</p>
              <div className="mt-4 space-y-4">
                <div className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-glow/20 bg-glass text-primary-glow transition group-hover:border-primary-glow/60 group-hover:shadow-[0_0_15px_rgba(96,165,250,0.3)]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email Us</p>
                    <p className="text-sm text-muted-foreground">info@mstech-group.com</p>
                  </div>
                </div>

                <div className="group flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-primary-glow/20 bg-glass text-primary-glow transition group-hover:border-primary-glow/60 group-hover:shadow-[0_0_15px_rgba(96,165,250,0.3)]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Call Us</p>
                    <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-primary-glow/30 to-transparent" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary-glow">Follow Us</p>
              <div className="mt-4 flex gap-4">
                {["LinkedIn", "Twitter", "Facebook"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="flex h-10 items-center justify-center rounded-full border border-primary-glow/20 bg-glass px-6 text-xs font-bold text-muted-foreground transition-all hover:border-primary-glow/60 hover:text-primary-glow hover:shadow-[0_0_15px_rgba(96,165,250,0.5)]"
                  >
                    {social}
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
