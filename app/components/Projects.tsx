"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Task Manager",
    description: "A web-based task management application for organizing and tracking tasks efficiently.",
    tags: ["Web App", "JavaScript", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/Task-Manager/",
    preview: "/preview-taskmanager.png",
  },
  {
    title: "PLSP CpE Repository",
    description: "An academic repository platform for the Computer Engineering department of PLSP, centralizing course materials and resources.",
    tags: ["Next.js", "Vercel", "Academic"],
    link: "https://plspcoe-repository1.vercel.app/",
    preview: "/preview-plsp.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#111827]/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#3b82f6] text-sm font-medium tracking-widest uppercase mb-2">Projects</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">What I&apos;ve Built</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card overflow-hidden group flex flex-col"
            >
              <div className="relative w-full h-48 overflow-hidden bg-[#0a0f1e]">
                <Image
                  src={project.preview}
                  alt={`${project.title} preview`}
                  width={1280}
                  height={800}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent" />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-[#3b82f6] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#94a3b8] text-sm mb-4 leading-relaxed flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-[#3b82f6]/10 text-[#3b82f6] rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3b82f6] text-sm flex items-center gap-1 hover:gap-2 transition-all w-fit"
                >
                  View Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
