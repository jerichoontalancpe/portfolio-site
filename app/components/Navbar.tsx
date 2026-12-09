"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { num: "01.", label: "About",      href: "#about" },
  { num: "02.", label: "Experience", href: "#experience" },
  { num: "03.", label: "Education",  href: "#education" },
  { num: "04.", label: "Skills",     href: "#skills" },
  { num: "05.", label: "Projects",   href: "#projects" },
  { num: "06.", label: "Design",     href: "#design" },
  { num: "07.", label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress line */}
      <div className="scroll-line" style={{ width: `${progress}%` }} />

      <motion.header
        initial={{ y: -70 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`navbar ${scrolled ? "scrolled" : ""}`}
      >
        {/* Logo */}
        <a
          href="#"
          className="relative w-9 h-9 flex items-center justify-center group"
          aria-label="Home"
        >
          <svg viewBox="0 0 84 96" className="w-9 h-9 text-[#64ffda]" fill="none" stroke="currentColor" strokeWidth="5">
            <polygon points="42 5 79 25 79 71 42 91 5 71 5 25" />
          </svg>
          <span
            className="absolute text-[#64ffda] font-bold text-sm"
            style={{ fontFamily: "'SF Mono', monospace" }}
          >
            J
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ num, label, href }) => (
            <a
              key={href}
              href={href}
              className="px-3 py-2 text-sm text-[#a8b2d1] hover:text-[#64ffda] transition-colors duration-200"
            >
              <span className="mono text-[#64ffda] mr-1">{num}</span>
              {label}
            </a>
          ))}
          <a
            href="/Ontalan-Jericho-CV-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline ml-4 text-xs"
          >
            Resume
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-[#64ffda] z-50 relative"
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-[5px]">
            <span className={`block h-px bg-[#64ffda] transition-all duration-300 ${open ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-px bg-[#64ffda] transition-all duration-300 ${open ? "opacity-0 w-0" : "w-full"}`} />
            <span className={`block h-px bg-[#64ffda] transition-all duration-300 ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </motion.header>

      {/* Mobile aside menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#020c1b]/60 z-40 md:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-[#112240] z-40 md:hidden flex flex-col items-center justify-center gap-8 shadow-2xl"
            >
              <nav className="flex flex-col items-center gap-5">
                {links.map(({ num, label, href }, i) => (
                  <motion.a
                    key={href}
                    href={href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    onClick={() => setOpen(false)}
                    className="text-center"
                  >
                    <div className="mono text-[#64ffda] text-xs mb-0.5">{num}</div>
                    <div className="text-[#ccd6f6] text-lg font-medium hover:text-[#64ffda] transition-colors">{label}</div>
                  </motion.a>
                ))}
                <motion.a
                  href="/Ontalan-Jericho-CV-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  onClick={() => setOpen(false)}
                  className="btn-outline mt-4"
                >
                  Resume
                </motion.a>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
