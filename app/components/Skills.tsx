"use client";
import { motion } from "framer-motion";

const skillGroups = [
  {
    category: "Cloud & Infrastructure",
    icon: "☁️",
    color: "text-sky-400",
    bg: "from-sky-500/10 to-sky-600/5",
    border: "border-sky-500/20",
    skills: ["AWS Fundamentals", "Cloud Architecture", "Security Groups", "File Migration", "System Administration", "IT Infrastructure"],
  },
  {
    category: "Networking",
    icon: "🌐",
    color: "text-indigo-400",
    bg: "from-indigo-500/10 to-indigo-600/5",
    border: "border-indigo-500/20",
    skills: ["CCNA (Trained)", "Network Configuration", "IP Addressing", "Hardware Maintenance", "Troubleshooting"],
  },
  {
    category: "Pre-Sales & Business",
    icon: "💼",
    color: "text-emerald-400",
    bg: "from-emerald-500/10 to-emerald-600/5",
    border: "border-emerald-500/20",
    skills: ["BANTC Framework", "Solution Design", "Cost Estimation", "Client Presentations", "Technical Consultancy", "Proposal Writing"],
  },
  {
    category: "Development",
    icon: "💻",
    color: "text-violet-400",
    bg: "from-violet-500/10 to-violet-600/5",
    border: "border-violet-500/20",
    skills: ["JavaScript", "TypeScript", "React / Next.js", "Node.js", "HTML & CSS", "SQLite"],
  },
  {
    category: "Creative & Design",
    icon: "🎨",
    color: "text-pink-400",
    bg: "from-pink-500/10 to-pink-600/5",
    border: "border-pink-500/20",
    skills: ["Graphic Design", "Branding", "Infographics", "Print Layout", "Visual Content"],
  },
  {
    category: "Soft Skills",
    icon: "🧠",
    color: "text-amber-400",
    bg: "from-amber-500/10 to-amber-600/5",
    border: "border-amber-500/20",
    skills: ["Technical Writing", "Teaching & Mentorship", "Lean Six Sigma (Yellow Belt)", "Team Leadership", "Client Communication"],
  },
];

const certifications = [
  {
    name: "CCNA Training",
    org: "MNET IT Solutions Inc.",
    date: "Mar 2026",
    icon: "🌐",
    color: "text-sky-400",
  },
  {
    name: "Lean Six Sigma Yellow Belt",
    org: "6 Sigma Belt Guru Inc.",
    date: "Aug 2025",
    icon: "📊",
    color: "text-emerald-400",
  },
  {
    name: "Basic Occupational Health & Safety",
    org: "Serendipity Multi Purpose Cooperative",
    date: "Nov 2024",
    icon: "🛡️",
    color: "text-violet-400",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080d1a]/40 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            What I <span className="gradient-text">Bring</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gradient-to-r from-[#38bdf8] to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {skillGroups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`card-glow p-6 bg-gradient-to-br ${group.bg} border ${group.border}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{group.icon}</span>
                <h3 className={`font-semibold text-sm ${group.color}`}>{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-chip">{skill}</span>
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
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span>🏅</span> Certifications & Trainings
          </h3>
          <div className="grid md:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="card-glow p-5 group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl">{cert.icon}</div>
                  <div>
                    <p className={`font-semibold text-sm ${cert.color}`}>{cert.name}</p>
                    <p className="text-[#64748b] text-xs mt-1">{cert.org}</p>
                    <p className="text-[#38bdf8] text-xs mt-1 opacity-70">{cert.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
