"use client";
import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Cloud & Infrastructure",
    skills: ["AWS Fundamentals", "Cloud Architecture", "Security Groups", "File Migration", "System Administration"],
  },
  {
    category: "Networking",
    skills: ["CCNA (Trained)", "Network Configuration", "IT Infrastructure", "Hardware Maintenance"],
  },
  {
    category: "Pre-Sales & Business",
    skills: ["BANTC Framework", "Solution Design", "Cost Estimation", "Client Presentations", "Technical Consultancy"],
  },
  {
    category: "Creative & Communication",
    skills: ["Graphic Design", "Infographics", "Technical Writing", "Academic Instruction", "Lean Six Sigma (Yellow Belt)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#3b82f6] text-sm font-medium tracking-widest uppercase mb-2">Skills</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-12">What I Bring</h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {skillGroups.map((group, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card p-6"
          >
            <h3 className="font-semibold text-[#3b82f6] mb-4">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-[#0a0f1e] border border-[#3b82f6]/20 rounded-full text-sm text-[#94a3b8] hover:border-[#3b82f6]/60 hover:text-white transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-10"
      >
        <h3 className="font-semibold text-lg mb-4">Certifications & Trainings</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { name: "CCNA Training", org: "MNET IT Solutions Inc.", date: "Mar 2026" },
            { name: "Lean Six Sigma Yellow Belt", org: "6 Sigma Belt Guru Inc.", date: "Aug 2025" },
            { name: "Basic Occupational Health & Safety", org: "Serendipity Multi Purpose Cooperative", date: "Nov 2024" },
          ].map((cert, i) => (
            <div key={i} className="card p-4">
              <div className="text-[#3b82f6] text-2xl mb-2">🏅</div>
              <p className="font-medium text-sm">{cert.name}</p>
              <p className="text-[#94a3b8] text-xs mt-1">{cert.org}</p>
              <p className="text-[#94a3b8] text-xs">{cert.date}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
