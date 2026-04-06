"use client";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const highlights = [
  { icon: "☁️", label: "Cloud & Pre-Sales", desc: "AWS environments, solution design, BANTC frameworks" },
  { icon: "🖥️", label: "IT Infrastructure", desc: "System admin, networking, hardware maintenance" },
  { icon: "🎓", label: "Educator", desc: "CpE instructor at PLSP, 100+ students mentored" },
  { icon: "🎨", label: "Graphic Design", desc: "Visual content for academic organizations" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
        <p className="text-[#3b82f6] text-sm font-medium tracking-widest uppercase mb-2">About Me</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Who I Am</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="space-y-4 text-[#94a3b8] leading-relaxed"
        >
          <p>
            I&apos;m a Computer Engineering graduate from Pamantasan ng Lungsod ng San Pablo with a
            diverse background spanning cloud support, pre-sales engineering, and academic instruction.
          </p>
          <p>
            I bridge the gap between technical complexity and practical business solutions — whether
            that&apos;s designing cloud architectures, developing BANTC frameworks for bidding analysis,
            or teaching the next generation of engineers.
          </p>
          <p>
            Beyond tech, I bring a creative edge through graphic design and infographics, helping
            organizations communicate visually with impact.
          </p>
          <div className="flex flex-col gap-2 pt-4">
            <a href="mailto:jerichoontalancpe@gmail.com" className="text-[#3b82f6] hover:underline text-sm">
              ✉️ jerichoontalancpe@gmail.com
            </a>
            <span className="text-[#94a3b8] text-sm">📍 Valencia, Quezon City (Present)</span>
            <span className="text-[#94a3b8] text-sm">📍 Victoria, Laguna (Permanent)</span>
            <span className="text-[#94a3b8] text-sm">📞 0970 139 0045</span>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
          className="grid grid-cols-2 gap-4"
        >
          {highlights.map((h, i) => (
            <div key={i} className="card p-5">
              <div className="text-2xl mb-2">{h.icon}</div>
              <p className="font-semibold text-sm text-white mb-1">{h.label}</p>
              <p className="text-[#94a3b8] text-xs leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
