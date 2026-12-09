"use client";
import { motion } from "framer-motion";

const education = [
  {
    degree: "Master in Information Technology",
    school: "Laguna State Polytechnic University – San Pablo City Campus",
    location: "San Pablo City, Laguna",
    period: "In Progress",
    status: "Currently Enrolled",
    current: true,
  },
  {
    degree: "Bachelor of Science in Computer Engineering",
    school: "Pamantasan ng Lungsod ng San Pablo",
    location: "San Pablo, Laguna",
    period: "2020 – 2024",
    status: "Graduated 2024",
    current: false,
  },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-label">Education</p>
          <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
            Academic Background
          </h2>
        </motion.div>

        <div className="flex flex-col gap-4 max-w-2xl">
          {education.map((ed, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="card p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="text-base font-semibold" style={{ color: "var(--text)" }}>
                      {ed.degree}
                    </h3>
                    {ed.current && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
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
                  </div>
                  <p className="text-sm" style={{ color: "var(--blue)" }}>{ed.school}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                    {ed.location}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className="text-xs block"
                    style={{ fontFamily: "'SF Mono', monospace", color: "var(--text-muted)" }}
                  >
                    {ed.period}
                  </span>
                  <span
                    className="text-xs"
                    style={{ color: ed.current ? "var(--green)" : "var(--text-muted)" }}
                  >
                    {ed.status}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
