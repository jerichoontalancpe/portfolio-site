"use client";

const links = [
  { label: "Email",    href: "mailto:jerichoontalancpe@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/" },
  { label: "GitHub",   href: "https://github.com/jerichoontalancpe" },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-soft)", padding: "2rem 0" }}>
      <div
        className="container flex flex-col sm:flex-row items-center justify-between gap-3"
        style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}
      >
        <span>Jericho Ontalan · Pre-Sales Technical Engineer</span>
        <div className="flex gap-5">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              style={{ color: "var(--text-muted)", textDecoration: "none" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--text-muted)")}
            >
              {label}
            </a>
          ))}
        </div>
        <span>© 2026 · Built with Next.js</span>
      </div>
    </footer>
  );
}
