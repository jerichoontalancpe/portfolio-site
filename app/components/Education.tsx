"use client";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#3b82f6] text-sm font-medium tracking-widest uppercase mb-2">Education</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Academic Background</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="card p-8"
      >
        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="text-5xl shrink-0">🎓</div>
          <div className="flex-1">
            <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
              <div>
                <h3 className="text-xl font-bold mb-1">Bachelor of Science in Computer Engineering</h3>
                <p className="text-[#3b82f6] font-medium">Pamantasan ng Lungsod ng San Pablo</p>
              </div>
              <span className="text-[#94a3b8] text-sm bg-[#0a0f1e] px-3 py-1 rounded-full shrink-0">2020 – 2024</span>
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed mb-4">
              Completed a four-year program covering computer hardware, networking, system administration,
              embedded systems, and software development. Gained hands-on experience through laboratory
              work and real-world technical projects.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Computer Networks", "System Administration", "Embedded Systems", "Hardware Maintenance", "Software Engineering", "IT Infrastructure"].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-[#3b82f6]/10 text-[#3b82f6] rounded-full text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
