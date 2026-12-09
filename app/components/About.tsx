"use client";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: "☁️",
    label: "Cloud & Pre-Sales",
    desc: "AWS environments, solution design, BANTC frameworks, cost estimation",
    color: "from-sky-500/20 to-sky-600/5",
    border: "border-sky-500/20",
    accent: "#38bdf8",
  },
  {
    icon: "🖥️",
    label: "IT Infrastructure",
    desc: "System admin, networking, hardware maintenance & cloud support",
    color: "from-indigo-500/20 to-indigo-600/5",
    border: "border-indigo-500/20",
    accent: "#818cf8",
  },
  {
    icon: "🎓",
    label: "Educator",
    desc: "CpE instructor at PLSP — 100+ students, networking & system labs",
    color: "from-emerald-500/20 to-emerald-600/5",
    border: "border-emerald-500/20",
    accent: "#34d399",
  },
  {
    icon: "🎨",
    label: "Graphic Design",
    desc: "Visual branding, infographics & print content for organizations",
    color: "from-pink-500/20 to-pink-600/5",
    border: "border-pink-500/20",
    accent: "#f472b6",
  },
];

const info = [
  { icon: "✉️", label: "jerichoontalancpe@gmail.com", href: "mailto:jerichoontalancpe@gmail.com" },
  { icon: "📍", label: "BGC Taguig (Work) · Victoria, Laguna (Permanent)" },
  { icon: "📞", label: "0970 139 0045" },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gradient-to-r from-[#38bdf8] to-transparent" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-5"
          >
            <p className="text-[#94a3b8] leading-relaxed text-base">
              I&apos;m a <span className="text-white font-medium">Computer Engineering graduate</span> from
              Pamantasan ng Lungsod ng San Pablo with a diverse background spanning cloud support,
              pre-sales engineering, and academic instruction.
            </p>
            <p className="text-[#94a3b8] leading-relaxed text-base">
              Currently a <span className="text-[#38bdf8] font-medium">Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC</span> in BGC Taguig — I bridge the gap between technical complexity and practical business value: designing cloud architectures, developing BANTC frameworks, and scoping enterprise solutions for clients.
            </p>
            <p className="text-[#94a3b8] leading-relaxed text-base">
              Beyond the enterprise world, I bring a creative edge through graphic design and built
              real-world platforms — from academic repositories to environmental monitoring portals.
            </p>

            {/* Contact info */}
            <div className="pt-4 space-y-2.5 border-t border-[#38bdf8]/10">
              {info.map(({ icon, label, href }, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-[#64748b]">
                  <span>{icon}</span>
                  {href ? (
                    <a href={href} className="text-[#38bdf8] hover:underline underline-offset-2 transition-colors">
                      {label}
                    </a>
                  ) : (
                    <span>{label}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 grid grid-cols-2 gap-3"
          >
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                className={`card-glow p-5 bg-gradient-to-br ${h.color} ${h.border} border`}
              >
                <div className="text-2xl mb-3">{h.icon}</div>
                <p className="font-semibold text-sm text-white mb-1.5">{h.label}</p>
                <p className="text-[#64748b] text-xs leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
