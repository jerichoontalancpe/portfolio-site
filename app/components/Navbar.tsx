"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = ["Home", "About", "Experience", "Education", "Skills", "Projects", "Design", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0f1e]/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Nav links — hidden on small, visible on lg+ */}
        <ul className="hidden lg:flex gap-6">
          {links.map((l) => (
            <li key={l}>
              <a
                href={l === "Home" ? "#" : `#${l.toLowerCase()}`}
                className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-sm font-medium"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* LinkedIn — only on lg+ */}
        <a
          href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center gap-2 px-4 py-2 border border-[#3b82f6]/40 hover:border-[#3b82f6] text-[#94a3b8] hover:text-[#3b82f6] rounded-lg text-sm transition-colors"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          LinkedIn
        </a>

        {/* Hamburger — below lg */}
        <button className="lg:hidden text-[#94a3b8] ml-auto" onClick={() => setOpen(!open)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#111827] px-6 pb-4 flex flex-col gap-4"
          >
            {links.map((l) => (
              <li key={l}>
                <a
                  href={l === "Home" ? "#" : `#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-sm"
                >
                  {l}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#94a3b8] hover:text-[#3b82f6] transition-colors text-sm"
              >
                LinkedIn
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
