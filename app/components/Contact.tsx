"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "hover:text-sky-400 hover:border-sky-400/40",
  },
  {
    label: "GitHub",
    href: "https://github.com/jerichoontalancpe",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    color: "hover:text-white hover:border-white/30",
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("jerichoontalancpe@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="blob w-[400px] h-[400px] bg-[#38bdf8] bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" style={{ opacity: 0.06 }} />

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-[#64748b] text-base leading-relaxed">
            Open to new opportunities, consulting engagements, or just a good conversation about cloud, tech, or design.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card-glow p-8 space-y-4"
        >
          {/* Email row */}
          <div className="flex items-center justify-between gap-3 bg-[#04070f]/70 rounded-xl px-4 py-3 border border-[#38bdf8]/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/10 border border-[#38bdf8]/20 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-[#38bdf8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-[#94a3b8] text-sm truncate">jerichoontalancpe@gmail.com</span>
            </div>
            <button
              onClick={copy}
              className="text-xs font-semibold text-[#38bdf8] hover:text-white transition-colors shrink-0 px-3 py-1 rounded-lg border border-[#38bdf8]/20 hover:bg-[#38bdf8]/10"
            >
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>

          <a
            href="mailto:jerichoontalancpe@gmail.com"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#818cf8] text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/20"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send me an Email
          </a>

          {/* Social links */}
          <div className="flex gap-3">
            {socials.map(({ label, href, icon, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-[#38bdf8]/12 text-[#64748b] text-sm font-medium transition-all hover:-translate-y-0.5 ${color}`}
              >
                {icon}
                {label}
              </a>
            ))}
          </div>

          <div className="flex justify-center gap-6 pt-2 text-[#64748b] text-xs flex-wrap border-t border-[#38bdf8]/8 pt-4">
            <span className="flex items-center gap-1.5">
              <span className="text-[#38bdf8]">📍</span> BGC Taguig, Philippines
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#38bdf8]">📞</span> 0970 139 0045
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
