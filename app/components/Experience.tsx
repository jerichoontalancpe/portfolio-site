"use client";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Pre-Sales Technical Engineer",
    company: "Sagesoft Solutions",
    period: "Jul 2025 – Present",
    badge: "Current Role",
    note: "Transitioned from Technical Support",
    points: [
      "Analyzed bidding documents and developed BANTC frameworks",
      "Designed cloud architectures and prepared detailed cost estimates",
      "Conducted solution scoping and technical consultancy for clients",
      "Delivered technical presentations to stakeholders",
    ],
  },
  {
    role: "Technical Support Specialist (Cloud & Internal IT Support)",
    company: "Sagesoft Solutions",
    period: "Feb 2025 – Jul 2025",
    badge: null,
    note: null,
    points: [
      "Delivered Level 1 support for AWS and cloud-based environments",
      "Configured security groups and handled file migrations",
      "Troubleshot hardware and software issues",
      "Maintained IT infrastructure stability and performance",
    ],
  },
  {
    role: "Computer Engineering Instructor",
    company: "Pamantasan ng Lungsod ng San Pablo",
    period: "Sep 2024 – Mar 2026",
    badge: null,
    note: null,
    points: [
      "Taught networking, system administration, and hardware maintenance",
      "Delivered lectures, labs, and hands-on technical training",
      "Served as Department Chair for BSCpE Major Courses (Sep 2024 – Feb 2025)",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#111827]/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#3b82f6] text-sm font-medium tracking-widest uppercase mb-2">Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Work History</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-[#3b82f6] to-[#8b5cf6] hidden md:block" />
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="md:pl-12 relative"
              >
                <div className="absolute left-2 top-6 w-4 h-4 rounded-full bg-[#3b82f6] border-2 border-[#0a0f1e] hidden md:block" />
                <div className="card p-6">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-semibold text-lg">{exp.role}</h3>
                        {exp.badge && (
                          <span className="text-xs px-2 py-0.5 bg-[#3b82f6]/20 text-[#3b82f6] rounded-full">{exp.badge}</span>
                        )}
                      </div>
                      <p className="text-[#3b82f6] text-sm">{exp.company}</p>
                      {exp.note && (
                        <p className="text-[#8b5cf6] text-xs mt-0.5">↑ {exp.note}</p>
                      )}
                    </div>
                    <span className="text-[#94a3b8] text-sm bg-[#0a0f1e] px-3 py-1 rounded-full shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {exp.points.map((p, j) => (
                      <li key={j} className="text-[#94a3b8] text-sm flex gap-2">
                        <span className="text-[#3b82f6] mt-1 shrink-0">▸</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
