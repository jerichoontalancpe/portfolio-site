"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: "easeOut" as const, delay },
});

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center"
      style={{ paddingTop: 64 }}
    >
      {/* Subtle radial gradient */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(88,166,255,0.055) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.p
              {...fade(0.1)}
              className="section-label mb-4"
            >
              Pre-Sales Technical Engineer
            </motion.p>

            <motion.h1
              {...fade(0.2)}
              className="font-bold mb-5"
              style={{ fontSize: "clamp(2.4rem, 5vw, 3.5rem)", color: "var(--text)" }}
            >
              Jericho<br />Ontalan.
            </motion.h1>

            <motion.p
              {...fade(0.3)}
              className="mb-8 leading-relaxed"
              style={{ fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: 480 }}
            >
              Computer Engineering graduate and{" "}
              <span style={{ color: "var(--text-soft)" }}>Pre-Sales Technical Engineer</span>{" "}
              at{" "}
              <span style={{ color: "var(--text-soft)" }}>
                Stellar IT Consulting Services OPC
              </span>
              , BGC Taguig. I turn complex technical requirements into clear, costed
              solutions — and occasionally into well-designed visuals.
            </motion.p>

            <motion.div {...fade(0.4)} className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded text-sm font-medium transition-all"
                style={{
                  background: "var(--blue)",
                  color: "var(--bg)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
                }
              >
                View Projects
              </a>
              <a
                href="/Ontalan-Jericho-CV-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded text-sm font-medium border transition-all"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--blue)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)";
                }}
              >
                Download CV
              </a>
            </motion.div>

            {/* Quick facts */}
            <motion.div
              {...fade(0.5)}
              className="mt-10 flex flex-wrap gap-6"
            >
              {[
                { n: "3+", l: "Years Experience" },
                { n: "100+", l: "Students Taught" },
                { n: "16", l: "Monitoring Stations" },
              ].map(({ n, l }) => (
                <div key={l}>
                  <p
                    className="font-bold text-xl"
                    style={{ color: "var(--text)", letterSpacing: "-0.02em" }}
                  >
                    {n}
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{l}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" as const, delay: 0.25 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Offset border frame */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 12,
                  border: "1px solid rgba(88,166,255,0.3)",
                  transform: "translate(10px, 10px)",
                  zIndex: 0,
                }}
              />
              <div
                className="relative overflow-hidden"
                style={{
                  width: 300,
                  height: 340,
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  zIndex: 1,
                }}
              >
                <Image
                  src="/profile.jpg"
                  alt="Jericho Ontalan"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Subtle blue tint overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(88,166,255,0.06)",
                    mixBlendMode: "screen",
                    pointerEvents: "none",
                    transition: "opacity 0.3s",
                  }}
                  className="hover:opacity-0"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "var(--text-muted)",
        }}
      >
        <span
          style={{
            fontSize: "0.65rem",
            fontFamily: "'SF Mono', monospace",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          style={{
            width: 18,
            height: 30,
            borderRadius: 9,
            border: "1px solid var(--border)",
            display: "flex",
            justifyContent: "center",
            paddingTop: 5,
          }}
        >
          <div
            style={{
              width: 3,
              height: 6,
              borderRadius: 2,
              background: "var(--blue)",
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
