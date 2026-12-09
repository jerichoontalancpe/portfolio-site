"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education",  href: "#education" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Design",     href: "#design" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [progress, setProgress]   = useState(0);
  const [active, setActive]       = useState("");
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrollY / total) * 100 : 0);

      // Active section detection
      const sections = links.map((l) => l.href.slice(1));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group" aria-label="Home">
          <div
            className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold transition-colors"
            style={{
              background: "rgba(88,166,255,0.1)",
              border: "1px solid rgba(88,166,255,0.25)",
              color: "var(--blue)",
              fontFamily: "'SF Mono', monospace",
            }}
          >
            JO
          </div>
          <span
            className="text-sm font-medium hidden sm:block"
            style={{ color: "var(--text-muted)" }}
          >
            Jericho Ontalan
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={href}
                href={href}
                className="relative px-3 py-1.5 text-sm rounded transition-colors"
                style={{ color: isActive ? "var(--text)" : "var(--text-muted)" }}
                onMouseEnter={(e) =>
                  !isActive && ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-soft)")
                }
                onMouseLeave={(e) =>
                  !isActive && ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")
                }
              >
                {label}
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded"
                    style={{ background: "rgba(88,166,255,0.08)", zIndex: -1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
          <a
            href="/Ontalan-Jericho-CV-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 px-4 py-1.5 text-sm rounded border transition-all"
            style={{
              borderColor: "rgba(88,166,255,0.4)",
              color: "var(--blue)",
              fontFamily: "'SF Mono', monospace",
              fontSize: "0.75rem",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(88,166,255,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            }}
          >
            Resume
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ color: "var(--text-muted)" }}
        >
          <div className="w-5 flex flex-col gap-[5px]">
            <span
              className="block h-px transition-all duration-200"
              style={{
                background: "currentColor",
                transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none",
              }}
            />
            <span
              className="block h-px transition-all duration-200"
              style={{
                background: "currentColor",
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block h-px transition-all duration-200"
              style={{
                background: "currentColor",
                transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : "none",
              }}
            />
          </div>
        </button>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: "rgba(13,17,23,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.22 }}
              className="fixed top-0 right-0 bottom-0 z-40 md:hidden flex flex-col justify-center items-center gap-6"
              style={{
                width: 260,
                background: "var(--bg-2)",
                borderLeft: "1px solid var(--border)",
              }}
            >
              {links.map(({ label, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 + 0.06 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium transition-colors"
                  style={{ color: "var(--text-soft)" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-soft)")
                  }
                >
                  {label}
                </motion.a>
              ))}
              <motion.a
                href="/Ontalan-Jericho-CV-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.42 }}
                onClick={() => setMenuOpen(false)}
                className="px-5 py-2 rounded border text-sm mt-2"
                style={{
                  borderColor: "rgba(88,166,255,0.4)",
                  color: "var(--blue)",
                  fontFamily: "'SF Mono', monospace",
                }}
              >
                Resume
              </motion.a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
