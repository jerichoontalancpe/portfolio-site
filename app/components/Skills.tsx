"use client";
import { motion } from "framer-motion";

const groups = [
  {
    label: "Cloud & Infrastructure",
    skills: ["AWS Fundamentals", "Cloud Architecture", "Security Groups", "File Migration", "System Administration", "IT Infrastructure"],
  },
  {
    label: "Networking",
    skills: ["CCNA (Trained)", "Network Configuration", "IP Addressing", "Hardware Maintenance", "Troubleshooting"],
  },
  {
    label: "Pre-Sales & Business",
    skills: ["BANTC Framework", "Solution Design", "Cost Estimation", "Client Presentations", "Technical Consultancy", "Proposal Writing"],
  },
  {
    label: "Development",
    skills: ["JavaScript", "TypeScript", "React / Next.js", "Node.js", "HTML & CSS", "SQLite"],
  },
  {
    label: "Creative & Design",
    skills: ["Graphic Design", "Branding", "Infographics", "Print Layout", "Visual Content"],
  },
  {
    label: "Soft Skills",
    skills: ["Technical Writing", "Teaching & Mentorship", "Lean Six Sigma (Yellow Belt)", "Team Leadership", "Client Communication"],
  },
];

const certs = [
  { name: "CCNA Training", org: "MNET IT Solutions Inc.", date: "Mar 2026" },
  { name: "Lean Six Sigma Yellow Belt", org: "6 Sigma Belt Guru Inc.", date: "Aug 2025" },
  { name: "Basic Occupational Health & Safety", org: "Serendipity Multi Purpose Cooperative", date: "Nov 2024" },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-label">Skills</p>
          <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
            What I Bring
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {groups.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="card p-5"
            >
              <p
                className="text-xs font-semibold mb-3 uppercase tracking-wider"
                style={{ fontFamily: "'SF Mono', monospace", color: "var(--blue)" }}
              >
                {g.label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {g.skills.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-xs uppercase tracking-wider mb-5"
            style={{ fontFamily: "'SF Mono', monospace", color: "var(--text-muted)" }}
          >
            Certifications & Trainings
          </p>
          <div
            className="rounded-lg overflow-hidden"
            style={{ border: "1px solid var(--border)" }}
          >
            {certs.map((c, i) => (
              <div
                key={c.name}
                className="flex items-center justify-between gap-4 px-5 py-4"
                style={{
                  borderTop: i > 0 ? "1px solid var(--border-soft)" : "none",
                  background: "var(--bg-2)",
                }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{c.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{c.org}</p>
                </div>
                <span
                  className="text-xs shrink-0"
                  style={{ fontFamily: "'SF Mono', monospace", color: "var(--text-muted)" }}
                >
                  {c.date}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
