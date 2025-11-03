"use client";
import { useEffect, useState } from "react";

export default function PointerOverlay({ gaze }) {
  const [pos, setPos] = useState({ x: -50, y: -50 });

  useEffect(() => {
    if (!gaze) return;

    function mapToViewport(g) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let x = Math.round(g.x * vw);
      let y = Math.round(g.y * vh);

      // Clamp pointer within screen
      x = Math.min(Math.max(0, x), vw - 20);
      y = Math.min(Math.max(0, y), vh - 20);
      return { x, y };
    }

    const p = mapToViewport(gaze);

    // Smooth transition
    setPos(prev => ({
      x: prev.x + (p.x - prev.x) * 0.3,
      y: prev.y + (p.y - prev.y) * 0.3,
    }));
  }, [gaze]);

  return (
    <div
      style={{
        position: "fixed",
        top: pos.y,
        left: pos.x,
        width: 20,
        height: 20,
        borderRadius: "50%",
        backgroundColor: "rgba(255,80,80,0.95)",
        pointerEvents: "none",
        zIndex: 9999,
        boxShadow: "0 0 12px rgba(255,80,80,0.6)",
        transition: "top 0.05s, left 0.05s",
      }}
    />
  );
}
