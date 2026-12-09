"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Laguna Lake Water Quality Monitoring Portal",
    description:
      "Multi-page web app visualizing water quality data from the LLDA Q2 2026 Quarterly Report across 16 active lake stations on Laguna de Bay. Features an interactive Leaflet map, parameter filter, trend charts, and sortable station tables — benchmarked against DENR Class C standards.",
    tags: ["HTML/CSS/JS", "Leaflet.js", "Data Viz", "GitHub Pages", "WITM 101"],
    link: "https://jerichoontalancpe.github.io/laguna-lake-monitoring/",
    repo: "https://github.com/jerichoontalancpe/laguna-lake-monitoring",
    preview: "/preview-laguna.png",
    color: "from-emerald-500/15 to-teal-500/5",
    border: "border-emerald-500/25",
    accent: "#34d399",
    badge: "Featured",
    badgeColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  {
    title: "PLSP CpE Repository System",
    description:
      "Full-stack academic repository platform for the College of Engineering at PLSP, centralizing Capstone, MOR, and Design projects. Built with React + Node.js/Express + SQLite, with admin CRUD, PDF management, and advanced search & filtering.",
    tags: ["React", "Node.js", "Express", "SQLite", "Vercel"],
    link: "https://plspcoe-repository1.vercel.app/",
    repo: "https://github.com/jerichoontalancpe/PLSPCOERepository1",
    preview: "/preview-plsp.png",
    color: "from-sky-500/15 to-blue-500/5",
    border: "border-sky-500/25",
    accent: "#38bdf8",
    badge: "Live",
    badgeColor: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  },
  {
    title: "Task Manager",
    description:
      "Web-based task management application for organizing and tracking tasks efficiently. Lightweight vanilla JavaScript with a clean UI, local persistence, and status tracking — hosted on GitHub Pages.",
    tags: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/Task-Manager/",
    repo: "https://github.com/jerichoontalancpe/Task-Manager",
    preview: "/preview-taskmanager.png",
    color: "from-violet-500/15 to-indigo-500/5",
    border: "border-violet-500/25",
    accent: "#818cf8",
    badge: null,
    badgeColor: "",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">Projects</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            What I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gradient-to-r from-[#38bdf8] to-transparent" />
        </motion.div>

        <div className="grid gap-7">
          {/* Featured first project — full width */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`card-glow overflow-hidden group bg-gradient-to-br ${projects[0].color} border ${projects[0].border}`}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-56 lg:h-auto overflow-hidden img-shine">
                <Image
                  src={projects[0].preview}
                  alt={projects[0].title}
                  width={1280}
                  height={800}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#080d1a]/60 hidden lg:block" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-transparent lg:hidden" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${projects[0].badgeColor}`}>
                    ✦ {projects[0].badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                  {projects[0].title}
                </h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed mb-5">
                  {projects[0].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {projects[0].tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={projects[0].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/25 transition-all flex items-center gap-1.5 hover:-translate-y-0.5"
                  >
                    Live Site
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={projects[0].repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#04070f]/60 border border-[#38bdf8]/15 text-[#64748b] text-sm font-semibold hover:text-white hover:border-[#38bdf8]/40 transition-all flex items-center gap-1.5 hover:-translate-y-0.5"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Remaining projects — 2 col grid */}
          <div className="grid md:grid-cols-2 gap-7">
            {projects.slice(1).map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`card-glow overflow-hidden group flex flex-col bg-gradient-to-br ${project.color} border ${project.border}`}
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden img-shine">
                  <Image
                    src={project.preview}
                    alt={project.title}
                    width={1280}
                    height={800}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-[#080d1a]/30 to-transparent" />
                  {project.badge && (
                    <div className="absolute top-3 left-3">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${project.badgeColor}`}>
                        {project.badge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-bold text-white text-base mb-2 group-hover:text-[#38bdf8] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-[#64748b] text-sm mb-4 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold flex items-center gap-1.5 hover:gap-2 transition-all"
                      style={{ color: project.accent }}
                    >
                      View Project
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#64748b] hover:text-white transition-colors flex items-center gap-1"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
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
