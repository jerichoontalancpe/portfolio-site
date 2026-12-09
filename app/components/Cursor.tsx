"use client";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    // Hide the native cursor globally
    document.body.style.cursor = "none";

    let ringX = 0, ringY = 0;
    let targetX = 0, targetY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX - 4}px, ${targetY - 4}px)`;
      }
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ringX = lerp(ringX, targetX, 0.12);
      ringY = lerp(ringY, targetY, 0.12);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onEnter = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [data-cursor-hover]")) setHovered(true);
    };
    const onLeave = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [data-cursor-hover]")) setHovered(false);
    };
    const onDown  = () => setClicked(true);
    const onUp    = () => setClicked(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onEnter);
    window.addEventListener("mouseout",  onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup",   onUp);

    return () => {
      document.body.style.cursor = "";
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onEnter);
      window.removeEventListener("mouseout",  onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup",   onUp);
    };
  }, []);

  return (
    <>
      {/* Small solid dot — snaps instantly */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0, left: 0,
          width: 8, height: 8,
          borderRadius: "50%",
          background: hovered ? "transparent" : "var(--ink)",
          border: hovered ? "1.5px solid var(--ink)" : "none",
          zIndex: 9999,
          pointerEvents: "none",
          mixBlendMode: "normal",
          transition: "width 0.15s, height 0.15s, background 0.15s, border 0.15s",
          willChange: "transform",
        }}
      />
      {/* Larger ring — lags behind with lerp */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0, left: 0,
          width: hovered ? 48 : clicked ? 32 : 40,
          height: hovered ? 48 : clicked ? 32 : 40,
          borderRadius: "50%",
          border: "1px solid var(--ink)",
          opacity: hovered ? 0.5 : 0.25,
          zIndex: 9998,
          pointerEvents: "none",
          transition: "width 0.2s, height 0.2s, opacity 0.2s",
          willChange: "transform",
        }}
      />
    </>
  );
}
