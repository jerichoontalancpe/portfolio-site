"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const jobs = [
  {
    role: "Pre-Sales Technical Engineer",
    company: "Stellar IT Consulting Services OPC",
    location: "BGC Taguig",
    period: "Jun 2026 – Present",
    current: true,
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
    note: "Dept. Chair, BSCpE Major Courses (Sep 2024 – Feb 2025)",
    points: [
      "Taught networking, system administration, and hardware maintenance",
      "Delivered lectures, labs, and hands-on training to 100+ students",
      "Served as Department Chair for BSCpE Major Courses",
    ],
  },
];

export default function Experience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-label">Experience</p>
          <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
            Work History
          </h2>
        </motion.div>

        {/* Two-column tab layout */}
        <div className="flex flex-col md:flex-row gap-0" style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden" }}>
          {/* Tab list */}
          <div
            className="flex md:flex-col overflow-x-auto md:overflow-x-visible shrink-0"
            style={{
              borderRight: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
              minWidth: 220,
              background: "var(--bg-2)",
            }}
          >
            {jobs.map((j, i) => (
              <button
                key={i}
                onClick={() => setOpen(i)}
                className="text-left px-5 py-4 text-sm transition-colors relative shrink-0"
                style={{
                  background: open === i ? "var(--bg-3)" : "transparent",
                  color: open === i ? "var(--text)" : "var(--text-muted)",
                  borderLeft: open === i ? "2px solid var(--blue)" : "2px solid transparent",
                  fontFamily: open === i ? undefined : undefined,
                  borderBottom: "1px solid var(--border-soft)",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  if (open !== i) (e.currentTarget as HTMLButtonElement).style.color = "var(--text-soft)";
                }}
                onMouseLeave={(e) => {
                  if (open !== i) (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)";
                }}
              >
                <span className="block font-medium leading-snug">{j.company}</span>
                <span
                  className="block mt-0.5"
                  style={{
                    fontSize: "0.7rem",
                    fontFamily: "'SF Mono', monospace",
                    color: open === i ? "var(--blue)" : "var(--text-muted)",
                    opacity: 0.8,
                  }}
                >
                  {j.period}
                </span>
              </button>
            ))}
          </div>

          {/* Panel */}
          <div className="flex-1 p-8" style={{ background: "var(--bg-2)", minHeight: 280 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" as const }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: "var(--text)" }}>
                      {jobs[open].role}
                      {jobs[open].current && (
                        <span
                          className="ml-2 text-xs px-2 py-0.5 rounded-full align-middle"
                          style={{
                            background: "rgba(63,185,80,0.12)",
                            color: "var(--green)",
                            border: "1px solid rgba(63,185,80,0.3)",
                            fontFamily: "'SF Mono', monospace",
                          }}
                        >
                          Current
                        </span>
                      )}
                    </h3>
                    <p className="text-sm mt-0.5" style={{ color: "var(--blue)" }}>
                      {jobs[open].company}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontFamily: "'SF Mono', monospace",
                      color: "var(--text-muted)",
                    }}
                  >
                    {jobs[open].location}
                  </span>
                </div>

                {jobs[open].note && (
                  <p
                    className="text-xs mt-1 mb-5"
                    style={{ color: "var(--text-muted)", fontStyle: "italic" }}
                  >
                    {jobs[open].note}
                  </p>
                )}

                <ul className="bullet-list mt-5">
                  {jobs[open].points.map((p, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
