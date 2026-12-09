"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { Project } from "./ProjectDrawer";

/* ─── data ────────────────────────────────────────────────────── */
const experience = [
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
    status: "Graduated",
    current: false,
  },
];

const skillGroups = [
  { label: "Cloud & Infrastructure", skills: ["AWS Fundamentals", "Cloud Architecture", "Security Groups", "File Migration", "System Administration", "IT Infrastructure"] },
  { label: "Networking",             skills: ["CCNA (Trained)", "Network Configuration", "IP Addressing", "Hardware Maintenance", "Troubleshooting"] },
  { label: "Pre-Sales & Business",   skills: ["BANTC Framework", "Solution Design", "Cost Estimation", "Client Presentations", "Technical Consultancy", "Proposal Writing"] },
  { label: "Development",            skills: ["JavaScript", "TypeScript", "React / Next.js", "Node.js", "HTML & CSS", "SQLite"] },
  { label: "Creative & Design",      skills: ["Graphic Design", "Branding", "Infographics", "Print Layout", "Visual Content"] },
  { label: "Soft Skills",            skills: ["Technical Writing", "Teaching & Mentorship", "Lean Six Sigma (Yellow Belt)", "Team Leadership", "Client Communication"] },
];

const certs = [
  { name: "CCNA Training",                       org: "MNET IT Solutions Inc.",                   date: "Mar 2026" },
  { name: "Lean Six Sigma Yellow Belt",           org: "6 Sigma Belt Guru Inc.",                   date: "Aug 2025" },
  { name: "Basic Occupational Health & Safety",   org: "Serendipity Multi Purpose Cooperative",    date: "Nov 2024" },
];

const designs = [
  { src: "/graphics1.jpg",     label: "Social Media Graphics",    category: "Digital"   },
  { src: "/graphics2.png",     label: "Lanyard & Branding",       category: "Print"     },
  { src: "/kare-1.png",        label: "Kare Gradient – Logo",     category: "Branding"  },
  { src: "/kare-2.png",        label: "Kare Gradient – Variant 2",category: "Branding"  },
  { src: "/kare-3.png",        label: "Kare Gradient – Variant 3",category: "Branding"  },
  { src: "/kare-4.png",        label: "Kare Gradient – Variant 4",category: "Branding"  },
  { src: "/brochure-1.jpg",    label: "Brochure Design – Front",  category: "Print"     },
  { src: "/brochure-2.jpg",    label: "Brochure Design – Back",   category: "Print"     },
  { src: "/jacket-design.png", label: "Jacket Design",            category: "Print"     },
];

const designFilters = ["All", "Digital", "Print", "Branding"];

const navSections = [
  { id: "wi-about",      label: "About"      },
  { id: "wi-experience", label: "Experience" },
  { id: "wi-education",  label: "Education"  },
  { id: "wi-skills",     label: "Skills"     },
  { id: "wi-projects",   label: "Projects"   },
  { id: "wi-design",     label: "Design"     },
  { id: "wi-contact",    label: "Contact"    },
];

/* ─── small helpers ──────────────────────────────────────────── */
function Chip({ label }: { label: string }) {
  return <span className="wi-chip">{label}</span>;
}

function SectionReveal({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" as const }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Experience tab panel ───────────────────────────────────── */
function ExperiencePanel() {
  const [active, setActive] = useState(0);
  return (
    <div
      className="wi-card overflow-hidden"
      style={{ display: "flex", flexDirection: "column" }}
    >
      {/* Tab row */}
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          borderBottom: "1px solid var(--border-soft)",
        }}
      >
        {experience.map((j, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              padding: "14px 20px",
              fontSize: "0.8rem",
              fontFamily: "Inter, sans-serif",
              whiteSpace: "nowrap",
              color: active === i ? "var(--text)" : "var(--text-muted)",
              background: active === i ? "var(--bg-3)" : "transparent",
              borderBottom: active === i ? "2px solid var(--blue)" : "2px solid transparent",
              cursor: "pointer",
              border: "none",
              borderBottomWidth: 2,
              borderBottomStyle: "solid",
              transition: "color 0.15s, background 0.15s, border-color 0.15s",
            }}
            onMouseEnter={(e) => {
              if (active !== i) (e.currentTarget as HTMLButtonElement).style.color = "var(--text-soft)";
            }}
            onMouseLeave={(e) => {
              if (active !== i) (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)";
            }}
          >
            <span style={{ display: "block", fontWeight: 500 }}>{j.company.split(" ").slice(0, 2).join(" ")}</span>
            <span style={{ display: "block", fontSize: "0.68rem", fontFamily: "'SF Mono', monospace", opacity: 0.65, marginTop: 1 }}>{j.period}</span>
          </button>
        ))}
      </div>

      {/* Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -6 }}
          transition={{ duration: 0.2, ease: "easeOut" as const }}
          style={{ padding: "2rem 2rem 2.5rem" }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", marginBottom: "0.25rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "var(--text)" }}>
                  {experience[active].role}
                </h3>
                {experience[active].current && (
                  <span style={{ fontSize: "0.68rem", padding: "2px 8px", borderRadius: 20, background: "rgba(63,185,80,0.12)", color: "var(--green)", border: "1px solid rgba(63,185,80,0.28)", fontFamily: "'SF Mono', monospace" }}>
                    Current
                  </span>
                )}
              </div>
              <p style={{ fontSize: "0.875rem", color: "var(--blue)", marginTop: 2 }}>{experience[active].company}</p>
            </div>
            <span style={{ fontSize: "0.75rem", fontFamily: "'SF Mono', monospace", color: "var(--text-muted)" }}>
              {experience[active].location}
            </span>
          </div>
          {experience[active].note && (
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontStyle: "italic", marginTop: 4, marginBottom: 16 }}>
              {experience[active].note}
            </p>
          )}
          <ul className="wi-bullets" style={{ marginTop: 20 }}>
            {experience[active].points.map((p, i) => (
              <motion.li key={i} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.055 }}>
                {p}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── Design gallery ─────────────────────────────────────────── */
function DesignGallery() {
  const [filter, setFilter] = useState("All");
  const [lb, setLb] = useState<typeof designs[0] | null>(null);
  const visible = filter === "All" ? designs : designs.filter((d) => d.category === filter);
  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {designFilters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontSize: "0.72rem",
              fontFamily: "'SF Mono', monospace",
              padding: "4px 14px",
              borderRadius: 3,
              cursor: "pointer",
              transition: "all 0.15s",
              background: filter === f ? "rgba(88,166,255,0.12)" : "transparent",
              color: filter === f ? "var(--blue)" : "var(--text-muted)",
              border: filter === f ? "1px solid rgba(88,166,255,0.3)" : "1px solid var(--border-dark)",
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {visible.map((d, i) => (
          <motion.button
            key={d.src}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            onClick={() => setLb(d)}
            className="wi-card overflow-hidden group"
            style={{ textAlign: "left", cursor: "pointer" }}
          >
            <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden" }}>
              <Image src={d.src} alt={d.label} fill className="object-cover" sizes="260px"
                style={{ transition: "transform 0.5s ease" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,17,23,0.7) 0%, transparent 60%)", opacity: 0, transition: "opacity 0.2s" }}
                className="group-hover:opacity-100" />
            </div>
            <div style={{ padding: "10px 14px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--text-soft)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.label}</p>
              <span className="wi-chip" style={{ marginLeft: 8, flexShrink: 0 }}>{d.category}</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 400, background: "rgba(13,17,23,0.94)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
            onClick={() => setLb(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="wi-card overflow-hidden"
              style={{ maxWidth: 820, width: "100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={lb.src} alt={lb.label} width={1200} height={800} style={{ width: "100%", height: "auto", maxHeight: "72vh", objectFit: "contain" }} />
              <div style={{ padding: "12px 18px", borderTop: "1px solid var(--border-dark)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text)" }}>{lb.label}</p>
                <button onClick={() => setLb(null)} style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M1 1l12 12M13 1L1 13" /></svg>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Projects section ───────────────────────────────────────── */
function ProjectsSection({ projects, onOpen }: { projects: Project[]; onOpen: (p: Project) => void }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Featured */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" as const }}
        className="wi-card overflow-hidden group"
        style={{ cursor: "pointer" }}
        onClick={() => onOpen(projects[0])}
      >
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ position: "relative", minHeight: 220, overflow: "hidden" }}>
            <Image src={projects[0].preview!} alt={projects[0].title} fill className="object-cover object-top"
              sizes="50vw"
              style={{ transition: "transform 0.6s ease" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 60%, var(--bg-2))" }} />
          </div>
          <div style={{ padding: "2rem 2rem 2rem" }}>
            <span style={{ fontSize: "0.68rem", fontFamily: "'SF Mono', monospace", color: "var(--blue)", letterSpacing: "0.1em", display: "block", marginBottom: 10 }}>Featured Project</span>
            <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--text)", lineHeight: 1.4, marginBottom: 10 }}>{projects[0].title}</h3>
            <p style={{ fontSize: "0.845rem", color: "var(--text-muted)", lineHeight: 1.7, marginBottom: 16 }}>{projects[0].description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
              {projects[0].tags.map((t) => <Chip key={t} label={t} />)}
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {projects[0].link && <a href={projects[0].link} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.8rem", color: "var(--blue)", display: "flex", alignItems: "center", gap: 4 }} onClick={(e) => e.stopPropagation()}>Live Site <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M1 10L10 1M10 1H3M10 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>}
              {projects[0].repo && <a href={projects[0].repo} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }} onClick={(e) => e.stopPropagation()}>GitHub</a>}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Others */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {projects.slice(1).map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" as const }}
            className="wi-card overflow-hidden group"
            style={{ cursor: "pointer", display: "flex", flexDirection: "column" }}
            onClick={() => onOpen(p)}
          >
            <div style={{ position: "relative", height: 160, overflow: "hidden" }}>
              <Image src={p.preview!} alt={p.title} fill className="object-cover object-top" sizes="340px"
                style={{ transition: "transform 0.6s ease" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, var(--bg-2) 0%, transparent 55%)" }} />
            </div>
            <div style={{ padding: "1.25rem 1.5rem 1.5rem", display: "flex", flexDirection: "column", flex: 1 }}>
              <h3 style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text)", lineHeight: 1.4, marginBottom: 8 }}>{p.title}</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.65, flex: 1, marginBottom: 14 }}>{p.description.slice(0, 110)}…</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
                {p.tags.map((t) => <Chip key={t} label={t} />)}
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.78rem", color: "var(--blue)" }} onClick={(e) => e.stopPropagation()}>View Live</a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.78rem", color: "var(--text-muted)" }} onClick={(e) => e.stopPropagation()}>GitHub</a>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main WorkIndex component ───────────────────────────────── */
export default function WorkIndex({
  open, onClose, projects, onOpenProject,
}: {
  open: boolean;
  onClose: () => void;
  projects: Project[];
  onOpenProject: (p: Project) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const el = panelRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const total = scrollHeight - clientHeight;
      setProgress(total > 0 ? (scrollTop / total) * 100 : 0);
      let cur = "";
      for (const s of navSections) {
        const target = el.querySelector(`#${s.id}`);
        if (target && target.getBoundingClientRect().top <= 100) cur = s.id;
      }
      setActiveSection(cur);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [open]);

  const copy = () => {
    navigator.clipboard.writeText("jerichoontalancpe@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    const el = panelRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          className="wi-panel wi-grid-bg"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ duration: 0.28, ease: "easeOut" as const }}
        >
          {/* Progress bar */}
          <div className="wi-progress" style={{ width: `${progress}%` }} />

          {/* Sticky nav */}
          <div className="wi-nav">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: 6, background: "rgba(88,166,255,0.1)", border: "1px solid rgba(88,166,255,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 700, color: "var(--blue)", fontFamily: "'SF Mono', monospace" }}>JO</div>
              <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text-muted)" }}>Jericho Ontalan</span>
            </div>
            <nav style={{ display: "flex", alignItems: "center", gap: 2 }}>
              {navSections.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    style={{
                      position: "relative",
                      fontSize: "0.8rem",
                      padding: "6px 12px",
                      borderRadius: 4,
                      cursor: "pointer",
                      border: "none",
                      background: isActive ? "rgba(88,166,255,0.08)" : "transparent",
                      color: isActive ? "var(--text)" : "var(--text-muted)",
                      transition: "color 0.15s, background 0.15s",
                      fontFamily: "Inter, sans-serif",
                    }}
                    onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "var(--text-soft)"; }}
                    onMouseLeave={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)"; }}
                  >
                    {label}
                    {isActive && (
                      <motion.div
                        layoutId="wi-active"
                        style={{ position: "absolute", inset: 0, borderRadius: 4, background: "rgba(88,166,255,0.08)", zIndex: -1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
            <button
              onClick={onClose}
              style={{ display: "flex", alignItems: "center", gap: 7, fontSize: "0.8rem", color: "var(--text-muted)", background: "transparent", border: "1px solid var(--border-dark)", borderRadius: 4, padding: "6px 14px", cursor: "pointer", transition: "color 0.15s, border-color 0.15s", fontFamily: "Inter, sans-serif" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--text)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--text-soft)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-dark)"; }}
            >
              Back to Desk
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M1 1l10 10M11 1L1 11" /></svg>
            </button>
          </div>

          {/* ── Hero ── */}
          <div style={{ padding: "80px max(2rem, calc((100vw - 1120px) / 2)) 0", borderTop: "1px solid var(--border-soft)" }}>
            <SectionReveal id="wi-about">
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem", alignItems: "flex-start", marginBottom: 0 }}>
                <div>
                  <p className="wi-label">Pre-Sales Technical Engineer</p>
                  <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "1.25rem" }}>
                    Jericho<br />Ontalan.
                  </h1>
                  <p style={{ fontSize: "1rem", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 520, marginBottom: "1.5rem" }}>
                    Computer Engineering graduate and{" "}
                    <span style={{ color: "var(--text-soft)" }}>Pre-Sales Technical Engineer</span>{" "}
                    at{" "}
                    <span style={{ color: "var(--text-soft)" }}>Stellar IT Consulting Services OPC</span>,
                    BGC Taguig. I turn complex technical requirements into clear, costed solutions —
                    and occasionally into well-designed visuals.
                  </p>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 520, marginBottom: "1.5rem" }}>
                    Currently pursuing a{" "}
                    <span style={{ color: "var(--blue)" }}>Master in Information Technology</span>{" "}
                    at Laguna State Polytechnic University – San Pablo City Campus.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", paddingTop: "1rem", borderTop: "1px solid var(--border-soft)", marginBottom: "1.75rem" }}>
                    {[{ n: "3+", l: "Years Experience" }, { n: "100+", l: "Students Taught" }, { n: "16", l: "Monitoring Stations" }].map(({ n, l }) => (
                      <div key={l}>
                        <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text)", letterSpacing: "-0.03em" }}>{n}</p>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{l}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <a href="#wi-projects" onClick={(e) => { e.preventDefault(); scrollTo("wi-projects"); }} style={{ padding: "10px 22px", borderRadius: 5, background: "var(--blue)", color: "var(--bg)", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", transition: "opacity 0.15s" }} onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")} onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}>View Projects</a>
                    <a href="/Ontalan-Jericho-CV-2026.pdf" target="_blank" rel="noopener noreferrer" style={{ padding: "10px 22px", borderRadius: 5, border: "1px solid var(--border-dark)", color: "var(--text-muted)", fontSize: "0.85rem", fontWeight: 500, textDecoration: "none", transition: "border-color 0.15s, color 0.15s" }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--blue)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-dark)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)"; }}>Download CV</a>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 220 }}>
                  {[
                    { label: "Cloud & Pre-Sales",  desc: "AWS · BANTC · Solution Design" },
                    { label: "IT Infrastructure",  desc: "Networking · System Admin" },
                    { label: "Educator",           desc: "100+ Students · CpE Labs" },
                    { label: "Graphic Design",     desc: "Branding · Print · Visual" },
                  ].map((c) => (
                    <div key={c.label} className="wi-card" style={{ padding: "14px 16px" }}>
                      <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text)", marginBottom: 3 }}>{c.label}</p>
                      <p style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* ── Experience ── */}
          <section className="wi-section">
            <div className="wi-container">
              <SectionReveal id="wi-experience">
                <p className="wi-label">Experience</p>
                <h2 className="wi-h2">Work History</h2>
                <ExperiencePanel />
              </SectionReveal>
            </div>
          </section>

          {/* ── Education ── */}
          <section className="wi-section">
            <div className="wi-container">
              <SectionReveal id="wi-education">
                <p className="wi-label">Education</p>
                <h2 className="wi-h2">Academic Background</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 680 }}>
                  {education.map((ed, i) => (
                    <div key={i} className="wi-card" style={{ padding: "1.25rem 1.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                            <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text)" }}>{ed.degree}</h3>
                            {ed.current && <span style={{ fontSize: "0.65rem", padding: "2px 7px", borderRadius: 20, background: "rgba(63,185,80,0.12)", color: "var(--green)", border: "1px solid rgba(63,185,80,0.28)", fontFamily: "'SF Mono', monospace" }}>Current</span>}
                          </div>
                          <p style={{ fontSize: "0.845rem", color: "var(--blue)" }}>{ed.school}</p>
                          <p style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: 2 }}>{ed.location}</p>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <p style={{ fontSize: "0.75rem", fontFamily: "'SF Mono', monospace", color: "var(--text-muted)" }}>{ed.period}</p>
                          <p style={{ fontSize: "0.75rem", color: ed.current ? "var(--green)" : "var(--text-muted)", marginTop: 2 }}>{ed.status}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionReveal>
            </div>
          </section>

          {/* ── Skills ── */}
          <section className="wi-section">
            <div className="wi-container">
              <SectionReveal id="wi-skills">
                <p className="wi-label">Skills</p>
                <h2 className="wi-h2">What I Bring</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12, marginBottom: 40 }}>
                  {skillGroups.map((g, i) => (
                    <motion.div key={g.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }} className="wi-card" style={{ padding: "1.25rem 1.5rem" }}>
                      <p style={{ fontSize: "0.72rem", fontFamily: "'SF Mono', monospace", color: "var(--blue)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>{g.label}</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {g.skills.map((s) => <Chip key={s} label={s} />)}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <p style={{ fontSize: "0.72rem", fontFamily: "'SF Mono', monospace", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 12 }}>Certifications</p>
                <div className="wi-card" style={{ overflow: "hidden" }}>
                  {certs.map((c, i) => (
                    <div key={c.name} className="wi-row">
                      <div>
                        <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text)" }}>{c.name}</p>
                        <p style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: 2 }}>{c.org}</p>
                      </div>
                      <span style={{ fontSize: "0.75rem", fontFamily: "'SF Mono', monospace", color: "var(--text-muted)", flexShrink: 0 }}>{c.date}</span>
                    </div>
                  ))}
                </div>
              </SectionReveal>
            </div>
          </section>

          {/* ── Projects ── */}
          <section className="wi-section">
            <div className="wi-container">
              <SectionReveal id="wi-projects">
                <p className="wi-label">Projects</p>
                <h2 className="wi-h2">What I&apos;ve Built</h2>
                <ProjectsSection projects={projects} onOpen={onOpenProject} />
              </SectionReveal>
            </div>
          </section>

          {/* ── Design ── */}
          <section className="wi-section">
            <div className="wi-container">
              <SectionReveal id="wi-design">
                <p className="wi-label">Creative Work</p>
                <h2 className="wi-h2">Design Portfolio</h2>
                <DesignGallery />
              </SectionReveal>
            </div>
          </section>

          {/* ── Contact ── */}
          <section className="wi-section">
            <div className="wi-container">
              <SectionReveal id="wi-contact">
                <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
                  <p className="wi-label">Contact</p>
                  <h2 className="wi-h2">Let&apos;s Connect</h2>
                  <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.75, marginBottom: "2.5rem" }}>
                    Open to new opportunities, consulting engagements, or a good conversation about cloud, tech, or design.
                  </p>
                  <div className="wi-card" style={{ padding: "1.75rem 2rem", textAlign: "left" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-3)", border: "1px solid var(--border-dark)", borderRadius: 6, padding: "10px 14px", marginBottom: 12 }}>
                      <span style={{ fontSize: "0.875rem", color: "var(--text-soft)" }}>jerichoontalancpe@gmail.com</span>
                      <button onClick={copy} style={{ fontSize: "0.72rem", fontFamily: "'SF Mono', monospace", color: copied ? "var(--green)" : "var(--blue)", border: copied ? "1px solid rgba(63,185,80,0.3)" : "1px solid rgba(88,166,255,0.3)", background: "transparent", borderRadius: 3, padding: "4px 10px", cursor: "pointer" }}>
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <a href="mailto:jerichoontalancpe@gmail.com" style={{ display: "flex", justifyContent: "center", padding: "11px", borderRadius: 6, background: "var(--blue)", color: "var(--bg)", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none", marginBottom: 10, transition: "opacity 0.15s" }} onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")} onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}>Send an Email</a>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                      {[{ label: "LinkedIn", href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/" }, { label: "GitHub", href: "https://github.com/jerichoontalancpe" }].map(({ label, href }) => (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", justifyContent: "center", padding: "10px", borderRadius: 6, border: "1px solid var(--border-dark)", color: "var(--text-muted)", fontSize: "0.845rem", textDecoration: "none", transition: "border-color 0.15s, color 0.15s" }} onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(88,166,255,0.3)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)"; }} onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-dark)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)"; }}>{label}</a>
                      ))}
                    </div>
                    <p style={{ fontSize: "0.76rem", color: "var(--text-muted)", textAlign: "center", marginTop: 14 }}>BGC Taguig, Philippines · 0970 139 0045</p>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </section>

          {/* Footer */}
          <footer style={{ borderTop: "1px solid var(--border-soft)", padding: "1.5rem max(2rem, calc((100vw - 1120px) / 2))", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Jericho Ontalan · Pre-Sales Technical Engineer</span>
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>© 2026 · Built with Next.js</span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
