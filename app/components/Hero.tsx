"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const roles = [
  "Pre-Sales Technical Engineer",
  "Cloud Solutions Specialist",
  "Computer Engineer",
  "IT Infrastructure Expert",
  "Educator & Mentor",
];

function TypeWriter() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "erasing">("typing");

  useEffect(() => {
    const current = roles[roleIdx];
    if (phase === "typing") {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("hold"), 1800);
        return () => clearTimeout(t);
      }
    } else if (phase === "hold") {
      const t = setTimeout(() => setPhase("erasing"), 0);
      return () => clearTimeout(t);
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 28);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setPhase("typing");
      }
    }
  }, [text, phase, roleIdx]);

  return (
    <span>
      {text}
      <span
        className="inline-block w-[2px] h-[0.9em] ml-[2px] align-middle animate-pulse"
        style={{ background: "var(--green)" }}
      />
    </span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-20 max-w-5xl mx-auto">
      {/* Subtle blob */}
      <div
        className="blob w-[500px] h-[500px] top-1/4 right-0"
        style={{ background: "var(--green)" }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-3xl"
      >
        {/* Hi there */}
        <motion.p
          variants={item}
          className="mono text-green mb-5 text-base md:text-lg"
          style={{ color: "var(--green)" }}
        >
          Hi, my name is
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-bold mb-3 leading-none"
          style={{ color: "var(--slate-lighter)" }}
        >
          Jericho Ontalan.
        </motion.h1>

        {/* Typewriter role */}
        <motion.h2
          variants={item}
          className="text-4xl md:text-6xl font-bold mb-6"
          style={{ color: "var(--slate)", lineHeight: 1.1 }}
        >
          <TypeWriter />
        </motion.h2>

        {/* Bio */}
        <motion.p
          variants={item}
          className="text-base md:text-lg mb-10 max-w-xl leading-relaxed"
          style={{ color: "var(--slate)" }}
        >
          Computer Engineering graduate and current{" "}
          <span style={{ color: "var(--green)" }}>Pre-Sales Technical Engineer</span> at{" "}
          <span style={{ color: "var(--slate-lighter)" }}>Stellar IT Consulting Services OPC</span>{" "}
          in BGC Taguig, City. I bridge technical complexity and business impact — designing cloud
          architectures, developing enterprise solutions, and mentoring the next generation of engineers.
        </motion.p>

        {/* CTA row */}
        <motion.div variants={item} className="flex flex-wrap gap-4">
          <a href="#projects" className="btn-outline">
            View My Work
          </a>
          <a
            href="/Ontalan-Jericho-CV-2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Download CV
          </a>
        </motion.div>

        {/* Location */}
        <motion.p
          variants={item}
          className="mt-8 mono text-xs"
          style={{ color: "var(--slate)" }}
        >
          BGC Taguig, City &nbsp;·&nbsp; Victoria, Laguna, PH
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "var(--slate)" }}
      >
        <span className="mono text-[10px] tracking-widest uppercase" style={{ color: "var(--green)" }}>scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border flex justify-center pt-1.5"
          style={{ borderColor: "rgba(100,255,218,0.4)" }}
        >
          <div className="w-1 h-2 rounded-full" style={{ background: "var(--green)" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
