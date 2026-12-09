"use client";
import { motion } from "framer-motion";

const education = [
  {
    degree: "Master in Information Technology",
    school: "Laguna State Polytechnic University – San Pablo City Campus",
    location: "San Pablo City, Laguna",
    period: "In Progress",
    color: "from-emerald-500/15 to-emerald-600/5",
    border: "border-emerald-500/20",
    tags: ["MIT", "Information Technology"],
    note: "Currently Enrolled",
    badge: true,
  },
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Pamantasan ng Lungsod ng San Pablo",
    location: "San Pablo, Laguna",
    period: "2020 – 2024",
    color: "from-sky-500/15 to-sky-600/5",
    border: "border-sky-500/20",
    tags: ["BSCpE", "Computer Engineering"],
    note: "Graduated 2024",
    badge: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Education</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gradient-to-r from-[#38bdf8] to-transparent" />
        </motion.div>

        <div className="grid md:grid-cols-1 gap-5 max-w-3xl">
          {education.map((ed, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`card-glow p-6 bg-gradient-to-br ${ed.color} border ${ed.border}`}
            >
              <div className="flex items-start gap-5">
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-bold text-white text-base md:text-lg leading-snug">
                          {ed.degree}
                        </h3>
                        {ed.badge && (
                          <span className="badge-current">Current</span>
                        )}
                      </div>
                      <p className="text-[#38bdf8] text-sm font-medium mt-1">{ed.school}</p>
                      <p className="text-[#64748b] text-xs mt-0.5">{ed.location}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[#64748b] bg-[#04070f]/60 px-3 py-1 rounded-full border border-[#38bdf8]/10">
                        {ed.period}
                      </span>
                      {ed.note && (
                        <p className="text-[#34d399] text-xs mt-1.5">{ed.note}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {ed.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
