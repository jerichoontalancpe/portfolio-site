"use client";

/* ── SVG sticker elements ──────────────────────────────────── */

export function StarSticker() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* White die-cut border */}
      <polygon
        points="40,4 50,28 76,28 55,46 63,72 40,56 17,72 25,46 4,28 30,28"
        fill="white"
        stroke="white"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Chrome fill */}
      <defs>
        <linearGradient id="chrome1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5f5f5" />
          <stop offset="30%" stopColor="#c8c8c8" />
          <stop offset="60%" stopColor="#1a1a1a" />
          <stop offset="100%" stopColor="#6e6e6e" />
        </linearGradient>
      </defs>
      <polygon
        points="40,4 50,28 76,28 55,46 63,72 40,56 17,72 25,46 4,28 30,28"
        fill="url(#chrome1)"
        stroke="#e0e0e0"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function HireMeSticker() {
  return (
    <svg width="110" height="110" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* White border ring */}
      <circle cx="55" cy="55" r="52" fill="white" />
      <circle cx="55" cy="55" r="48" fill="#1a1a1a" />
      <circle cx="55" cy="55" r="38" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 3" />
      {/* Text on path */}
      <defs>
        <path id="circlePath" d="M 55,55 m -32,0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0" />
      </defs>
      <text fontSize="9.5" fill="white" letterSpacing="3.5" fontFamily="'SF Mono', monospace" fontWeight="600">
        <textPath href="#circlePath">HIRE ME · HIRE ME · HIRE ME ·</textPath>
      </text>
      {/* Center star */}
      <polygon points="55,42 58,51 68,51 60,57 63,67 55,61 47,67 50,57 42,51 52,51" fill="white" />
    </svg>
  );
}

export function ListeningSticker({ song = "Somewhere Only We Know", artist = "Keane" }: { song?: string; artist?: string }) {
  return (
    <svg width="180" height="68" viewBox="0 0 180 68" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Card body */}
      <rect width="180" height="68" rx="10" fill="white" />
      <rect x="0.5" y="0.5" width="179" height="67" rx="9.5" stroke="#e5e5e5" />
      {/* Vinyl icon */}
      <circle cx="34" cy="34" r="22" fill="#1a1a1a" />
      <circle cx="34" cy="34" r="14" fill="#2d2d2d" />
      <circle cx="34" cy="34" r="6" fill="#1a1a1a" />
      <circle cx="34" cy="34" r="2.5" fill="white" />
      {/* Grooves */}
      <circle cx="34" cy="34" r="10" fill="none" stroke="#3a3a3a" strokeWidth="1" />
      <circle cx="34" cy="34" r="17" fill="none" stroke="#2a2a2a" strokeWidth="1" />
      {/* Text */}
      <text x="66" y="23" fontSize="9" fill="#a0a0a0" fontFamily="'SF Mono', monospace" letterSpacing="1">NOW PLAYING</text>
      <text x="66" y="40" fontSize="11.5" fill="#1a1a1a" fontFamily="Inter, sans-serif" fontWeight="600">
        {song.length > 16 ? song.slice(0, 16) + "…" : song}
      </text>
      <text x="66" y="56" fontSize="10" fill="#6a6a6a" fontFamily="Inter, sans-serif">{artist}</text>
      {/* Sound bars */}
      <rect x="155" y="30" width="4" height="10" rx="2" fill="#1a1a1a">
        <animate attributeName="height" values="4;14;8;14;4" dur="1.1s" repeatCount="indefinite" />
        <animate attributeName="y" values="33;27;31;27;33" dur="1.1s" repeatCount="indefinite" />
      </rect>
      <rect x="162" y="26" width="4" height="18" rx="2" fill="#1a1a1a">
        <animate attributeName="height" values="18;6;18;10;18" dur="0.9s" repeatCount="indefinite" />
        <animate attributeName="y" values="26;32;26;30;26" dur="0.9s" repeatCount="indefinite" />
      </rect>
      <rect x="169" y="29" width="4" height="12" rx="2" fill="#1a1a1a">
        <animate attributeName="height" values="8;16;4;16;8" dur="1.3s" repeatCount="indefinite" />
        <animate attributeName="y" values="31;27;35;27;31" dur="1.3s" repeatCount="indefinite" />
      </rect>
    </svg>
  );
}

export function LocationSticker() {
  return (
    <svg width="130" height="52" viewBox="0 0 130 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="130" height="52" rx="26" fill="white" />
      <rect x="0.5" y="0.5" width="129" height="51" rx="25.5" stroke="#e5e5e5" />
      {/* Pin */}
      <circle cx="26" cy="22" r="7" fill="#1a1a1a" />
      <path d="M26 29 L26 36" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="26" cy="22" r="3" fill="white" />
      <text x="42" y="20" fontSize="9" fill="#a0a0a0" fontFamily="'SF Mono', monospace" letterSpacing="1">BASED IN</text>
      <text x="42" y="37" fontSize="11" fill="#1a1a1a" fontFamily="Inter, sans-serif" fontWeight="600">Laguna, PH</text>
    </svg>
  );
}

export function AvailableSticker() {
  return (
    <svg width="140" height="52" viewBox="0 0 140 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="140" height="52" rx="4" fill="#1a1a1a" />
      <text x="18" y="22" fontSize="8.5" fill="#a0a0a0" fontFamily="'SF Mono', monospace" letterSpacing="1.5">STATUS</text>
      <circle cx="18" cy="36" r="4" fill="white">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
      </circle>
      <text x="28" y="40" fontSize="11" fill="white" fontFamily="Inter, sans-serif" fontWeight="600">Open to Work</text>
    </svg>
  );
}

export function SkillsSticker() {
  const skills = ["AWS", "React", "Next.js", "Figma", "CCNA"];
  return (
    <svg width="160" height="90" viewBox="0 0 160 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="160" height="90" rx="8" fill="white" />
      <rect x="0.5" y="0.5" width="159" height="89" rx="7.5" stroke="#e5e5e5" />
      <text x="12" y="22" fontSize="8.5" fill="#a0a0a0" fontFamily="'SF Mono', monospace" letterSpacing="1.5">TOP SKILLS</text>
      {skills.map((s, i) => (
        <g key={s}>
          <rect
            x={12 + (i % 3) * 48}
            y={30 + Math.floor(i / 3) * 28}
            width="42"
            height="20"
            rx="2"
            fill="#f5f5f5"
            stroke="#e5e5e5"
          />
          <text
            x={33 + (i % 3) * 48}
            y={44 + Math.floor(i / 3) * 28}
            fontSize="8.5"
            fill="#1a1a1a"
            fontFamily="'SF Mono', monospace"
            textAnchor="middle"
          >{s}</text>
        </g>
      ))}
    </svg>
  );
}

export function DeskDoodleSticker() {
  return (
    <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* White border */}
      <circle cx="45" cy="45" r="43" fill="white" />
      <circle cx="45" cy="45" r="40" fill="#f5f5f5" stroke="#e5e5e5" />
      {/* Monitor */}
      <rect x="22" y="28" width="46" height="30" rx="3" fill="white" stroke="#1a1a1a" strokeWidth="2" />
      <rect x="26" y="32" width="38" height="22" rx="1" fill="#1a1a1a" />
      {/* Code lines on screen */}
      <rect x="29" y="36" width="18" height="2" rx="1" fill="#6e6e6e" />
      <rect x="29" y="41" width="26" height="2" rx="1" fill="#4e4e4e" />
      <rect x="29" y="46" width="14" height="2" rx="1" fill="#6e6e6e" />
      {/* Stand */}
      <rect x="40" y="58" width="10" height="6" rx="1" fill="#1a1a1a" />
      <rect x="33" y="63" width="24" height="3" rx="1.5" fill="#1a1a1a" />
      {/* Coffee cup */}
      <rect x="62" y="52" width="12" height="10" rx="2" fill="white" stroke="#1a1a1a" strokeWidth="1.5" />
      <path d="M74 56 Q78 56 78 59 Q78 62 74 62" stroke="#1a1a1a" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
