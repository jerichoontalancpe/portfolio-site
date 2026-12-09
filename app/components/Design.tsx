"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const designs = [
  { src: "/graphics1.jpg",     alt: "Social Media Graphics",   label: "Social Media Graphics",    category: "Digital" },
  { src: "/graphics2.png",     alt: "Lanyard & Branding",      label: "Lanyard & Branding",        category: "Print" },
  { src: "/kare-1.png",        alt: "Kare Logo Variant 1",     label: "Kare Gradient – Logo",      category: "Branding" },
  { src: "/kare-2.png",        alt: "Kare Logo Variant 2",     label: "Kare Gradient – Variant 2", category: "Branding" },
  { src: "/kare-3.png",        alt: "Kare Logo Variant 3",     label: "Kare Gradient – Variant 3", category: "Branding" },
  { src: "/kare-4.png",        alt: "Kare Logo Variant 4",     label: "Kare Gradient – Variant 4", category: "Branding" },
  { src: "/brochure-1.jpg",    alt: "Brochure Front",          label: "Brochure Design – Front",   category: "Print" },
  { src: "/brochure-2.jpg",    alt: "Brochure Back",           label: "Brochure Design – Back",    category: "Print" },
  { src: "/jacket-design.png", alt: "Jacket Design",           label: "Jacket Design",             category: "Print" },
];

const filters = ["All", "Digital", "Print", "Branding"];

export default function Design() {
  const [filter, setFilter]   = useState("All");
  const [lightbox, setLightbox] = useState<typeof designs[0] | null>(null);

  const visible = filter === "All" ? designs : designs.filter((d) => d.category === filter);

  return (
    <section id="design" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="section-label">Creative Work</p>
          <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
            Design Portfolio
          </h2>
        </motion.div>

        {/* Filters */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-4 py-1.5 rounded text-sm transition-all"
              style={{
                background: filter === f ? "rgba(88,166,255,0.12)" : "transparent",
                color: filter === f ? "var(--blue)" : "var(--text-muted)",
                border: filter === f ? "1px solid rgba(88,166,255,0.3)" : "1px solid var(--border)",
                fontFamily: "'SF Mono', monospace",
                fontSize: "0.75rem",
              }}
              onMouseEnter={(e) => {
                if (filter !== f) (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(88,166,255,0.2)";
              }}
              onMouseLeave={(e) => {
                if (filter !== f) (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {visible.map((d, i) => (
            <motion.button
              key={d.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              onClick={() => setLightbox(d)}
              className="card overflow-hidden group text-left"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={d.src}
                  alt={d.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ background: "rgba(13,17,23,0.6)" }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="1.5">
                    <circle cx="9" cy="9" r="6" />
                    <path d="M14 14l4 4" strokeLinecap="round" />
                    <path d="M9 6v6M6 9h6" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
              <div className="px-4 py-3 flex items-center justify-between">
                <p className="text-xs font-medium truncate" style={{ color: "var(--text-soft)" }}>
                  {d.label}
                </p>
                <span className="chip ml-2 shrink-0">{d.category}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: "rgba(13,17,23,0.92)", backdropFilter: "blur(8px)" }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="card overflow-hidden max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <p className="text-sm font-medium" style={{ color: "var(--text)" }}>
                  {lightbox.label}
                </p>
                <button
                  onClick={() => setLightbox(null)}
                  className="p-1.5 rounded transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)")}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M1 1l12 12M13 1L1 13" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
