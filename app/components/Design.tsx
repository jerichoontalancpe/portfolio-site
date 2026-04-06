"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const designs = [
  { src: "/graphics1.jpg", alt: "Social Media Graphics Collection", label: "Social Media Graphics", desc: "Academic & organizational visual content" },
  { src: "/graphics2.png", alt: "Lanyard & Branding Design", label: "Lanyard & Branding Design", desc: "Branded merchandise for academic organizations" },
  { src: "/kare-1.png", alt: "Kare Gradient Logo 1", label: "Kare Gradient – Logo Design", desc: "Brand logo design with gradient treatment" },
  { src: "/kare-2.png", alt: "Kare Gradient Logo 2", label: "Kare Gradient – Variant 2", desc: "Brand logo design with gradient treatment" },
  { src: "/kare-3.png", alt: "Kare Gradient Logo 3", label: "Kare Gradient – Variant 3", desc: "Brand logo design with gradient treatment" },
  { src: "/kare-4.png", alt: "Kare Gradient Logo 4", label: "Kare Gradient – Variant 4", desc: "Brand logo design with gradient treatment" },
  { src: "/brochure-1.jpg", alt: "Brochure Design Page 1", label: "Brochure Design – Page 1", desc: "Print-ready brochure layout and design" },
  { src: "/brochure-2.jpg", alt: "Brochure Design Page 2", label: "Brochure Design – Page 2", desc: "Print-ready brochure layout and design" },
  { src: "/jacket-design.png", alt: "Jacket Design", label: "Jacket Design", desc: "Custom jacket design for academic organization" },
];

export default function Design() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="design" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#3b82f6] text-sm font-medium tracking-widest uppercase mb-2">Design Work</p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Graphics & Infographics</h2>
        <p className="text-[#94a3b8] mb-12 max-w-xl">
          Beyond engineering, I create visual content — social media graphics, event materials,
          and branded merchandise for academic organizations. Click to view full size.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {designs.map((d, i) => (
          <motion.button
            key={i}
            onClick={() => setLightbox(i)}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="card overflow-hidden group text-left cursor-pointer w-full"
          >
            <div className="relative overflow-hidden">
              <Image
                src={d.src}
                alt={d.alt}
                width={800}
                height={600}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-sm font-medium bg-[#3b82f6]/80 px-4 py-2 rounded-full">
                  🔍 View Full Size
                </span>
              </div>
            </div>
            <div className="p-4">
              <p className="font-medium">{d.label}</p>
              <p className="text-[#94a3b8] text-sm mt-1">{d.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-10 right-0 text-white hover:text-[#3b82f6] text-sm"
              >
                ✕ Close
              </button>
              <Image
                src={designs[lightbox].src}
                alt={designs[lightbox].alt}
                width={1200}
                height={900}
                className="w-full h-auto rounded-xl object-contain max-h-[80vh]"
              />
              <p className="text-center text-[#94a3b8] mt-4 text-sm">{designs[lightbox].label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
