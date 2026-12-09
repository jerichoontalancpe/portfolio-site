"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDrawer, { type Project } from "./ProjectDrawer";
import WorkIndex from "./WorkIndex";

/* ── data ───────────────────────────────────────────────────── */
const PROJECTS: Project[] = [
  {
    id: "laguna",
    title: "Laguna Lake Water Quality Monitoring Portal",
    description: "Multi-page web app visualizing water quality data from the LLDA Q2 2026 Quarterly Report across 16 active lake stations on Laguna de Bay. Features an interactive Leaflet map, parameter filter, trend charts, and sortable station tables — benchmarked against DENR Class C standards.",
    tags: ["HTML/CSS/JS", "Leaflet.js", "Data Viz", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/laguna-lake-monitoring/",
    repo: "https://github.com/jerichoontalancpe/laguna-lake-monitoring",
    preview: "/preview-laguna.png",
    year: "2026", role: "Full-Stack · Environmental Data",
  },
  {
    id: "plsp",
    title: "PLSP CpE Repository System",
    description: "Full-stack academic repository platform for the College of Engineering at PLSP, centralizing Capstone, MOR, and Design projects. Built with React + Node.js/Express + SQLite, with admin CRUD, PDF management, and advanced search & filtering.",
    tags: ["React", "Node.js", "Express", "SQLite"],
    link: "https://plspcoe-repository1.vercel.app/",
    repo: "https://github.com/jerichoontalancpe/PLSPCOERepository1",
    preview: "/preview-plsp.png",
    year: "2025", role: "Full-Stack · Academic Platform",
  },
  {
    id: "tasks",
    title: "Task Manager",
    description: "Web-based task management application for organizing and tracking tasks efficiently. Lightweight vanilla JavaScript with a clean UI, local persistence, and status tracking.",
    tags: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/Task-Manager/",
    repo: "https://github.com/jerichoontalancpe/Task-Manager",
    preview: "/preview-taskmanager.png",
    year: "2024", role: "Front-End · Productivity",
  },
];

const EXPERIENCE = [
  {
    role: "Pre-Sales Technical Engineer", company: "Stellar IT Consulting Services OPC",
    location: "BGC Taguig", period: "Jun 2026 – Present", current: true,
    points: [
      "Analyze bidding documents and develop BANTC frameworks for enterprise proposals",
      "Design cloud architectures and prepare detailed cost estimates for client solutions",
      "Conduct solution scoping and provide technical consultancy across diverse industries",
      "Deliver technical presentations and demos to C-level stakeholders",
    ],
  },
  {
    role: "Pre-Sales Technical Engineer", company: "Sagesoft Solutions",
    location: "Philippines", period: "Jul 2025 – Jun 2026",
    note: "Promoted from Technical Support Specialist",
    points: [
      "Analyzed bidding documents and developed BANTC frameworks",
      "Designed cloud architectures and prepared detailed cost estimates",
      "Conducted solution scoping and technical consultancy for clients",
      "Delivered technical presentations to stakeholders",
    ],
  },
  {
    role: "Technical Support Specialist", company: "Sagesoft Solutions",
    location: "Philippines", period: "Feb 2025 – Jul 2025",
    note: "Cloud & Internal IT Support",
    points: [
      "Delivered Level 1 support for AWS and cloud-based environments",
      "Configured security groups and handled file migrations",
      "Troubleshot hardware and software issues for internal teams",
      "Maintained IT infrastructure stability and performance",
    ],
  },
  {
    role: "Computer Engineering Instructor", company: "Pamantasan ng Lungsod ng San Pablo",
    location: "San Pablo, Laguna", period: "Sep 2024 – Mar 2026",
    note: "Dept. Chair, BSCpE Major Courses (Sep 2024 – Feb 2025)",
    points: [
      "Taught networking, system administration, and hardware maintenance",
      "Delivered lectures, labs, and hands-on training to 100+ students",
      "Served as Department Chair for BSCpE Major Courses",
    ],
  },
];

const EDUCATION = [
  { degree: "Master in Information Technology", school: "Laguna State Polytechnic University – San Pablo City Campus", location: "San Pablo City, Laguna", period: "In Progress", status: "Currently Enrolled", current: true },
  { degree: "BS Computer Engineering", school: "Pamantasan ng Lungsod ng San Pablo", location: "San Pablo, Laguna", period: "2020 – 2024", status: "Graduated", current: false },
];

const SKILLS = [
  { label: "Cloud & Infrastructure", items: ["AWS Fundamentals", "Cloud Architecture", "Security Groups", "File Migration", "System Administration", "IT Infrastructure"] },
  { label: "Networking",             items: ["CCNA (Trained)", "Network Configuration", "IP Addressing", "Hardware Maintenance", "Troubleshooting"] },
  { label: "Pre-Sales & Business",   items: ["BANTC Framework", "Solution Design", "Cost Estimation", "Client Presentations", "Technical Consultancy", "Proposal Writing"] },
  { label: "Development",            items: ["JavaScript", "TypeScript", "React / Next.js", "Node.js", "HTML & CSS", "SQLite"] },
  { label: "Creative & Design",      items: ["Graphic Design", "Branding", "Infographics", "Print Layout", "Visual Content"] },
  { label: "Soft Skills",            items: ["Technical Writing", "Teaching & Mentorship", "Lean Six Sigma (Yellow Belt)", "Team Leadership", "Client Communication"] },
];

const CERTS = [
  { name: "CCNA Training", org: "MNET IT Solutions Inc.", date: "Mar 2026" },
  { name: "Lean Six Sigma Yellow Belt", org: "6 Sigma Belt Guru Inc.", date: "Aug 2025" },
  { name: "Basic Occupational Health & Safety", org: "Serendipity Multi Purpose Cooperative", date: "Nov 2024" },
];

const DESIGNS = [
  { src: "/graphics1.jpg",     label: "Social Media Graphics",    category: "Digital"  },
  { src: "/graphics2.png",     label: "Lanyard & Branding",       category: "Print"    },
  { src: "/kare-1.png",        label: "Kare Gradient – Logo",     category: "Branding" },
  { src: "/kare-2.png",        label: "Kare Gradient – Variant 2",category: "Branding" },
  { src: "/kare-3.png",        label: "Kare Gradient – Variant 3",category: "Branding" },
  { src: "/kare-4.png",        label: "Kare Gradient – Variant 4",category: "Branding" },
  { src: "/brochure-1.jpg",    label: "Brochure – Front",         category: "Print"    },
  { src: "/brochure-2.jpg",    label: "Brochure – Back",          category: "Print"    },
  { src: "/jacket-design.png", label: "Jacket Design",            category: "Print"    },
];

/* ── tiny helpers ───────────────────────────────────────────── */
const mono: React.CSSProperties = { fontFamily: "'SF Mono','Fira Code',monospace" };

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" as const }}
    >
      {children}
    </motion.div>
  );
}

/* Numbered section heading with extending rule line */
function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.5rem" }}>
      <span style={{ ...mono, fontSize: "0.75rem", color: "var(--ink-faint)", letterSpacing: "0.1em", flexShrink: 0, fontWeight: 500 }}>
        {num}
      </span>
      <h2 style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.03em", whiteSpace: "nowrap", flexShrink: 0 }}>
        {title}
      </h2>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, #c0c0c0, transparent)" }} />
    </div>
  );
}

function Divider() {
  return (
    <div style={{ height: 1, background: "linear-gradient(to right, transparent, #c8c8c8 20%, #c8c8c8 80%, transparent)" }} />
  );
}

/* ── Experience tabs ────────────────────────────────────────── */
function ExpTabs() {
  const [active, setActive] = useState(0);
  return (
    <div className="exp-tabs">
      <div className="exp-tab-row">
        {EXPERIENCE.map((j, i) => (
          <button key={i} className={`exp-tab ${active === i ? "active" : ""}`} onClick={() => setActive(i)}>
            <span style={{ display: "block", fontWeight: 500, fontSize: "0.82rem", color: "inherit" }}>
              {j.company.split(" ").slice(0, 2).join(" ")}
            </span>
            <span style={{ display: "block", fontSize: "0.68rem", ...mono, opacity: 0.6, marginTop: 1 }}>
              {j.period}
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" as const }}
          style={{ padding: "2rem 2rem 2.5rem" }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", marginBottom: 6 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 3 }}>
                <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "var(--ink)" }}>
                  {EXPERIENCE[active].role}
                </h3>
                {EXPERIENCE[active].current && (
                  <span style={{ fontSize: "0.65rem", padding: "2px 8px", borderRadius: 20, background: "#f0f0f0", color: "var(--ink-soft)", border: "1px solid var(--border)", ...mono }}>
                    Current
                  </span>
                )}
              </div>
              <p style={{ fontSize: "0.845rem", color: "var(--ink-muted)" }}>{EXPERIENCE[active].company}</p>
            </div>
            <span style={{ fontSize: "0.75rem", color: "var(--ink-faint)", ...mono }}>{EXPERIENCE[active].location}</span>
          </div>
          {EXPERIENCE[active].note && (
            <p style={{ fontSize: "0.78rem", color: "var(--ink-faint)", fontStyle: "italic", marginTop: 4, marginBottom: 16 }}>
              {EXPERIENCE[active].note}
            </p>
          )}
          <ul className="bullets" style={{ marginTop: 20 }}>
            {EXPERIENCE[active].points.map((p, i) => (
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

/* ── Design gallery ─────────────────────────────────────────── */
function DesignGallery() {
  const [filter, setFilter] = useState("All");
  const [lb, setLb] = useState<typeof DESIGNS[0] | null>(null);
  const filters = ["All", "Digital", "Print", "Branding"];
  const visible = filter === "All" ? DESIGNS : DESIGNS.filter((d) => d.category === filter);

  return (
    <>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
        {filters.map((f) => (
          <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 }}>
        {visible.map((d, i) => (
          <motion.button
            key={d.src}
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
            className="card"
            style={{ textAlign: "left", cursor: "pointer", padding: 0, overflow: "hidden", border: "1px solid var(--border)" }}
            onClick={() => setLb(d)}
          >
            <div style={{ position: "relative", aspectRatio: "16/10", overflow: "hidden" }}>
              <Image src={d.src} alt={d.label} fill style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                sizes="260px"
                onMouseEnter={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
              />
            </div>
            <div style={{ padding: "10px 14px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: "0.78rem", fontWeight: 500, color: "var(--ink-soft)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.label}</p>
              <span className="chip" style={{ marginLeft: 8, flexShrink: 0 }}>{d.category}</span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lb && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(255,255,255,0.88)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
            onClick={() => setLb(null)}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.93, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="card"
              style={{ maxWidth: 820, width: "100%", overflow: "hidden" }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={lb.src} alt={lb.label} width={1200} height={800} style={{ width: "100%", height: "auto", maxHeight: "72vh", objectFit: "contain" }} />
              <div style={{ padding: "12px 18px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--ink)" }}>{lb.label}</p>
                <button onClick={() => setLb(null)} style={{ color: "var(--ink-muted)", background: "none", border: "none", cursor: "pointer", padding: 4 }}>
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

/* ── Main ───────────────────────────────────────────────────── */
export default function Desk() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [showIndex, setShowIndex] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  /* scroll progress */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const total = scrollHeight - clientHeight;
      setProgress(total > 0 ? (scrollTop / total) * 100 : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const copy = useCallback(() => {
    navigator.clipboard.writeText("jerichoontalancpe@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <>
      {/* ── Scroll progress ─────────────────────────────────── */}
      <div className="progress-bar" style={{ width: `${progress}%` }} />

      {/* ── Top-Left ─────────────────────────────────────────── */}
      <div className="pinned" style={{ top: 0, left: 0, right: 0, height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", background: "rgba(255,255,255,0.82)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,0,0,0.07)", zIndex: 90 }}>
        <div>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
            Jericho Ontalan
          </span>
          <span style={{ ...mono, fontSize: 10.5, color: "var(--ink-muted)", marginLeft: 10 }}>
            Technical Pre-Sales Engineer
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <button className="top-link" onClick={() => setShowIndex(true)}>Work Index</button>
          <a href="#contact" className="top-link">Contact</a>
          <a href="/Ontalan-Jericho-CV-2026.pdf" target="_blank" rel="noopener noreferrer" className="top-link">CV</a>
        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────── */}
      <div className="pinned" style={{ bottom: 0, left: 0, right: 0, height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", background: "rgba(255,255,255,0.82)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["about", "experience", "projects", "design"].map((s) => (
            <a key={s} href={`#${s}`} className="top-link" style={{ fontSize: "0.7rem", ...mono, letterSpacing: "0.06em", textTransform: "capitalize" }}>{s}</a>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span className="avail-dot" />
            <span style={{ fontSize: 10.5, color: "var(--ink-muted)", ...mono }}>Open to Work</span>
          </div>
          <div style={{ width: 1, height: 14, background: "var(--border-mid)" }} />
          {[
            { href: "https://github.com/jerichoontalancpe", label: "GitHub", icon: <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg> },
            { href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/", label: "LinkedIn", icon: <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
          ].map(({ href, label, icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              style={{ color: "var(--ink-faint)", lineHeight: 0, transition: "color 0.15s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-faint)")}
            >{icon}</a>
          ))}
        </div>
      </div>

      {/* ── Scrollable canvas ────────────────────────────────── */}
      <div ref={scrollRef} className="canvas-scroll dot-bg" style={{ paddingTop: 56, paddingBottom: 44 }}>
        <div className="container">

          {/* ══ HERO ══════════════════════════════════════════ */}
          <section style={{ minHeight: "92vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
            {/* Ghost background text */}
            <div aria-hidden style={{
              position: "absolute", right: -20, top: "50%", transform: "translateY(-50%)",
              fontSize: "clamp(10rem, 18vw, 18rem)", fontWeight: 900, color: "transparent",
              WebkitTextStroke: "1px rgba(0,0,0,0.055)", letterSpacing: "-0.05em",
              lineHeight: 1, userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap",
              zIndex: 0,
            }}>
              JO
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "3rem", alignItems: "center", width: "100%", position: "relative", zIndex: 1 }}>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" as const }}
              >
                <p style={{ ...mono, fontSize: "0.7rem", color: "var(--ink-muted)", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                  Technical Pre-Sales Engineer
                </p>
                <h1 style={{ fontSize: "clamp(3rem, 6vw, 4.5rem)", fontWeight: 900, color: "var(--ink)", letterSpacing: "-0.04em", lineHeight: 1.03, marginBottom: "1.4rem", marginTop: "0.4rem" }}>
                  Jericho<br />Ontalan.
                </h1>
                <p style={{ fontSize: "1.025rem", color: "var(--ink-muted)", lineHeight: 1.8, maxWidth: 500, marginBottom: "1.75rem" }}>
                  Computer Engineering graduate and Pre-Sales Technical Engineer at{" "}
                  <span style={{ color: "var(--ink-soft)" }}>Stellar IT Consulting Services OPC</span>,
                  BGC Taguig. I turn complex technical requirements into clear, costed solutions —
                  and occasionally into well-designed visuals.
                </p>
                <p style={{ fontSize: "0.875rem", color: "var(--ink-faint)", lineHeight: 1.75, maxWidth: 480, marginBottom: "2rem" }}>
                  Currently pursuing a{" "}
                  <span style={{ color: "var(--ink-muted)" }}>Master in Information Technology</span>{" "}
                  at Laguna State Polytechnic University – San Pablo City Campus.
                </p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: "2.5rem" }}>
                  <a href="#projects"
                    style={{ padding: "10px 22px", borderRadius: 4, background: "var(--ink)", color: "#fff", fontSize: "0.845rem", fontWeight: 600, textDecoration: "none", transition: "opacity 0.15s" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.8")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                  >View Projects</a>
                  <a href="/Ontalan-Jericho-CV-2026.pdf" target="_blank" rel="noopener noreferrer"
                    style={{ padding: "10px 22px", borderRadius: 4, border: "1px solid var(--border-mid)", color: "var(--ink-soft)", fontSize: "0.845rem", fontWeight: 500, textDecoration: "none", transition: "border-color 0.15s, color 0.15s" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--ink)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-mid)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-soft)"; }}
                  >Download CV</a>
                </div>
                {/* Role tags row — replaces the stats */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
                  {[
                    "Pre-Sales Engineering",
                    "Cloud Architecture",
                    "IT Infrastructure",
                    "Graphic Design",
                    "Education",
                  ].map((tag) => (
                    <span key={tag} className="chip" style={{ fontSize: "0.72rem" }}>{tag}</span>
                  ))}
                </div>
              </motion.div>

              {/* Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" as const }}
                style={{ display: "flex", justifyContent: "center" }}
                className="hidden lg:flex"
              >
                <div style={{ position: "relative" }}>
                  {/* Offset frame */}
                  <div style={{
                    position: "absolute", inset: 0, borderRadius: 12,
                    border: "1.5px solid #c0c0c0",
                    transform: "translate(10px, 10px)", zIndex: 0,
                  }} />
                  {/* Second offset for depth */}
                  <div style={{
                    position: "absolute", inset: 0, borderRadius: 12,
                    border: "1px solid #e0e0e0",
                    transform: "translate(20px, 20px)", zIndex: 0,
                  }} />
                  <div style={{
                    position: "relative", width: 288, height: 336, borderRadius: 12,
                    overflow: "hidden", border: "1.5px solid #d0d0d0", zIndex: 1,
                    background: "#f0f0f0",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
                  }}>
                    <Image src="/profile.jpg" alt="Jericho Ontalan" fill style={{ objectFit: "cover" }} priority />
                    {/* Subtle vignette */}
                    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.08) 100%)", pointerEvents: "none" }} />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <Divider />

          {/* ══ ABOUT ═════════════════════════════════════════ */}
          <section id="about" className="section">
            <Reveal>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3.5rem", alignItems: "start" }}>
                <div>
                  <SectionHeading num="01" title="About" />
                  <p style={{ fontSize: "0.925rem", color: "var(--ink-muted)", lineHeight: 1.8, marginBottom: "1rem" }}>
                    Computer Engineering graduate from Pamantasan ng Lungsod ng San Pablo with a background spanning cloud support, pre-sales engineering, and academic instruction.
                  </p>
                  <p style={{ fontSize: "0.925rem", color: "var(--ink-muted)", lineHeight: 1.8, marginBottom: "1rem" }}>
                    Currently a Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC in BGC Taguig — bridging technical complexity and practical business value through cloud architecture, BANTC frameworks, and enterprise solution scoping.
                  </p>
                  <p style={{ fontSize: "0.925rem", color: "var(--ink-muted)", lineHeight: 1.8, marginBottom: "1.75rem" }}>
                    Beyond the enterprise world, I bring a creative edge through graphic design and have built real-world platforms from academic repositories to environmental monitoring portals.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: "1.25rem", borderTop: "1px solid var(--border)" }}>
                    {[
                      { label: "jerichoontalancpe@gmail.com", href: "mailto:jerichoontalancpe@gmail.com" },
                      { label: "0970 139 0045" },
                      { label: "BGC Taguig (Work) · Victoria, Laguna" },
                    ].map(({ label, href }) => (
                      <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.845rem" }}>
                        {href
                          ? <a href={href} style={{ color: "var(--ink-soft)", textDecoration: "none" }}
                              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline")}
                              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.textDecoration = "none")}
                            >{label}</a>
                          : <span style={{ color: "var(--ink-muted)" }}>{label}</span>}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {[
                    { label: "Cloud & Pre-Sales",  desc: "AWS · BANTC frameworks · Solution design · Cost estimation" },
                    { label: "IT Infrastructure",  desc: "System admin · Networking · Hardware maintenance" },
                    { label: "Educator",           desc: "CpE instructor · 100+ students · Networking labs" },
                    { label: "Graphic Design",     desc: "Branding · Infographics · Print layout · Visual content" },
                  ].map((c, i) => (
                    <motion.div
                      key={c.label}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: i * 0.07 }}
                      className="card"
                      style={{ padding: "1.1rem 1.25rem" }}
                    >
                      <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--ink)", marginBottom: 5 }}>{c.label}</p>
                      <p style={{ fontSize: "0.76rem", color: "var(--ink-muted)", lineHeight: 1.6 }}>{c.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <Divider />

          {/* ══ EXPERIENCE ════════════════════════════════════ */}
          <section id="experience" className="section">
            <Reveal>
              <SectionHeading num="02" title="Work History" />
              <ExpTabs />
            </Reveal>
          </section>

          <Divider />

          {/* ══ EDUCATION ═════════════════════════════════════ */}
          <section id="education" className="section">
            <Reveal>
              <SectionHeading num="03" title="Academic Background" />
              <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 660 }}>
                {EDUCATION.map((ed, i) => (
                  <div key={i} className="card" style={{ padding: "1.25rem 1.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                          <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--ink)" }}>{ed.degree}</h3>
                          {ed.current && (
                            <span style={{ fontSize: "0.65rem", padding: "2px 8px", borderRadius: 20, background: "#f0f0f0", color: "var(--ink-soft)", border: "1px solid var(--border)", ...mono }}>
                              Current
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: "0.845rem", color: "var(--ink-soft)" }}>{ed.school}</p>
                        <p style={{ fontSize: "0.76rem", color: "var(--ink-muted)", marginTop: 2 }}>{ed.location}</p>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <p style={{ fontSize: "0.75rem", color: "var(--ink-faint)", ...mono }}>{ed.period}</p>
                        <p style={{ fontSize: "0.75rem", color: "var(--ink-muted)", marginTop: 2 }}>{ed.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <Divider />

          {/* ══ SKILLS ════════════════════════════════════════ */}
          <section id="skills" className="section">
            <Reveal>
              <SectionHeading num="04" title="What I Bring" />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 10, marginBottom: 32 }}>
                {SKILLS.map((g, i) => (
                  <motion.div
                    key={g.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="card"
                    style={{ padding: "1.1rem 1.25rem" }}
                  >
                    <p style={{ fontSize: "0.72rem", ...mono, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>{g.label}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
                    </div>
                  </motion.div>
                ))}
              </div>

              <p style={{ fontSize: "0.72rem", ...mono, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10 }}>Certifications</p>
              <div className="card" style={{ overflow: "hidden" }}>
                {CERTS.map((c, i) => (
                  <div key={c.name} className="trow">
                    <div>
                      <p style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--ink)" }}>{c.name}</p>
                      <p style={{ fontSize: "0.76rem", color: "var(--ink-muted)", marginTop: 2 }}>{c.org}</p>
                    </div>
                    <span style={{ fontSize: "0.75rem", color: "var(--ink-faint)", ...mono, flexShrink: 0 }}>{c.date}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <Divider />

          {/* ══ PROJECTS ══════════════════════════════════════ */}
          <section id="projects" className="section">
            <Reveal>
              <SectionHeading num="05" title="What I've Built" />

              {/* ── Laguna Lake Case Study ── */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: "easeOut" as const }}
                style={{ marginBottom: 12 }}
              >
                {/* Full-width screenshot */}
                <div
                  className="card"
                  style={{ overflow: "hidden", cursor: "pointer", marginBottom: 2 }}
                  onClick={() => setOpenProject(PROJECTS[0])}
                  data-cursor-hover
                >
                  <div style={{ position: "relative", height: 340, overflow: "hidden" }}>
                    <Image
                      src={PROJECTS[0].preview!}
                      alt={PROJECTS[0].title}
                      fill
                      style={{ objectFit: "cover", objectPosition: "top", transition: "transform 0.7s ease" }}
                      sizes="1080px"
                      priority
                      onMouseEnter={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
                    />
                    {/* Gradient overlay at bottom */}
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(255,255,255,0.95) 0%, transparent 50%)" }} />
                    {/* Featured label top-left */}
                    <div style={{ position: "absolute", top: 20, left: 20 }}>
                      <span style={{ ...mono, fontSize: "0.65rem", color: "var(--ink-muted)", letterSpacing: "0.12em", textTransform: "uppercase", background: "rgba(255,255,255,0.9)", border: "1px solid var(--border)", borderRadius: 3, padding: "3px 10px", backdropFilter: "blur(4px)" }}>
                        Featured Project
                      </span>
                    </div>
                  </div>

                  {/* Case study body */}
                  <div style={{ padding: "2rem 2.5rem 2.5rem" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "2rem", alignItems: "start" }}>
                      <div>
                        <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--ink)", lineHeight: 1.3, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>
                          {PROJECTS[0].title}
                        </h3>

                        {/* Three-column case study pillars */}
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginBottom: "1.5rem", paddingBottom: "1.5rem", borderBottom: "1px solid var(--border)" }}>
                          {[
                            { label: "Problem", text: "No accessible, visual tool existed for public stakeholders to interpret LLDA water quality data across Laguna de Bay's 16 stations." },
                            { label: "Role", text: "Sole developer — designed and built the full stack: data pipeline, interactive map, charts, and sortable tables." },
                            { label: "Outcome", text: "Live portal benchmarking all stations against DENR Class C standards, with filterable parameters and trend visualization." },
                          ].map(({ label, text }) => (
                            <div key={label}>
                              <p style={{ ...mono, fontSize: "0.65rem", color: "var(--ink-faint)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>{label}</p>
                              <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)", lineHeight: 1.65 }}>{text}</p>
                            </div>
                          ))}
                        </div>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                          {PROJECTS[0].tags.map((t) => <span key={t} className="chip">{t}</span>)}
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 120, alignItems: "flex-end" }}>
                        <span style={{ ...mono, fontSize: "0.72rem", color: "var(--ink-faint)" }}>{PROJECTS[0].year}</span>
                        {PROJECTS[0].link && (
                          <a href={PROJECTS[0].link} target="_blank" rel="noopener noreferrer"
                            style={{ padding: "8px 18px", borderRadius: 4, background: "var(--ink)", color: "#fff", fontSize: "0.78rem", fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap", transition: "opacity 0.15s" }}
                            onClick={(e) => e.stopPropagation()}
                            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.8")}
                            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                          >
                            Live Site ↗
                          </a>
                        )}
                        {PROJECTS[0].repo && (
                          <a href={PROJECTS[0].repo} target="_blank" rel="noopener noreferrer"
                            style={{ padding: "8px 18px", borderRadius: 4, border: "1px solid var(--border-mid)", color: "var(--ink-soft)", fontSize: "0.78rem", textDecoration: "none", whiteSpace: "nowrap", transition: "border-color 0.15s, color 0.15s" }}
                            onClick={(e) => e.stopPropagation()}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--ink)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-mid)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-soft)"; }}
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Others */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10 }}>
                {PROJECTS.slice(1).map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" as const }}
                    className="card"
                    style={{ overflow: "hidden", cursor: "pointer", display: "flex", flexDirection: "column" }}
                    onClick={() => setOpenProject(p)}
                  >
                    <div style={{ position: "relative", height: 170, overflow: "hidden" }}>
                      <Image src={p.preview!} alt={p.title} fill style={{ objectFit: "cover", objectPosition: "top", transition: "transform 0.6s ease" }} sizes="380px"
                        onMouseEnter={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)")}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLImageElement).style.transform = "scale(1)")}
                      />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(255,255,255,0.9) 0%, transparent 55%)" }} />
                    </div>
                    <div style={{ padding: "1.1rem 1.4rem 1.4rem", flex: 1, display: "flex", flexDirection: "column" }}>
                      <h3 style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--ink)", lineHeight: 1.4, marginBottom: 7 }}>{p.title}</h3>
                      <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)", lineHeight: 1.65, flex: 1, marginBottom: 12 }}>{p.description.slice(0, 110)}…</p>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
                        {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                      </div>
                      <div style={{ display: "flex", gap: 14 }}>
                        {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--ink)", textDecoration: "none" }} onClick={(e) => e.stopPropagation()}>View Live</a>}
                        {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ fontSize: "0.78rem", color: "var(--ink-muted)", textDecoration: "none" }} onClick={(e) => e.stopPropagation()}>GitHub</a>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </section>

          <Divider />

          {/* ══ DESIGN ════════════════════════════════════════ */}
          <section id="design" className="section">
            <Reveal>
              <SectionHeading num="06" title="Design Portfolio" />
              <DesignGallery />
            </Reveal>
          </section>

          <Divider />

          {/* ══ CONTACT ═══════════════════════════════════════ */}
          <section id="contact" className="section">
            <Reveal>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
                <div>
                  <SectionHeading num="07" title="Let's Connect" />
                  <p style={{ fontSize: "0.925rem", color: "var(--ink-muted)", lineHeight: 1.8 }}>
                    Open to new opportunities, consulting engagements, or a good conversation about cloud, tech, or design.
                  </p>
                </div>
                <div className="card" style={{ padding: "1.75rem 2rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fafafa", border: "1px solid var(--border)", borderRadius: 5, padding: "10px 14px", marginBottom: 10 }}>
                    <span style={{ fontSize: "0.845rem", color: "var(--ink-soft)" }}>jerichoontalancpe@gmail.com</span>
                    <button onClick={copy} style={{ fontSize: "0.68rem", ...mono, color: copied ? "var(--ink)" : "var(--ink-muted)", border: "1px solid var(--border)", background: "transparent", borderRadius: 3, padding: "3px 10px", cursor: "pointer" }}>
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <a href="mailto:jerichoontalancpe@gmail.com"
                    style={{ display: "flex", justifyContent: "center", padding: "11px", borderRadius: 5, background: "var(--ink)", color: "#fff", fontSize: "0.875rem", fontWeight: 600, textDecoration: "none", marginBottom: 8, transition: "opacity 0.15s" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                  >Send an Email</a>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                    {[{ label: "LinkedIn", href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/" }, { label: "GitHub", href: "https://github.com/jerichoontalancpe" }].map(({ label, href }) => (
                      <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                        style={{ display: "flex", justifyContent: "center", padding: "10px", borderRadius: 5, border: "1px solid var(--border)", color: "var(--ink-muted)", fontSize: "0.845rem", textDecoration: "none", transition: "border-color 0.15s, color 0.15s" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--ink)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-muted)"; }}
                      >{label}</a>
                    ))}
                  </div>
                  <p style={{ fontSize: "0.76rem", color: "var(--ink-faint)", textAlign: "center", marginTop: 14 }}>BGC Taguig, Philippines · 0970 139 0045</p>
                </div>
              </div>
            </Reveal>
          </section>

          {/* Footer */}
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem", paddingBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontSize: "0.78rem", color: "var(--ink-faint)" }}>Jericho Ontalan · Pre-Sales Technical Engineer</span>
            <span style={{ fontSize: "0.78rem", color: "var(--ink-faint)" }}>© 2026 · Built with Next.js</span>
          </div>

        </div>
      </div>

      {/* ── Project drawer ───────────────────────────────────── */}
      <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />

      {/* ── Work Index overlay ───────────────────────────────── */}
      <WorkIndex open={showIndex} onClose={() => setShowIndex(false)} projects={PROJECTS} onOpenProject={(p) => setOpenProject(p)} />
    </>
  );
}
