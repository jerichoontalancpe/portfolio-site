"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("jerichoontalancpe@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="max-w-xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label mb-3">Contact</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Let&apos;s Connect
            </h2>
            <p className="mb-10 leading-relaxed" style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Open to new opportunities, consulting engagements, or a good conversation
              about cloud, tech, or design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card p-7 text-left"
          >
            {/* Email row */}
            <div
              className="flex items-center justify-between gap-3 rounded px-4 py-3 mb-4"
              style={{ background: "var(--bg-3)", border: "1px solid var(--border)" }}
            >
              <span className="text-sm truncate" style={{ color: "var(--text-soft)" }}>
                jerichoontalancpe@gmail.com
              </span>
              <button
                onClick={copy}
                className="text-xs px-3 py-1.5 rounded transition-colors shrink-0"
                style={{
                  fontFamily: "'SF Mono', monospace",
                  color: copied ? "var(--green)" : "var(--blue)",
                  border: copied ? "1px solid rgba(63,185,80,0.3)" : "1px solid rgba(88,166,255,0.3)",
                  background: "transparent",
                }}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <a
              href="mailto:jerichoontalancpe@gmail.com"
              className="flex items-center justify-center gap-2 w-full py-3 rounded text-sm font-medium transition-opacity mb-3"
              style={{ background: "var(--blue)", color: "var(--bg)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.85")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
            >
              Send an Email
            </a>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/" },
                { label: "GitHub",   href: "https://github.com/jerichoontalancpe" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center py-2.5 rounded text-sm transition-colors"
                  style={{
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                    background: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(88,166,255,0.3)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)";
                  }}
                >
                  {label}
                </a>
              ))}
            </div>

            <p
              className="text-xs text-center mt-5"
              style={{ color: "var(--text-muted)" }}
            >
              BGC Taguig, Philippines · 0970 139 0045
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
