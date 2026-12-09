"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const designs = [
  {
    src: "/graphics1.jpg",
    alt: "Social Media Graphics Collection",
    label: "Social Media Graphics",
    desc: "Academic & organizational visual content",
    category: "Digital",
  },
  {
    src: "/graphics2.png",
    alt: "Lanyard & Branding Design",
    label: "Lanyard & Branding",
    desc: "Branded merchandise for academic organizations",
    category: "Print",
  },
  {
    src: "/kare-1.png",
    alt: "Kare Gradient Logo 1",
    label: "Kare Gradient – Logo",
    desc: "Brand logo design with gradient treatment",
    category: "Branding",
  },
  {
    src: "/kare-2.png",
    alt: "Kare Gradient Logo 2",
    label: "Kare Gradient – Variant 2",
    desc: "Brand logo design with gradient treatment",
    category: "Branding",
  },
  {
    src: "/kare-3.png",
    alt: "Kare Gradient Logo 3",
    label: "Kare Gradient – Variant 3",
    desc: "Brand logo design with gradient treatment",
    category: "Branding",
  },
  {
    src: "/kare-4.png",
    alt: "Kare Gradient Logo 4",
    label: "Kare Gradient – Variant 4",
    desc: "Brand logo design with gradient treatment",
    category: "Branding",
  },
  {
    src: "/brochure-1.jpg",
    alt: "Brochure Design Page 1",
    label: "Brochure Design – Front",
    desc: "Print-ready brochure layout and design",
    category: "Print",
  },
  {
    src: "/brochure-2.jpg",
    alt: "Brochure Design Page 2",
    label: "Brochure Design – Back",
    desc: "Print-ready brochure layout and design",
    category: "Print",
  },
  {
    src: "/jacket-design.png",
    alt: "Jacket Design",
    label: "Jacket Design",
    desc: "Apparel graphic design for student organizations",
    category: "Print",
  },
];

const categories = ["All", "Digital", "Print", "Branding"];

export default function Design() {
  const [selected, setSelected] = useState<null | typeof designs[0]>(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? designs : designs.filter((d) => d.category === filter);

  return (
    <section id="design" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080d1a]/40 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="section-label mb-3">Creative Work</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Design <span className="gradient-text">Portfolio</span>
          </h2>
          <div className="mt-4 h-px w-20 bg-gradient-to-r from-[#38bdf8] to-transparent" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex gap-2 mb-10 flex-wrap"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? "bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/40"
                  : "text-[#64748b] border border-[#38bdf8]/10 hover:text-white hover:border-[#38bdf8]/25"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((design, i) => (
            <motion.button
              key={design.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => setSelected(design)}
              className="card-glow overflow-hidden group text-left relative"
            >
              <div className="relative overflow-hidden img-shine aspect-video">
                <Image
                  src={design.src}
                  alt={design.alt}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04070f] via-transparent to-transparent opacity-70" />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-[#04070f]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-sm font-semibold flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                    View
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white leading-snug">{design.label}</p>
                    <p className="text-[#64748b] text-xs mt-0.5">{design.desc}</p>
                  </div>
                  <span className="tag shrink-0 ml-2">{design.category}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(4,7,15,0.95)" }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="card overflow-hidden">
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  width={1200}
                  height={800}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-white">{selected.label}</p>
                    <p className="text-[#64748b] text-sm">{selected.desc}</p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="p-2 text-[#64748b] hover:text-white transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
