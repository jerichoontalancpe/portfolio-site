"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDrawer, { type Project } from "./ProjectDrawer";
import WorkIndex from "./WorkIndex";
import {
  StarSticker, HireMeSticker, ListeningSticker,
  LocationSticker, AvailableSticker, SkillsSticker, DeskDoodleSticker,
} from "./Stickers";

/* ── Projects ───────────────────────────────────────────────── */
const PROJECTS: Project[] = [
  {
    id: "laguna",
    title: "Laguna Lake Water Quality Monitoring Portal",
    description: "Multi-page web app visualizing water quality data from the LLDA Q2 2026 Quarterly Report across 16 active lake stations on Laguna de Bay. Features an interactive Leaflet map, parameter filter, trend charts, and sortable station tables — benchmarked against DENR Class C standards.",
    tags: ["HTML/CSS/JS", "Leaflet.js", "Data Viz", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/laguna-lake-monitoring/",
    repo: "https://github.com/jerichoontalancpe/laguna-lake-monitoring",
    preview: "/preview-laguna.png",
    year: "2026", role: "Full-Stack · Environmental Data",
  },
  {
    id: "plsp",
    title: "PLSP CpE Repository System",
    description: "Full-stack academic repository platform for the College of Engineering at PLSP, centralizing Capstone, MOR, and Design projects. Built with React + Node.js/Express + SQLite, with admin CRUD, PDF management, and advanced search & filtering.",
    tags: ["React", "Node.js", "Express", "SQLite"],
    link: "https://plspcoe-repository1.vercel.app/",
    repo: "https://github.com/jerichoontalancpe/PLSPCOERepository1",
    preview: "/preview-plsp.png",
    year: "2025", role: "Full-Stack · Academic Platform",
  },
  {
    id: "tasks",
    title: "Task Manager",
    description: "Web-based task management application for organizing and tracking tasks efficiently. Lightweight vanilla JavaScript with a clean UI, local persistence, and status tracking.",
    tags: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/Task-Manager/",
    repo: "https://github.com/jerichoontalancpe/Task-Manager",
    preview: "/preview-taskmanager.png",
    year: "2024", role: "Front-End · Productivity",
  },
];

/* ── Desk item definitions ──────────────────────────────────── */
type ItemDef = {
  id: string;
  xPct: number; yPct: number; rotate: number; zIndex: number;
  kind: "project" | "sticker";
  projectId?: string;
  sticker?: string;
};

// Layout intent:
// Cards — centered horizontal row, vertically in the middle third of the screen.
//   Each card is 204px wide. At 1440px wide:
//   Left card  starts at ~18% (~260px)
//   Center card starts at ~40% (~576px)
//   Right card  starts at ~62% (~893px)
//   All cards sit around 30% from the top so they're clearly visible.
// Stickers — placed in corners and margins, framing the cards without overlapping them.
const INITIAL: ItemDef[] = [
  // ── Project cards: clean horizontal row, center of desk ──
  { id: "p-laguna",   kind: "project", projectId: "laguna",   xPct: 0.17, yPct: 0.28, rotate: -1.5, zIndex: 1 },
  { id: "p-plsp",     kind: "project", projectId: "plsp",     xPct: 0.40, yPct: 0.26, rotate:  0.8, zIndex: 2 },
  { id: "p-tasks",    kind: "project", projectId: "tasks",    xPct: 0.63, yPct: 0.29, rotate: -0.6, zIndex: 3 },

  // ── Stickers: corners and margins, framing the desk ──

  // Top-left corner area — "Desk Doodle" and "Skills"
  { id: "s-doodle",   kind: "sticker", sticker: "doodle",     xPct: 0.04, yPct: 0.11, rotate:  3,   zIndex: 4 },
  { id: "s-skills",   kind: "sticker", sticker: "skills",     xPct: 0.04, yPct: 0.60, rotate: -2,   zIndex: 5 },

  // Top-right corner area — "Available" badge
  { id: "s-avail",    kind: "sticker", sticker: "avail",      xPct: 0.82, yPct: 0.10, rotate:  2,   zIndex: 6 },

  // Right side, below cards — "Hire Me" stamp
  { id: "s-hire",     kind: "sticker", sticker: "hire",       xPct: 0.84, yPct: 0.44, rotate: -5,   zIndex: 7 },

  // Bottom-center area — "Now Playing" and "Location"
  { id: "s-listen",   kind: "sticker", sticker: "listen",     xPct: 0.36, yPct: 0.72, rotate:  1.5, zIndex: 8 },
  { id: "s-location", kind: "sticker", sticker: "location",   xPct: 0.62, yPct: 0.74, rotate: -2.5, zIndex: 9 },

  // Top-center, above the row — chrome star accent
  { id: "s-star",     kind: "sticker", sticker: "star",       xPct: 0.56, yPct: 0.11, rotate: 15,   zIndex: 10 },
];

/* ── Polaroid ───────────────────────────────────────────────── */
function Polaroid({ project }: { project: Project }) {
  return (
    <div className="polaroid" style={{ width: 204, background: "#fff", cursor: "pointer" }}>
      <div style={{ width: 204, height: 144, overflow: "hidden", background: "#f5f5f5" }}>
        {project.preview
          ? <Image src={project.preview} alt={project.title} width={204} height={144} className="w-full h-full object-cover object-top" draggable={false} style={{ pointerEvents: "none" }} />
          : <div style={{ width: "100%", height: "100%", background: "#efefef" }} />}
      </div>
      <div style={{ padding: "10px 13px 15px" }}>
        <p style={{ fontSize: 11.5, fontWeight: 600, color: "#1a1a1a", lineHeight: 1.35, fontFamily: "Inter, sans-serif" }}>{project.title}</p>
        <p style={{ fontSize: 9.5, color: "#a0a0a0", marginTop: 3, fontFamily: "'SF Mono', monospace" }}>{project.year}</p>
      </div>
    </div>
  );
}

/* ── Sticker renderer ───────────────────────────────────────── */
function Sticker({ name }: { name: string }) {
  if (name === "star")     return <div className="sticker"><StarSticker /></div>;
  if (name === "hire")     return <div className="sticker"><HireMeSticker /></div>;
  if (name === "listen")   return <div className="sticker"><ListeningSticker /></div>;
  if (name === "location") return <div className="sticker"><LocationSticker /></div>;
  if (name === "avail")    return <div className="sticker"><AvailableSticker /></div>;
  if (name === "skills")   return <div className="sticker"><SkillsSticker /></div>;
  if (name === "doodle")   return <div className="sticker"><DeskDoodleSticker /></div>;
  return null;
}

/* ── Desk hint (fades after 4s) ─────────────────────────────── */
function DeskHint() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 4000);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: "fixed",
            bottom: 68,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(255,255,255,0.9)",
            border: "1px solid #e5e5e5",
            borderRadius: 20,
            padding: "6px 16px",
            pointerEvents: "none",
            zIndex: 80,
            backdropFilter: "blur(6px)",
          }}
        >
          <span style={{ fontSize: 10, fontFamily: "'SF Mono', monospace", color: "#8a8a8a", letterSpacing: "0.08em" }}>
            drag cards · click to open · use Work Index for full view
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Desk ───────────────────────────────────────────────────── */
export default function Desk() {
  const [vw, setVw] = useState(1440);
  const [vh, setVh] = useState(900);
  const [items, setItems] = useState<ItemDef[]>(INITIAL);
  const [topZ, setTopZ] = useState(20);
  const [mode, setMode] = useState<"neat" | "chaos">("neat");
  const [gravityOn, setGravityOn] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [showIndex, setShowIndex] = useState(false);

  const gravityRef = useRef<{ runner: unknown; engine: unknown } | null>(null);
  const bodiesRef  = useRef<Map<string, unknown>>(new Map());
  const rafRef     = useRef<number>(0);
  const dragging   = useRef<{ id: string; sx: number; sy: number; ix: number; iy: number; moved: boolean } | null>(null);

  /* viewport */
  useEffect(() => {
    const m = () => { setVw(window.innerWidth); setVh(window.innerHeight); };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  /* drag */
  const onDown = useCallback((e: React.PointerEvent, id: string) => {
    if (gravityOn) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const it = items.find((i) => i.id === id)!;
    const nz = topZ + 1;
    setTopZ(nz);
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, zIndex: nz } : i));
    dragging.current = { id, sx: e.clientX, sy: e.clientY, ix: it.xPct * vw, iy: it.yPct * vh, moved: false };
  }, [gravityOn, items, topZ, vw, vh]);

  const onMove = useCallback((e: React.PointerEvent, id: string) => {
    if (!dragging.current || dragging.current.id !== id) return;
    const dx = e.clientX - dragging.current.sx;
    const dy = e.clientY - dragging.current.sy;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) dragging.current.moved = true;
    setItems((prev) => prev.map((i) => i.id === id
      ? { ...i, xPct: (dragging.current!.ix + dx) / vw, yPct: (dragging.current!.iy + dy) / vh }
      : i));
  }, [vw, vh]);

  const onUp = useCallback((e: React.PointerEvent, id: string, project?: Project) => {
    if (!dragging.current || dragging.current.id !== id) return;
    const moved = dragging.current.moved;
    dragging.current = null;
    if (!moved && project) setOpenProject(project);
  }, []);

  /* gravity */
  useEffect(() => {
    if (!gravityOn) {
      if (gravityRef.current) {
        import("matter-js").then(({ Runner, Engine }) => {
          if (!gravityRef.current) return;
          Runner.stop(gravityRef.current.runner as ReturnType<typeof Runner.create>);
          Engine.clear(gravityRef.current.engine as ReturnType<typeof Engine.create>);
          gravityRef.current = null;
        });
        cancelAnimationFrame(rafRef.current);
      }
      return;
    }
    import("matter-js").then(({ Engine, Runner, Bodies, Body, World }) => {
      const engine = Engine.create({ gravity: { y: 1.8 } });
      const runner = Runner.create();
      const floor = Bodies.rectangle(vw / 2, vh + 25, vw * 2, 50, { isStatic: true });
      const wallL = Bodies.rectangle(-25, vh / 2, 50, vh * 2, { isStatic: true });
      const wallR = Bodies.rectangle(vw + 25, vh / 2, 50, vh * 2, { isStatic: true });
      World.add(engine.world, [floor, wallL, wallR]);
      bodiesRef.current.clear();
      items.forEach((item) => {
        const w = item.kind === "project" ? 204 : 110;
        const h = item.kind === "project" ? 184 : 110;
        const body = Bodies.rectangle(item.xPct * vw + w / 2, item.yPct * vh + h / 2, w, h, {
          restitution: 0.42, friction: 0.38, frictionAir: 0.018,
          angle: (item.rotate * Math.PI) / 180,
        });
        (body as unknown as { _itemId: string })._itemId = item.id;
        bodiesRef.current.set(item.id, body);
        World.add(engine.world, body);
      });
      gravityRef.current = { engine, runner };
      Runner.run(runner, engine);
      const sync = () => {
        setItems((prev) => prev.map((item) => {
          const b = bodiesRef.current.get(item.id) as { position: { x: number; y: number }; angle: number } | undefined;
          if (!b) return item;
          const w = item.kind === "project" ? 204 : 110;
          const h = item.kind === "project" ? 184 : 110;
          return { ...item, xPct: (b.position.x - w / 2) / vw, yPct: (b.position.y - h / 2) / vh, rotate: (b.angle * 180) / Math.PI };
        }));
        rafRef.current = requestAnimationFrame(sync);
      };
      rafRef.current = requestAnimationFrame(sync);
    });
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gravityOn]);

  const fling = useCallback((id: string) => {
    if (!gravityOn) return;
    import("matter-js").then(({ Body }) => {
      const body = bodiesRef.current.get(id) as { position: { x: number; y: number } } | undefined;
      if (!body) return;
      (Body as unknown as { applyForce: (b: unknown, pos: unknown, force: unknown) => void }).applyForce(
        body, body.position,
        { x: (Math.random() - 0.5) * 0.1, y: -0.14 }
      );
    });
  }, [gravityOn]);

  const reset = useCallback(() => {
    setGravityOn(false);
    setMode("neat");
    cancelAnimationFrame(rafRef.current);
    setTimeout(() => setItems(INITIAL.map((i) => ({ ...i }))), 60);
  }, []);

  const toggleChaos = useCallback(() => {
    setMode((m) => {
      const next = m === "neat" ? "chaos" : "neat";
      setGravityOn(next === "chaos");
      return next;
    });
  }, []);

  return (
    <>
      {/* ── Desktop canvas ──────────────────────────────────── */}
      <div
        className="desk-canvas-wrap desk-surface"
        style={{ position: "fixed", inset: 0, overflow: "hidden" }}
      >
        {items.map((item) => {
          const project = item.kind === "project" ? PROJECTS.find((p) => p.id === item.projectId) : undefined;
          return (
            <div
              key={item.id}
              className="desk-item"
              style={{
                left: item.xPct * vw,
                top:  item.yPct * vh,
                transform: `rotate(${item.rotate}deg)`,
                zIndex: item.zIndex,
                transition: gravityOn ? "none" : "box-shadow 0.2s",
              }}
              onPointerDown={(e) => { if (gravityOn) { fling(item.id); return; } onDown(e, item.id); }}
              onPointerMove={(e) => onMove(e, item.id)}
              onPointerUp={(e) => onUp(e, item.id, project)}
            >
              {item.kind === "project" && project
                ? <Polaroid project={project} />
                : item.sticker ? <Sticker name={item.sticker} /> : null}
            </div>
          );
        })}
      </div>

      {/* ── Top-Left: name + bio ─────────────────────────────── */}
      <div className="pinned" style={{ top: 24, left: 28 }}>
        <p style={{ fontSize: 14.5, fontWeight: 700, color: "#1a1a1a", letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>
          Jericho Ontalan
        </p>
        <p style={{ fontSize: 11, color: "#8a8a8a", fontFamily: "'SF Mono', monospace", marginTop: 3 }}>
          Engineer · Designer
        </p>
      </div>

      {/* ── Top-Right: nav links ─────────────────────────────── */}
      <div className="pinned" style={{ top: 24, right: 28, display: "flex", alignItems: "center", gap: 20 }}>
        <button className="desk-nav-link" onClick={() => setShowIndex(true)}>Work Index</button>
        <a href="mailto:jerichoontalancpe@gmail.com" className="desk-nav-link">Contact</a>
        <a href="/Ontalan-Jericho-CV-2026.pdf" target="_blank" rel="noopener noreferrer" className="desk-nav-link">CV</a>
      </div>

      {/* ── Bottom-Left: mode switcher ───────────────────────── */}
      <div className="pinned" style={{ bottom: 24, left: 28, display: "flex", alignItems: "center", gap: 6 }}>
        <button className={`ctrl-btn ${mode === "neat" ? "active" : ""}`}
          onClick={() => { setMode("neat"); setGravityOn(false); }}>
          Neat
        </button>
        <button className={`ctrl-btn ${mode === "chaos" ? "active" : ""}`} onClick={toggleChaos}>
          Gravity
        </button>
        <button className="ctrl-btn" style={{ color: "#c0c0c0" }} onClick={reset}>
          Reset Desk
        </button>
      </div>

      {/* ── Bottom-Right: social + availability ─────────────── */}
      <div className="pinned" style={{ bottom: 24, right: 28, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className="avail-dot" />
          <span style={{ fontSize: 11, color: "#8a8a8a", fontFamily: "'SF Mono', monospace" }}>Open to Work</span>
        </div>
        <div style={{ width: 1, height: 14, background: "#e0e0e0" }} />
        {[
          { href: "https://github.com/jerichoontalancpe", label: "GitHub", icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg> },
          { href: "https://www.linkedin.com/in/jericho-ontalan-ab622b312/", label: "LinkedIn", icon: <svg width="15" height="15" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
        ].map(({ href, label, icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
            style={{ color: "#b0b0b0", lineHeight: 0, transition: "color 0.15s" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#b0b0b0")}
          >{icon}</a>
        ))}
      </div>

      {/* ── Gravity hint ─────────────────────────────────────── */}
      <AnimatePresence>
        {gravityOn && (
          <motion.p
            className="gravity-hint"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          >
            click any item to fling it
          </motion.p>
        )}
      </AnimatePresence>

      {/* ── Desk instruction hint (fades after 4s) ───────────── */}
      {!gravityOn && <DeskHint />}

      {/* ── Project drawer ───────────────────────────────────── */}
      <ProjectDrawer project={openProject} onClose={() => setOpenProject(null)} />

      {/* ── Work Index ───────────────────────────────────────── */}
      <WorkIndex
        open={showIndex}
        onClose={() => setShowIndex(false)}
        projects={PROJECTS}
        onOpenProject={(p) => { setOpenProject(p); }}
      />

      {/* ── Mobile fallback ──────────────────────────────────── */}
      <div
        className="mobile-view"
        style={{ display: "none", flexDirection: "column", minHeight: "100vh", background: "#fff", fontFamily: "Inter, sans-serif" }}
      >
        <div style={{ padding: "20px 20px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e5e5e5" }}>
          <div>
            <p style={{ fontSize: 15, fontWeight: 700, color: "#1a1a1a" }}>Jericho Ontalan</p>
            <p style={{ fontSize: 11, color: "#8a8a8a", fontFamily: "'SF Mono', monospace", marginTop: 2 }}>Engineer · Designer</p>
          </div>
          <a href="mailto:jerichoontalancpe@gmail.com" style={{ fontSize: 13, color: "#1a1a1a" }}>Contact</a>
        </div>
        <div style={{ padding: "28px 20px 48px" }}>
          <p style={{ fontSize: 10, letterSpacing: "0.12em", color: "#a0a0a0", fontFamily: "'SF Mono', monospace", textTransform: "uppercase", marginBottom: 14 }}>Projects</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {PROJECTS.map((p) => (
              <div key={p.id} style={{ border: "1px solid #e5e5e5", borderRadius: 4, overflow: "hidden" }}>
                {p.preview && <div style={{ height: 160, overflow: "hidden", background: "#f5f5f5" }}><Image src={p.preview} alt={p.title} width={400} height={160} className="w-full h-full object-cover object-top" /></div>}
                <div style={{ padding: "14px 16px 16px" }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 4 }}>{p.title}</p>
                  <p style={{ fontSize: 12, color: "#6a6a6a", lineHeight: 1.5, marginBottom: 10 }}>{p.description.slice(0, 120)}…</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
                    {p.tags.map((t) => <span key={t} style={{ fontSize: "0.68rem", fontFamily: "'SF Mono', monospace", color: "#555", background: "#f4f4f4", border: "1px solid #e0e0e0", borderRadius: 2, padding: "2px 7px" }}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, background: "#1a1a1a", color: "white", padding: "6px 14px", borderRadius: 2 }}>View Live</a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, border: "1px solid #e5e5e5", color: "#1a1a1a", padding: "6px 14px", borderRadius: 2 }}>GitHub</a>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
