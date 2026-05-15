import { Reveal, GlowOrb } from "@/components/ui/animations";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-primary-glow/20 bg-blue-grad pb-8 pt-20">
      <GlowOrb className="left-1/2 top-20 -translate-x-1/2" color="#2563EB" size={700} />

      <div className="relative mx-auto max-w-7xl px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand & About */}
          <Reveal delay={0.1} className="flex flex-col items-start text-left">
            <h3 className="font-display text-2xl font-black tracking-[0.2em]">
              MS TECH <span className="text-electric font-light italic">GROUP</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Shaping Industrial Progress with Innovative, Dependable & Scalable Solutions Worldwide. A 28-year legacy of engineering excellence. We provide end-to-end industrial solutions that are future-ready, combining technical mastery with unmatched service quality.
            </p>
            {/* Social Icons Placeholder */}
            <div className="mt-6 flex gap-4">
              {["In", "Tw", "Fb"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-glow/20 bg-glass text-xs font-bold text-muted-foreground transition-all hover:border-primary-glow/60 hover:text-primary-glow hover:shadow-[0_0_15px_rgba(96,165,250,0.5)]"
                >
                  {s}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal delay={0.2} className="flex flex-col text-left">
            <h4 className="mb-6 text-sm uppercase tracking-[0.3em] text-primary-glow">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Industries", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={
                      link === "Home"
                        ? "/"
                        : link === "Contact"
                        ? "/contact"
                        : link === "Services"
                        ? "/services"
                        : link === "Industries"
                        ? "/industries"
                        : `/#${link.toLowerCase().replace(" ", "")}`
                    }
                    className="text-sm text-muted-foreground underline-offset-4 transition hover:text-primary-glow hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Divisions */}
          <Reveal delay={0.3} className="flex flex-col text-left">
            <h4 className="mb-6 text-sm uppercase tracking-[0.3em] text-primary-glow">Our Divisions</h4>
            <ul className="space-y-3">
              {["MS Tech Manufacturing", "Estera Electrical", "Hi-Tech Precision", "SM Tech Equipment"].map((div) => (
                <li key={div}>
                  <a href="/industries" className="text-sm text-muted-foreground underline-offset-4 transition hover:text-primary-glow hover:underline">
                    {div}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.4} className="flex flex-col text-left">
            <h4 className="mb-6 text-sm uppercase tracking-[0.3em] text-primary-glow">Contact Us</h4>
            <div className="space-y-4">
              {[
                ["Address", "Plot No. 42, Industrial Area, Phase II"],
                ["Email", "info@mstech-group.com"],
                ["Phone", "+91 98765 43210"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{k}</p>
                  <p className="mt-1 text-sm font-medium text-foreground/90">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.5}>
          <div className="mt-20 flex flex-col items-center justify-between border-t border-primary-glow/20 pt-8 sm:flex-row">
            <p className="mb-4 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:mb-0 sm:text-left">
              © {new Date().getFullYear()} MS TECH. All rights reserved.
            </p>

            <div className="mb-4 flex flex-col items-center sm:mb-0">
              <Logo size={120} />
            </div>

            <div className="text-center sm:text-right">
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Beyond Expectations · www.mstech-group.com
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-primary-glow/80">
                Designed by Hobotz
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
