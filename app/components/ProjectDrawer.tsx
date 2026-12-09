"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
  preview?: string;
  year: string;
  role: string;
};

export default function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          {/* Card */}
          <motion.div
            key="drawer"
            className="drawer-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
          >
            {/* Image */}
            {project.preview && (
              <div className="relative w-full overflow-hidden" style={{ height: 220 }}>
                <Image
                  src={project.preview}
                  alt={project.title}
                  fill
                  className="object-cover object-top"
                  sizes="680px"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 50%, rgba(255,255,255,0.95) 100%)",
                  }}
                />
              </div>
            )}

            <div className="p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p
                    className="text-xs mb-2"
                    style={{
                      fontFamily: "'SF Mono', 'Fira Code', monospace",
                      color: "#a0a0a0",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {project.year} — {project.role}
                  </p>
                  <h2
                    className="text-xl font-semibold leading-snug"
                    style={{ color: "#1a1a1a" }}
                  >
                    {project.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full border transition-colors"
                  style={{
                    borderColor: "#e5e5e5",
                    color: "#a0a0a0",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "#1a1a1a";
                    (e.currentTarget as HTMLButtonElement).style.color = "white";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "#1a1a1a";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = "#a0a0a0";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "#e5e5e5";
                  }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: "#e5e5e5", marginBottom: "1.5rem" }} />

              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "#3a3a3a" }}
              >
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-7">
                {project.tags.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-sm transition-all"
                    style={{
                      background: "#1a1a1a",
                      color: "white",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.8")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
                  >
                    View Live
                    <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                      <path d="M1 10L10 1M10 1H3M10 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-sm border transition-all"
                    style={{
                      background: "white",
                      color: "#1a1a1a",
                      borderColor: "#e5e5e5",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "#1a1a1a")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "#e5e5e5")}
                  >
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
