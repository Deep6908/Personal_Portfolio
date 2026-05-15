"use client";

import { useEffect, useRef } from "react";

export function SpacetimeFabric() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const SPACING = 70; // px between grid nodes

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cols = Math.ceil(canvas.width / SPACING) + 3;
      const rows = Math.ceil(canvas.height / SPACING) + 3;

      // ── Horizontal lines ──────────────────────────────────────────
      for (let r = -1; r <= rows; r++) {
        ctx.beginPath();
        let started = false;
        for (let c = -1; c <= cols; c++) {
          const bx = c * SPACING;
          const by = r * SPACING;
          // Two overlapping sine waves for organic warp
          const dy =
            Math.sin(bx * 0.007 + t * 0.55) * 11 +
            Math.sin(bx * 0.013 + t * 0.3) * 5;
          const dx =
            Math.sin(by * 0.009 + t * 0.45) * 8 +
            Math.sin(by * 0.017 + t * 0.25) * 4;

          const x = bx + dx;
          const y = by + dy;

          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
        // Subtle alpha pulse per row
        const alpha = 0.055 + Math.sin(r * 0.3 + t * 0.18) * 0.018;
        ctx.strokeStyle = `rgba(0,212,255,${Math.max(0.025, alpha)})`;
        ctx.lineWidth = 0.55;
        ctx.stroke();
      }

      // ── Vertical lines ────────────────────────────────────────────
      for (let c = -1; c <= cols; c++) {
        ctx.beginPath();
        let started = false;
        for (let r = -1; r <= rows; r++) {
          const bx = c * SPACING;
          const by = r * SPACING;
          const dy =
            Math.sin(bx * 0.007 + t * 0.55) * 11 +
            Math.sin(bx * 0.013 + t * 0.3) * 5;
          const dx =
            Math.sin(by * 0.009 + t * 0.45) * 8 +
            Math.sin(by * 0.017 + t * 0.25) * 4;

          const x = bx + dx;
          const y = by + dy;

          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
        const alpha = 0.038 + Math.sin(c * 0.3 + t * 0.14) * 0.014;
        ctx.strokeStyle = `rgba(124,58,237,${Math.max(0.018, alpha)})`;
        ctx.lineWidth = 0.45;
        ctx.stroke();
      }

      // ── Node dots at intersections (sparse, barely visible) ───────
      ctx.fillStyle = "rgba(0,212,255,0.08)";
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const bx = c * SPACING;
          const by = r * SPACING;
          const dy =
            Math.sin(bx * 0.007 + t * 0.55) * 11 +
            Math.sin(bx * 0.013 + t * 0.3) * 5;
          const dx =
            Math.sin(by * 0.009 + t * 0.45) * 8 +
            Math.sin(by * 0.017 + t * 0.25) * 4;
          const x = bx + dx;
          const y = by + dy;

          // Only draw every other node for sparsity
          if ((r + c) % 2 === 0) {
            ctx.beginPath();
            ctx.arc(x, y, 0.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      t += 0.0035; // slow drift — full cycle ~25s at 60fps
      raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none select-none"
      style={{ zIndex: 0 }}
    />
  );
}
