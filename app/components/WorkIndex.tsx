"use client";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "./ProjectDrawer";

const experience = [
  {
    role: "Pre-Sales Technical Engineer",
    company: "Stellar IT Consulting Services OPC",
    period: "Jun 2026 – Present",
    location: "BGC Taguig",
  },
  {
    role: "Pre-Sales Technical Engineer",
    company: "Sagesoft Solutions",
    period: "Jul 2025 – Jun 2026",
    location: "Philippines",
  },
  {
    role: "Technical Support Specialist",
    company: "Sagesoft Solutions",
    period: "Feb 2025 – Jul 2025",
    location: "Philippines",
  },
  {
    role: "CpE Instructor",
    company: "Pamantasan ng Lungsod ng San Pablo",
    period: "Sep 2024 – Mar 2026",
    location: "San Pablo, Laguna",
  },
];

const education = [
  {
    degree: "Master in Information Technology",
    school: "Laguna State Polytechnic University – San Pablo City Campus",
    period: "In Progress",
    note: "Currently Enrolled",
  },
  {
    degree: "BS Computer Engineering",
    school: "Pamantasan ng Lungsod ng San Pablo",
    period: "2020 – 2024",
    note: "Graduated",
  },
];

export default function WorkIndex({
  open,
  onClose,
  projects,
  onOpenProject,
}: {
  open: boolean;
  onClose: () => void;
  projects: Project[];
  onOpenProject: (p: Project) => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="index-panel"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.22, ease: "easeOut" as const }}
        >
          <div className="max-w-3xl mx-auto px-8 py-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-12">
              <div>
                <h1 className="text-2xl font-semibold" style={{ color: "#1a1a1a" }}>
                  Jericho Ontalan
                </h1>
                <p className="text-sm mt-1" style={{ color: "#a0a0a0" }}>
                  Pre-Sales Technical Engineer · Computer Engineer · Designer
                </p>
              </div>
              <button
                onClick={onClose}
                className="flex items-center gap-2 text-sm px-4 py-2 rounded-sm border transition-colors"
                style={{ borderColor: "#e5e5e5", color: "#3a3a3a" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a";
                  (e.currentTarget as HTMLButtonElement).style.color = "white";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#1a1a1a";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  (e.currentTarget as HTMLButtonElement).style.color = "#3a3a3a";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#e5e5e5";
                }}
              >
                Back to Desk
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Projects */}
            <section className="mb-14">
              <p
                className="text-xs mb-5 tracking-widest uppercase"
                style={{ fontFamily: "'SF Mono', monospace", color: "#a0a0a0" }}
              >
                Projects
              </p>
              <div
                className="rounded-sm overflow-hidden"
                style={{ border: "1px solid #e5e5e5" }}
              >
                {projects.map((p, i) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer transition-colors"
                    style={{
                      borderTop: i > 0 ? "1px solid #e5e5e5" : "none",
                      background: "white",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLDivElement).style.background = "#fafafa")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLDivElement).style.background = "white")
                    }
                    onClick={() => { onOpenProject(p); onClose(); }}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium" style={{ color: "#1a1a1a" }}>
                        {p.title}
                      </p>
                      <p className="text-xs mt-0.5 truncate" style={{ color: "#a0a0a0" }}>
                        {p.role}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className="text-xs"
                        style={{ fontFamily: "'SF Mono', monospace", color: "#c0c0c0" }}
                      >
                        {p.year}
                      </span>
                      <div className="flex flex-wrap gap-1.5 max-w-[180px] justify-end">
                        {p.tags.slice(0, 2).map((t) => (
                          <span key={t} className="chip">{t}</span>
                        ))}
                      </div>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: "#c0c0c0" }}>
                        <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="mb-14">
              <p
                className="text-xs mb-5 tracking-widest uppercase"
                style={{ fontFamily: "'SF Mono', monospace", color: "#a0a0a0" }}
              >
                Experience
              </p>
              <div
                className="rounded-sm overflow-hidden"
                style={{ border: "1px solid #e5e5e5" }}
              >
                {experience.map((e, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-4 px-5 py-4"
                    style={{ borderTop: i > 0 ? "1px solid #e5e5e5" : "none" }}
                  >
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#1a1a1a" }}>
                        {e.role}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "#a0a0a0" }}>
                        {e.company} · {e.location}
                      </p>
                    </div>
                    <span
                      className="text-xs shrink-0"
                      style={{ fontFamily: "'SF Mono', monospace", color: "#c0c0c0" }}
                    >
                      {e.period}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="mb-14">
              <p
                className="text-xs mb-5 tracking-widest uppercase"
                style={{ fontFamily: "'SF Mono', monospace", color: "#a0a0a0" }}
              >
                Education
              </p>
              <div
                className="rounded-sm overflow-hidden"
                style={{ border: "1px solid #e5e5e5" }}
              >
                {education.map((ed, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-4 px-5 py-4"
                    style={{ borderTop: i > 0 ? "1px solid #e5e5e5" : "none" }}
                  >
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#1a1a1a" }}>
                        {ed.degree}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "#a0a0a0" }}>
                        {ed.school}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className="text-xs block"
                        style={{ fontFamily: "'SF Mono', monospace", color: "#c0c0c0" }}
                      >
                        {ed.period}
                      </span>
                      <span className="text-xs" style={{ color: "#a0a0a0" }}>{ed.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact */}
            <section>
              <p
                className="text-xs mb-5 tracking-widest uppercase"
                style={{ fontFamily: "'SF Mono', monospace", color: "#a0a0a0" }}
              >
                Contact
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:jerichoontalancpe@gmail.com"
                  className="text-sm px-4 py-2 rounded-sm border transition-colors"
                  style={{ borderColor: "#e5e5e5", color: "#1a1a1a", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#1a1a1a";
                    (e.currentTarget as HTMLAnchorElement).style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "white";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a";
                  }}
                >
                  jerichoontalancpe@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-sm border transition-colors"
                  style={{ borderColor: "#e5e5e5", color: "#1a1a1a", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#1a1a1a";
                    (e.currentTarget as HTMLAnchorElement).style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "white";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a";
                  }}
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/jerichoontalancpe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-sm border transition-colors"
                  style={{ borderColor: "#e5e5e5", color: "#1a1a1a", textDecoration: "none" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "#1a1a1a";
                    (e.currentTarget as HTMLAnchorElement).style.color = "white";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "white";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a";
                  }}
                >
                  GitHub
                </a>
              </div>
            </section>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
