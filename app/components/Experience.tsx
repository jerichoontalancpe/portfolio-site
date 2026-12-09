"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const experiences = [
  {
    role: "Pre-Sales Technical Engineer",
    company: "Stellar IT Consulting Services OPC",
    location: "BGC Taguig, City",
    period: "Jun 15, 2026 – Present",
    badge: "Current Role",
    color: "from-emerald-500/15 to-emerald-600/5",
    border: "border-emerald-500/25",
    dot: "bg-emerald-400",
    glow: "shadow-emerald-500/20",
    icon: "🏢",
    points: [
      "Analyze bidding documents and develop BANTC frameworks for enterprise proposals",
      "Design cloud architectures and prepare detailed cost estimates for client solutions",
      "Conduct solution scoping and provide technical consultancy across diverse industries",
      "Deliver technical presentations and demos to C-level stakeholders",
    ],
  },
  {
    role: "Pre-Sales Technical Engineer",
    company: "Sagesoft Solutions",
    location: "Philippines",
    period: "Jul 2025 – Jun 2026",
    badge: null,
    color: "from-sky-500/10 to-sky-600/5",
    border: "border-sky-500/15",
    dot: "bg-sky-400",
    glow: "shadow-sky-500/10",
    icon: "☁️",
    note: "Promoted from Technical Support Specialist",
    points: [
      "Analyzed bidding documents and developed BANTC frameworks",
      "Designed cloud architectures and prepared detailed cost estimates",
      "Conducted solution scoping and technical consultancy for clients",
      "Delivered technical presentations to stakeholders",
    ],
  },
  {
    role: "Technical Support Specialist",
    company: "Sagesoft Solutions",
    location: "Philippines",
    period: "Feb 2025 – Jul 2025",
    badge: null,
    color: "from-indigo-500/10 to-indigo-600/5",
    border: "border-indigo-500/15",
    dot: "bg-indigo-400",
    glow: "shadow-indigo-500/10",
    icon: "🔧",
    note: "Cloud & Internal IT Support",
    points: [
      "Delivered Level 1 support for AWS and cloud-based environments",
      "Configured security groups and handled file migrations",
      "Troubleshot hardware and software issues for internal teams",
      "Maintained IT infrastructure stability and performance",
    ],
  },
  {
    role: "Computer Engineering Instructor",
    company: "Pamantasan ng Lungsod ng San Pablo",
    location: "San Pablo, Laguna",
    period: "Sep 2024 – Mar 2026",
    badge: null,
    color: "from-violet-500/10 to-violet-600/5",
    border: "border-violet-500/15",
    dot: "bg-violet-400",
    glow: "shadow-violet-500/10",
    icon: "🎓",
    note: "Dept. Chair, BSCpE Major Courses (Sep 2024 – Feb 2025)",
    points: [
      "Taught networking, system administration, and hardware maintenance",
      "Delivered lectures, labs, and hands-on technical training to 100+ students",
      "Served as Department Chair for BSCpE Major Courses",
    ],
  },
];

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section id="experience" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080d1a]/60 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Work <span className="gradient-text">History</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gradient-to-r from-[#38bdf8] to-transparent" />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-4 bottom-4 w-px bg-gradient-to-b from-[#38bdf8]/60 via-[#818cf8]/40 to-transparent hidden md:block" />

          <div className="space-y-5">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="md:pl-16 relative"
              >
                {/* Timeline dot */}
                <div className={`absolute left-3.5 top-6 hidden md:flex items-center justify-center`}>
                  {i === 0 ? (
                    <div className="timeline-dot-active" />
                  ) : (
                    <div className={`w-3 h-3 rounded-full ${exp.dot} opacity-60`} />
                  )}
                </div>

                {/* Card */}
                <div
                  className={`card-glow p-0 overflow-hidden cursor-pointer bg-gradient-to-br ${exp.color} border ${exp.border} shadow-lg ${exp.glow}`}
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  {/* Header */}
                  <div className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-4">
                        <div className="text-2xl mt-0.5">{exp.icon}</div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-0.5">
                            <h3 className="font-bold text-white text-base md:text-lg">
                              {exp.role}
                            </h3>
                            {i === 0 && (
                              <span className="badge-current">Current Role</span>
                            )}
                          </div>
                          <p className="text-[#38bdf8] text-sm font-medium">{exp.company}</p>
                          <div className="flex items-center gap-3 mt-1 flex-wrap">
                            <span className="text-[#64748b] text-xs">📍 {exp.location}</span>
                            {exp.note && (
                              <span className="text-[#818cf8] text-xs">↑ {exp.note}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#64748b] bg-[#04070f]/60 px-3 py-1 rounded-full border border-[#38bdf8]/10 shrink-0">
                          {exp.period}
                        </span>
                        <motion.div
                          animate={{ rotate: expanded === i ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-[#64748b] shrink-0"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </motion.div>
                      </div>
                    </div>

                    {/* Bullet points with expand */}
                    {expanded === i && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-5 space-y-2 pl-10 border-t border-white/5 pt-4"
                      >
                        {exp.points.map((p, j) => (
                          <motion.li
                            key={j}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: j * 0.05 }}
                            className="text-[#94a3b8] text-sm flex gap-2"
                          >
                            <span className="text-[#38bdf8] mt-0.5 shrink-0">▸</span>
                            {p}
                          </motion.li>
                        ))}
                      </motion.ul>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
