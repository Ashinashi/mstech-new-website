import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/Logo";

export function Header() {
  const [open, setOpen] = useState(false);

  const navItems = [
    "Home",
    "About",
    "Services",
    "Industries",
    "Contact",
  ];

  return (
    <>
      {/* HEADER */}
      <div className="absolute inset-x-0 top-0 z-50">
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            mx-auto
            flex
            max-w-7xl
            items-center
            justify-between
            px-4
            py-4
            sm:px-6
            md:px-8
            md:py-7
          "
        >
          {/* LOGO */}
          <div className="flex items-center">
            <Logo
              className="
                origin-left
                scale-90
                sm:scale-100
                md:scale-125
              "
            />
          </div>

          {/* DESKTOP NAV */}
          <nav
            className="
              hidden
              gap-6
              lg:gap-12
              text-xs
              lg:text-sm
              uppercase
              tracking-[0.25em]
              text-muted-foreground
              lg:flex
            "
          >
            {navItems.map((n, i) => (
              <motion.a
                key={n}
                href={
                  n === "Home"
                    ? "/"
                    : n === "Industries"
                    ? "/industries"
                    : n === "Contact"
                    ? "/contact"
                    : n === "Services"
                    ? "/services"
                    : `/#${n.toLowerCase().replace("-", "")}`
                }
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.3 + i * 0.08,
                }}
                className="
                  relative
                  transition
                  hover:text-primary-glow
                  after:absolute
                  after:-bottom-1
                  after:left-0
                  after:h-px
                  after:w-0
                  after:bg-primary-glow
                  after:transition-all
                  hover:after:w-full
                "
              >
                {n}
              </motion.a>
            ))}
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(true)}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/5
              text-white
              backdrop-blur-md
              lg:hidden
            "
          >
            <Menu size={20} />
          </button>
        </motion.header>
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
              className="
                fixed
                inset-0
                z-40
                bg-black/70
                backdrop-blur-sm
                lg:hidden
              "
            />

            {/* SIDEBAR */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35 }}
              className="
                fixed
                right-0
                top-0
                z-50
                flex
                h-screen
                w-[80%]
                max-w-[320px]
                flex-col
                bg-[#050816]
                p-6
                shadow-2xl
                lg:hidden
              "
            >
              {/* CLOSE BUTTON ONLY */}
              <div className="flex justify-end">
                <button
                  onClick={() => setOpen(false)}
                  className="
                    rounded-xl
                    border
                    border-white/10
                    bg-white/5
                    p-2
                    text-white
                    backdrop-blur-md
                  "
                >
                  <X size={20} />
                </button>
              </div>

              {/* NAV ITEMS */}
              <div className="mt-14 flex flex-col gap-6">
                {navItems.map((n, i) => (
                  <motion.a
                    key={n}
                    href={
                      n === "Home"
                        ? "/"
                        : n === "Industries"
                        ? "/industries"
                        : n === "Contact"
                        ? "/contact"
                        : n === "Services"
                        ? "/services"
                        : `/#${n.toLowerCase().replace("-", "")}`
                    }
                    onClick={() => setOpen(false)}
                    initial={{
                      opacity: 0,
                      x: 30,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: i * 0.08,
                    }}
                    className="
                      border-b
                      border-white/10
                      pb-4
                      text-lg
                      uppercase
                      tracking-[0.2em]
                      text-white/80
                      transition
                      hover:text-primary-glow
                    "
                  >
                    {n}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}