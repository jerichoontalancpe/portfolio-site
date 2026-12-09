"use client";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";

const roles = [
  "Pre-Sales Technical Engineer",
  "Cloud Solutions Specialist",
  "Computer Engineer",
  "IT Infrastructure Expert",
  "Educator & Mentor",
];

const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "100+", label: "Students Mentored" },
  { value: "16", label: "Lake Stations Mapped" },
  { value: "2", label: "Deployed Platforms" },
];

function TypeWriter() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "waiting" | "erasing">("typing");

  useEffect(() => {
    const current = roles[roleIdx];
    if (phase === "typing") {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), 55);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("waiting"), 2000);
        return () => clearTimeout(t);
      }
    } else if (phase === "waiting") {
      const t = setTimeout(() => setPhase("erasing"), 0);
      return () => clearTimeout(t);
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 25);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % roles.length);
        setPhase("typing");
      }
    }
  }, [text, phase, roleIdx]);

  return (
    <span className="text-[#38bdf8]">
      {text}
      <span className="inline-block w-0.5 h-6 ml-0.5 bg-[#38bdf8] animate-pulse align-middle" />
    </span>
  );
}

// Particle canvas for subtle background animation
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const W = (canvas.width = window.innerWidth);
    const H = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56,189,248,${p.alpha})`;
        ctx.fill();
      });
      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(56,189,248,${0.06 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg" />
      <ParticleField />

      {/* Gradient orbs */}
      <div className="blob orb-1 w-[500px] h-[500px] bg-[#38bdf8] top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2" />
      <div className="blob orb-2 w-[400px] h-[400px] bg-[#818cf8] top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2" />
      <div className="blob orb-3 w-[300px] h-[300px] bg-[#34d399] bottom-1/4 left-1/2 -translate-x-1/2" style={{ opacity: 0.07 }} />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">

          {/* Profile image with ring animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            className="shrink-0 relative"
          >
            {/* Spinning gradient ring */}
            <div className="relative w-52 h-52 md:w-64 md:h-64">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, #38bdf8, #818cf8, #34d399, #38bdf8)",
                  animation: "spin 6s linear infinite",
                  padding: "2px",
                  borderRadius: "50%",
                }}
              />
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              <div className="absolute inset-[3px] rounded-full bg-[#04070f]" />
              <div className="absolute inset-[6px] rounded-full overflow-hidden">
                <Image
                  src="/profile.jpg"
                  alt="Jericho Ontalan"
                  width={256}
                  height={256}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              {/* Status badge */}
              <div className="absolute -bottom-1 -right-1 badge-current text-xs px-3 py-1.5 shadow-lg">
                Available
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div className="text-center md:text-left flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 justify-center md:justify-start mb-4"
            >
              <span className="text-xs text-[#64748b] tracking-widest uppercase">
                📍 BGC Taguig, Philippines
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none mb-3"
            >
              Jericho{" "}
              <span className="gradient-text">Ontalan</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl md:text-2xl text-[#94a3b8] mb-6 h-9 flex items-center justify-center md:justify-start"
            >
              <TypeWriter />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="text-[#64748b] max-w-xl mb-8 leading-relaxed text-sm md:text-base"
            >
              Computer Engineering graduate bridging technical complexity and business impact —
              from cloud architectures and pre-sales consultancy to IT infrastructure and
              creative design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-3 justify-center md:justify-start mb-10"
            >
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 hover:-translate-y-0.5 transition-all"
              >
                View Projects
              </a>
              <a
                href="/Ontalan-Jericho-CV-2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-[#0d1526] border border-[#38bdf8]/30 text-[#38bdf8] font-semibold text-sm hover:bg-[#38bdf8]/8 hover:border-[#38bdf8]/60 transition-all flex items-center gap-2 hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                Download CV
              </a>
              <a
                href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-[#0d1526] border border-[#38bdf8]/15 text-[#64748b] font-semibold text-sm hover:text-[#38bdf8] hover:border-[#38bdf8]/40 transition-all flex items-center gap-2 hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-xl"
            >
              {stats.map(({ value, label }, i) => (
                <div key={i} className="text-center md:text-left">
                  <div className="text-2xl font-bold gradient-text">{value}</div>
                  <div className="text-xs text-[#64748b] mt-0.5">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#64748b]"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-5 h-8 rounded-full border border-[#38bdf8]/30 flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-[#38bdf8]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
