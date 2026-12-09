"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Laguna Lake Water Quality Monitoring Portal",
    desc: "Multi-page web app visualizing water quality data from the LLDA Q2 2026 Quarterly Report across 16 active lake stations on Laguna de Bay. Features an interactive Leaflet map, parameter filter, trend charts, and sortable station tables — benchmarked against DENR Class C standards.",
    tags: ["HTML/CSS/JS", "Leaflet.js", "Data Viz", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/laguna-lake-monitoring/",
    repo: "https://github.com/jerichoontalancpe/laguna-lake-monitoring",
    preview: "/preview-laguna.png",
    featured: true,
  },
  {
    title: "PLSP CpE Repository System",
    desc: "Full-stack academic repository platform for the College of Engineering at PLSP, centralizing Capstone, MOR, and Design projects. Built with React + Node.js/Express + SQLite, with admin CRUD, PDF management, and advanced search & filtering.",
    tags: ["React", "Node.js", "Express", "SQLite"],
    link: "https://plspcoe-repository1.vercel.app/",
    repo: "https://github.com/jerichoontalancpe/PLSPCOERepository1",
    preview: "/preview-plsp.png",
    featured: false,
  },
  {
    title: "Task Manager",
    desc: "Web-based task management application for organizing and tracking tasks efficiently. Lightweight vanilla JavaScript with a clean UI, local persistence, and status tracking.",
    tags: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/Task-Manager/",
    repo: "https://github.com/jerichoontalancpe/Task-Manager",
    preview: "/preview-taskmanager.png",
    featured: false,
  },
];

function LinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="section-label">Projects</p>
          <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
            What I&apos;ve Built
          </h2>
        </motion.div>

        <div className="flex flex-col gap-5">
          {/* Featured — full width image left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="card overflow-hidden group"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative overflow-hidden" style={{ minHeight: 240 }}>
                <Image
                  src={projects[0].preview}
                  alt={projects[0].title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span
                  className="text-xs mb-3 inline-block"
                  style={{
                    fontFamily: "'SF Mono', monospace",
                    color: "var(--blue)",
                    letterSpacing: "0.1em",
                  }}
                >
                  Featured Project
                </span>
                <h3 className="text-lg font-semibold mb-3 leading-snug" style={{ color: "var(--text)" }}>
                  {projects[0].title}
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                  {projects[0].desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[0].tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="flex gap-3">
                  <a
                    href={projects[0].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium transition-opacity"
                    style={{ color: "var(--blue)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.7")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                  >
                    Live Site <LinkIcon />
                  </a>
                  <a
                    href={projects[0].repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm transition-colors"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")}
                  >
                    <GithubIcon /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Remaining two — side by side */}
          <div className="grid md:grid-cols-2 gap-5">
            {projects.slice(1).map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="card overflow-hidden group flex flex-col"
              >
                <div className="relative overflow-hidden" style={{ height: 180 }}>
                  <Image
                    src={p.preview}
                    alt={p.title}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width:768px) 100vw, 50vw"
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, var(--bg-2) 0%, transparent 60%)",
                    }}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3
                    className="text-base font-semibold mb-2 leading-snug transition-colors"
                    style={{ color: "var(--text)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: "var(--text-muted)" }}>
                    {p.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium transition-opacity"
                      style={{ color: "var(--blue)" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.7")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                    >
                      View <LinkIcon />
                    </a>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm transition-colors"
                      style={{ color: "var(--text-muted)" }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text)")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")}
                    >
                      <GithubIcon /> GitHub
                    </a>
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
