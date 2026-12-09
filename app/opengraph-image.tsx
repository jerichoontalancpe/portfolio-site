import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Jericho Ontalan — Pre-Sales Technical Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Dot-matrix pattern via repeated divs approximation — use SVG */}
        <svg
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#d4d4d4" />
            </pattern>
          </defs>
          <rect width="1200" height="630" fill="url(#dots)" />
        </svg>

        {/* Top rule */}
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
            {/* Logo mark */}
            <div
              style={{
                width: 44, height: 44,
                borderRadius: 8,
                border: "1.5px solid #d0d0d0",
                background: "#fafafa",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 700, color: "#111",
                letterSpacing: "-0.02em",
              }}
            >
              JO
            </div>
            <span style={{ fontSize: 15, color: "#888", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              portfolio
            </span>
          </div>

          {/* Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 72, fontWeight: 800, color: "#111", letterSpacing: "-0.04em", lineHeight: 1 }}>
              Jericho Ontalan.
            </div>
            <div style={{ fontSize: 26, color: "#888", fontWeight: 400, letterSpacing: "-0.01em" }}>
              Pre-Sales Technical Engineer
            </div>
            <div style={{ fontSize: 18, color: "#bbb", marginTop: 4 }}>
              Stellar IT Consulting Services OPC · BGC Taguig
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 32,
            borderTop: "1px solid #e8e8e8",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 32 }}>
            {[
              { label: "Cloud Solutions" },
              { label: "IT Infrastructure" },
              { label: "Graphic Design" },
              { label: "Education" },
            ].map(({ label }) => (
              <div
                key={label}
                style={{
                  fontSize: 13,
                  color: "#aaa",
                  padding: "4px 12px",
                  border: "1px solid #e0e0e0",
                  borderRadius: 4,
                  background: "#fafafa",
                  fontFamily: "monospace",
                  letterSpacing: "0.03em",
                }}
              >
                {label}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 14, color: "#bbb", letterSpacing: "0.06em" }}>
            portfolio-site-green-nine.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
