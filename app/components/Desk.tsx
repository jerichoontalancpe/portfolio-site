"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ProjectDrawer, { type Project } from "./ProjectDrawer";
import WorkIndex from "./WorkIndex";
import {
  StarSticker,
  HireMeSticker,
  ListeningSticker,
  LocationSticker,
  AvailableSticker,
  SkillsSticker,
  DeskDoodleSticker,
} from "./Stickers";

/* ── Project data ──────────────────────────────────────────── */
const PROJECTS: Project[] = [
  {
    id: "laguna",
    title: "Laguna Lake Water Quality Monitoring Portal",
    description:
      "Multi-page web app visualizing water quality data from the LLDA Q2 2026 Quarterly Report across 16 active lake stations on Laguna de Bay. Features an interactive Leaflet map, parameter filter, trend charts, and sortable station tables — benchmarked against DENR Class C standards.",
    tags: ["HTML/CSS/JS", "Leaflet.js", "Data Viz", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/laguna-lake-monitoring/",
    repo: "https://github.com/jerichoontalancpe/laguna-lake-monitoring",
    preview: "/preview-laguna.png",
    year: "2026",
    role: "Full-Stack · Environmental Data",
  },
  {
    id: "plsp",
    title: "PLSP CpE Repository System",
    description:
      "Full-stack academic repository platform for the College of Engineering at PLSP, centralizing Capstone, MOR, and Design projects. Built with React + Node.js/Express + SQLite, with admin CRUD, PDF management, and advanced search & filtering.",
    tags: ["React", "Node.js", "Express", "SQLite"],
    link: "https://plspcoe-repository1.vercel.app/",
    repo: "https://github.com/jerichoontalancpe/PLSPCOERepository1",
    preview: "/preview-plsp.png",
    year: "2025",
    role: "Full-Stack · Academic Platform",
  },
  {
    id: "tasks",
    title: "Task Manager",
    description:
      "Web-based task management application for organizing and tracking tasks efficiently. Lightweight vanilla JavaScript with a clean UI, local persistence, and status tracking.",
    tags: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    link: "https://jerichoontalancpe.github.io/Task-Manager/",
    repo: "https://github.com/jerichoontalancpe/Task-Manager",
    preview: "/preview-taskmanager.png",
    year: "2024",
    role: "Front-End · Productivity",
  },
];

/* ── Item layout: initial positions as % of viewport ──────── */
type DeskItemDef = {
  id: string;
  xPct: number; // 0–1 of viewport width
  yPct: number; // 0–1 of viewport height
  rotate: number;
  type: "project" | "sticker";
  projectId?: string;
  sticker?: string;
  zIndex: number;
};

const INITIAL_ITEMS: DeskItemDef[] = [
  // Project cards
  { id: "p-laguna",   type: "project", projectId: "laguna", xPct: 0.12, yPct: 0.18, rotate: -2.5, zIndex: 1 },
  { id: "p-plsp",     type: "project", projectId: "plsp",   xPct: 0.52, yPct: 0.12, rotate: 1.8,  zIndex: 2 },
  { id: "p-tasks",    type: "project", projectId: "tasks",  xPct: 0.68, yPct: 0.48, rotate: -1.2, zIndex: 3 },
  // Stickers
  { id: "s-star",     type: "sticker", sticker: "star",      xPct: 0.44, yPct: 0.60, rotate: 12,   zIndex: 4 },
  { id: "s-hire",     type: "sticker", sticker: "hire",      xPct: 0.30, yPct: 0.44, rotate: -8,   zIndex: 5 },
  { id: "s-listen",   type: "sticker", sticker: "listen",    xPct: 0.56, yPct: 0.72, rotate: 2.5,  zIndex: 6 },
  { id: "s-location", type: "sticker", sticker: "location",  xPct: 0.18, yPct: 0.64, rotate: -4,   zIndex: 7 },
  { id: "s-avail",    type: "sticker", sticker: "avail",     xPct: 0.76, yPct: 0.24, rotate: 6,    zIndex: 8 },
  { id: "s-skills",   type: "sticker", sticker: "skills",    xPct: 0.08, yPct: 0.40, rotate: -3,   zIndex: 9 },
  { id: "s-doodle",   type: "sticker", sticker: "doodle",    xPct: 0.38, yPct: 0.24, rotate: 8,    zIndex: 10 },
];

/* ── Polaroid card ─────────────────────────────────────────── */
function PolaroidCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <div
      className="polaroid select-none"
      style={{ width: 200, cursor: "pointer" }}
      onClick={onClick}
    >
      <div
        className="overflow-hidden"
        style={{ width: 200, height: 140, background: "#f5f5f5" }}
      >
        {project.preview ? (
          <Image
            src={project.preview}
            alt={project.title}
            width={200}
            height={140}
            className="w-full h-full object-cover object-top pointer-events-none"
            draggable={false}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: "#f0f0f0" }}
          >
            <span style={{ fontSize: 32, color: "#c0c0c0" }}>◻</span>
          </div>
        )}
      </div>
      <div style={{ padding: "10px 12px 14px" }}>
        <p
          className="font-medium leading-snug"
          style={{ fontSize: 11.5, color: "#1a1a1a", lineHeight: 1.4 }}
        >
          {project.title}
        </p>
        <p
          style={{
            fontSize: 9.5,
            color: "#a0a0a0",
            marginTop: 3,
            fontFamily: "'SF Mono', monospace",
          }}
        >
          {project.year}
        </p>
      </div>
    </div>
  );
}

/* ── Sticker renderer ──────────────────────────────────────── */
function StickerEl({ name }: { name: string }) {
  if (name === "star")     return <div className="sticker"><StarSticker /></div>;
  if (name === "hire")     return <div className="sticker"><HireMeSticker /></div>;
  if (name === "listen")   return <div className="sticker"><ListeningSticker /></div>;
  if (name === "location") return <div className="sticker"><LocationSticker /></div>;
  if (name === "avail")    return <div className="sticker"><AvailableSticker /></div>;
  if (name === "skills")   return <div className="sticker"><SkillsSticker /></div>;
  if (name === "doodle")   return <div className="sticker"><DeskDoodleSticker /></div>;
  return null;
}

/* ── Main Desk component ───────────────────────────────────── */
export default function Desk() {
  const [vw, setVw] = useState(1440);
  const [vh, setVh] = useState(900);
  const [items, setItems] = useState<DeskItemDef[]>(INITIAL_ITEMS);
  const [topZ, setTopZ] = useState(20);
  const [mode, setMode] = useState<"neat" | "chaos">("neat");
  const [gravityActive, setGravityActive] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [showIndex, setShowIndex] = useState(false);
  const gravityRef = useRef<{ engine: unknown; runner: unknown } | null>(null);
  const bodiesRef = useRef<Map<string, unknown>>(new Map());
  const rafRef = useRef<number>(0);

  /* Measure viewport */
  useEffect(() => {
    const measure = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  /* ── Drag logic ────────────────────────────────────────────── */
  const dragging = useRef<{
    id: string;
    startMouseX: number;
    startMouseY: number;
    startItemX: number;
    startItemY: number;
    moved: boolean;
  } | null>(null);

  const onPointerDown = useCallback(
    (e: React.PointerEvent, id: string) => {
      if (gravityActive) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      const item = items.find((i) => i.id === id)!;
      dragging.current = {
        id,
        startMouseX: e.clientX,
        startMouseY: e.clientY,
        startItemX: item.xPct * vw,
        startItemY: item.yPct * vh,
        moved: false,
      };
      // Bring to front
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      setItems((prev) =>
        prev.map((it) => (it.id === id ? { ...it, zIndex: nextZ } : it))
      );
    },
    [gravityActive, items, topZ, vw, vh]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent, id: string) => {
      if (!dragging.current || dragging.current.id !== id) return;
      const dx = e.clientX - dragging.current.startMouseX;
      const dy = e.clientY - dragging.current.startMouseY;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) dragging.current.moved = true;
      const newX = dragging.current.startItemX + dx;
      const newY = dragging.current.startItemY + dy;
      setItems((prev) =>
        prev.map((it) =>
          it.id === id
            ? { ...it, xPct: newX / vw, yPct: newY / vh }
            : it
        )
      );
    },
    [vw, vh]
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent, id: string, project?: Project) => {
      if (!dragging.current || dragging.current.id !== id) return;
      const wasDrag = dragging.current.moved;
      dragging.current = null;
      if (!wasDrag && project) {
        setOpenProject(project);
      }
    },
    []
  );

  /* ── Gravity mode (Matter.js) ──────────────────────────────── */
  useEffect(() => {
    if (!gravityActive) {
      // cleanup
      if (gravityRef.current) {
        import("matter-js").then(({ Runner, Engine }) => {
          if (gravityRef.current) {
            Runner.stop(gravityRef.current.runner as ReturnType<typeof Runner.create>);
            Engine.clear(gravityRef.current.engine as ReturnType<typeof Engine.create>);
            gravityRef.current = null;
          }
        });
        cancelAnimationFrame(rafRef.current);
      }
      return;
    }

    import("matter-js").then(({ Engine, Runner, Bodies, Body, World, Events }) => {
      const engine = Engine.create({ gravity: { y: 1.6 } });
      const runner = Runner.create();

      // Floor & walls
      const floor = Bodies.rectangle(vw / 2, vh + 25, vw * 2, 50, { isStatic: true });
      const wallL = Bodies.rectangle(-25, vh / 2, 50, vh * 2, { isStatic: true });
      const wallR = Bodies.rectangle(vw + 25, vh / 2, 50, vh * 2, { isStatic: true });
      World.add(engine.world, [floor, wallL, wallR]);

      // Create a physics body per item
      const newBodies: Array<ReturnType<typeof Bodies.rectangle>> = [];
      bodiesRef.current.clear();
      items.forEach((item) => {
        const w = item.type === "project" ? 200 : 100;
        const h = item.type === "project" ? 180 : 100;
        const x = item.xPct * vw + w / 2;
        const y = item.yPct * vh + h / 2;
        const body = Bodies.rectangle(x, y, w, h, {
          restitution: 0.45,
          friction: 0.4,
          frictionAir: 0.02,
          angle: (item.rotate * Math.PI) / 180,
        });
        (body as unknown as { itemId: string }).itemId = item.id;
        bodiesRef.current.set(item.id, body);
        newBodies.push(body);
      });
      World.add(engine.world, newBodies);

      gravityRef.current = { engine, runner };
      Runner.run(runner, engine);

      // Sync positions back to React state
      const sync = () => {
        setItems((prev) =>
          prev.map((item) => {
            const body = bodiesRef.current.get(item.id) as ReturnType<typeof Bodies.rectangle> | undefined;
            if (!body) return item;
            const w = item.type === "project" ? 200 : 100;
            const h = item.type === "project" ? 180 : 100;
            return {
              ...item,
              xPct: (body.position.x - w / 2) / vw,
              yPct: (body.position.y - h / 2) / vh,
              rotate: (body.angle * 180) / Math.PI,
            };
          })
        );
        rafRef.current = requestAnimationFrame(sync);
      };
      rafRef.current = requestAnimationFrame(sync);

      // Fling on click
      Events.on(engine, "afterUpdate", () => {});
    });

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gravityActive]);

  /* ── Fling item when gravity active ──────────────────────── */
  const flingItem = useCallback(
    (id: string, e: React.PointerEvent) => {
      if (!gravityActive) return;
      import("matter-js").then(({ Body }) => {
        const body = bodiesRef.current.get(id) as Parameters<typeof Body.applyForce>[0] | undefined;
        if (!body) return;
        Body.applyForce(body, (body as { position: { x: number; y: number } }).position, {
          x: (Math.random() - 0.5) * 0.08,
          y: -0.12,
        });
      });
      void e;
    },
    [gravityActive]
  );

  /* ── Reset to initial layout ──────────────────────────────── */
  const resetDesk = useCallback(() => {
    setGravityActive(false);
    setMode("neat");
    setTimeout(() => setItems(INITIAL_ITEMS), 50);
  }, []);

  /* ── Toggle gravity ───────────────────────────────────────── */
  const toggleChaos = useCallback(() => {
    setMode((m) => {
      const next = m === "neat" ? "chaos" : "neat";
      setGravityActive(next === "chaos");
      return next;
    });
  }, []);

  return (
    <>
      {/* ── Desktop canvas ──────────────────────────────────── */}
      <div
        className="desk-canvas desk-dots"
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
        }}
      >
        {items.map((item) => {
          const project =
            item.type === "project"
              ? PROJECTS.find((p) => p.id === item.projectId)
              : undefined;

          return (
            <div
              key={item.id}
              className="desk-item"
              style={{
                left: item.xPct * vw,
                top:  item.yPct * vh,
                rotate: `${item.rotate}deg`,
                zIndex: item.zIndex,
                transform: `rotate(${item.rotate}deg)`,
              }}
              onPointerDown={(e) => {
                if (gravityActive) { flingItem(item.id, e); return; }
                onPointerDown(e, item.id);
              }}
              onPointerMove={(e) => onPointerMove(e, item.id)}
              onPointerUp={(e) => onPointerUp(e, item.id, project)}
            >
              {item.type === "project" && project ? (
                <PolaroidCard
                  project={project}
                  onClick={() => {}} // handled via pointer up
                />
              ) : item.sticker ? (
                <StickerEl name={item.sticker} />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* ── Pinned: Top-Left ───────────────────────────────── */}
      <div
        className="pinned"
        style={{ top: 24, left: 28 }}
      >
        <p
          className="font-semibold leading-none"
          style={{ fontSize: 15, color: "#1a1a1a", letterSpacing: "-0.02em" }}
        >
          Jericho Ontalan
        </p>
        <p
          className="mt-1"
          style={{ fontSize: 11, color: "#a0a0a0", fontFamily: "'SF Mono', monospace" }}
        >
          Engineer · Designer — drag things around
        </p>
      </div>

      {/* ── Pinned: Top-Right ──────────────────────────────── */}
      <div
        className="pinned flex items-center gap-4"
        style={{ top: 24, right: 28 }}
      >
        <button
          className="text-sm transition-colors"
          style={{ color: "#a0a0a0", background: "none", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#1a1a1a")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#a0a0a0")}
          onClick={() => setShowIndex(true)}
        >
          Work Index
        </button>
        <a
          href="mailto:jerichoontalancpe@gmail.com"
          className="text-sm transition-colors"
          style={{ color: "#a0a0a0", textDecoration: "none" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a0a0a0")}
        >
          Contact
        </a>
        <a
          href="/Ontalan-Jericho-CV-2026.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm transition-colors"
          style={{ color: "#a0a0a0", textDecoration: "none" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a0a0a0")}
        >
          CV
        </a>
      </div>

      {/* ── Pinned: Bottom-Left (mode switcher) ────────────── */}
      <div
        className="pinned flex items-center gap-2"
        style={{ bottom: 24, left: 28 }}
      >
        <button
          className={`mode-btn ${mode === "neat" ? "active" : ""}`}
          onClick={() => { setMode("neat"); setGravityActive(false); }}
        >
          Neat
        </button>
        <button
          className={`mode-btn ${mode === "chaos" ? "active" : ""}`}
          onClick={toggleChaos}
        >
          Gravity
        </button>
        <button className="mode-btn reset" onClick={resetDesk}>
          Reset
        </button>
      </div>

      {/* ── Pinned: Bottom-Right (social + availability) ───── */}
      <div
        className="pinned flex items-center gap-4"
        style={{ bottom: 24, right: 28 }}
      >
        <div className="flex items-center gap-1.5">
          <span className="avail-dot" />
          <span style={{ fontSize: 11, color: "#a0a0a0", fontFamily: "'SF Mono', monospace" }}>
            Open to Work
          </span>
        </div>
        <div style={{ width: 1, height: 14, background: "#e5e5e5" }} />
        <a
          href="https://github.com/jerichoontalancpe"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#a0a0a0", lineHeight: 0 }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a0a0a0")}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#a0a0a0", lineHeight: 0 }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#1a1a1a")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#a0a0a0")}
        >
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
      </div>

      {/* ── Gravity hint ───────────────────────────────────── */}
      <AnimatePresence>
        {gravityActive && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pinned"
            style={{
              bottom: 60,
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: 11,
              color: "#a0a0a0",
              fontFamily: "'SF Mono', monospace",
              letterSpacing: "0.08em",
              pointerEvents: "none",
            }}
          >
            click items to fling them
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Project drawer ──────────────────────────────────── */}
      <ProjectDrawer
        project={openProject}
        onClose={() => setOpenProject(null)}
      />

      {/* ── Work index panel ────────────────────────────────── */}
      <WorkIndex
        open={showIndex}
        onClose={() => setShowIndex(false)}
        projects={PROJECTS}
        onOpenProject={(p) => { setOpenProject(p); }}
      />

      {/* ── Mobile fallback ─────────────────────────────────── */}
      <div
        className="mobile-stack"
        style={{
          display: "none",
          flexDirection: "column",
          minHeight: "100vh",
          background: "white",
          padding: "0 0 48px",
        }}
      >
        {/* Nav */}
        <div className="pinned-nav">
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#1a1a1a" }}>Jericho Ontalan</p>
            <p style={{ fontSize: 11, color: "#a0a0a0", fontFamily: "'SF Mono', monospace", marginTop: 2 }}>
              Engineer · Designer
            </p>
          </div>
          <a
            href="mailto:jerichoontalancpe@gmail.com"
            style={{ fontSize: 13, color: "#1a1a1a", textDecoration: "none" }}
          >
            Contact
          </a>
        </div>

        <div style={{ padding: "32px 20px 0" }}>
          {/* Projects */}
          <p
            style={{
              fontSize: 10,
              letterSpacing: "0.12em",
              color: "#a0a0a0",
              fontFamily: "'SF Mono', monospace",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Projects
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 40 }}>
            {PROJECTS.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #e5e5e5",
                  borderRadius: 4,
                  overflow: "hidden",
                  background: "white",
                }}
              >
                {p.preview && (
                  <div style={{ height: 160, overflow: "hidden", background: "#f5f5f5" }}>
                    <Image
                      src={p.preview}
                      alt={p.title}
                      width={400}
                      height={160}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}
                <div style={{ padding: "14px 16px 16px" }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a1a1a", marginBottom: 4 }}>
                    {p.title}
                  </p>
                  <p style={{ fontSize: 12, color: "#6a6a6a", lineHeight: 1.5, marginBottom: 10 }}>
                    {p.description.slice(0, 120)}…
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                    {p.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: 12,
                          background: "#1a1a1a",
                          color: "white",
                          padding: "6px 14px",
                          borderRadius: 2,
                          textDecoration: "none",
                        }}
                      >
                        View Live
                      </a>
                    )}
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: 12,
                          border: "1px solid #e5e5e5",
                          color: "#1a1a1a",
                          padding: "6px 14px",
                          borderRadius: 2,
                          textDecoration: "none",
                        }}
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div
            style={{
              borderTop: "1px solid #e5e5e5",
              paddingTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 11, color: "#a0a0a0" }}>© 2026 Jericho Ontalan</span>
            <div style={{ display: "flex", gap: 16 }}>
              <a href="https://github.com/jerichoontalancpe" target="_blank" rel="noopener noreferrer" style={{ color: "#a0a0a0", fontSize: 12, textDecoration: "none" }}>GitHub</a>
              <a href="https://www.linkedin.com/in/jericho-ontalan-ab622b312/" target="_blank" rel="noopener noreferrer" style={{ color: "#a0a0a0", fontSize: 12, textDecoration: "none" }}>LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
