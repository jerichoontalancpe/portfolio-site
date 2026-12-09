"use client";
import { motion } from "framer-motion";

const cards = [
  {
    label: "Cloud & Pre-Sales",
    desc: "AWS environments, solution design, BANTC frameworks, cost estimation",
    border: "rgba(88,166,255,0.2)",
  },
  {
    label: "IT Infrastructure",
    desc: "System admin, networking, hardware maintenance, cloud support",
    border: "rgba(88,166,255,0.2)",
  },
  {
    label: "Educator",
    desc: "CpE instructor at PLSP — 100+ students, networking and system labs",
    border: "rgba(88,166,255,0.2)",
  },
  {
    label: "Graphic Design",
    desc: "Visual branding, infographics, and print content for organizations",
    border: "rgba(88,166,255,0.2)",
  },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-14 items-start">
          {/* Bio — 3 cols */}
          <motion.div {...reveal} className="lg:col-span-3 space-y-5">
            <p className="section-label">About</p>
            <h2 className="text-3xl font-bold" style={{ color: "var(--text)" }}>
              Who I Am
            </h2>

            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              I&apos;m a{" "}
              <span style={{ color: "var(--text-soft)" }}>Computer Engineering graduate</span>{" "}
              from Pamantasan ng Lungsod ng San Pablo with a background spanning cloud support,
              pre-sales engineering, and academic instruction.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              Currently a{" "}
              <span style={{ color: "var(--blue)" }}>
                Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC
              </span>{" "}
              in BGC Taguig — bridging the gap between technical complexity and practical
              business value: designing cloud architectures, developing BANTC frameworks,
              and scoping enterprise solutions.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>
              Outside the enterprise world, I bring a creative edge through graphic design and
              have built real-world platforms — from academic repositories to environmental
              monitoring portals.
            </p>

            {/* Contact row */}
            <div
              className="pt-5 mt-2 flex flex-wrap gap-5 text-sm"
              style={{ borderTop: "1px solid var(--border-soft)" }}
            >
              {[
                { label: "jerichoontalancpe@gmail.com", href: "mailto:jerichoontalancpe@gmail.com" },
                { label: "0970 139 0045" },
                { label: "BGC Taguig · Victoria, Laguna" },
              ].map(({ label, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    style={{ color: "var(--blue)" }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.75")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")
                    }
                  >
                    {label}
                  </a>
                ) : (
                  <span key={label} style={{ color: "var(--text-muted)" }}>
                    {label}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Cards — 2 cols */}
          <div className="lg:col-span-2 grid grid-cols-1 gap-3">
            {cards.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" as const }}
                className="card p-5"
              >
                <p
                  className="text-sm font-semibold mb-1.5"
                  style={{ color: "var(--text)" }}
                >
                  {c.label}
                </p>
                <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                  {c.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
