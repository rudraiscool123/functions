"use client";

import { useEffect, useRef } from "react";

/**
 * A rotating particle globe drawn on <canvas> — champagne-gold points with
 * Botswana-blue highlights and constellation lines. Custom-built instead of
 * Three.js so the hero stays featherweight on mobile data. Pauses when
 * offscreen and renders a single static frame for reduced-motion users.
 */
export default function HeroOrb({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const N = 170;
    const GOLDEN = Math.PI * (3 - Math.sqrt(5));

    // Fibonacci-distributed points on a unit sphere
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = GOLDEN * i;
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, blue: i % 11 === 0 };
    });

    // Precompute nearby pairs once (constellation lines)
    const pairs: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dz = pts[i].z - pts[j].z;
        if (dx * dx + dy * dy + dz * dz < 0.12) pairs.push([i, j]);
      }
    }

    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.36;
      const rotY = t * 0.00012;
      const rotX = 0.42 + Math.sin(t * 0.00005) * 0.06;
      const sy = Math.sin(rotY);
      const cyr = Math.cos(rotY);
      const sx = Math.sin(rotX);
      const cxr = Math.cos(rotX);

      const proj = pts.map((p) => {
        const x1 = p.x * cyr - p.z * sy;
        const z1 = p.x * sy + p.z * cyr;
        const y2 = p.y * cxr - z1 * sx;
        const z2 = p.y * sx + z1 * cxr;
        const persp = 2.2 / (2.2 + z2);
        return { sxp: cx + x1 * R * persp, syp: cy + y2 * R * persp, depth: (1 - z2) / 2, persp };
      });

      // Lines
      ctx.lineWidth = 0.6;
      for (const [a, b] of pairs) {
        const pa = proj[a];
        const pb = proj[b];
        const alpha = Math.min(pa.depth, pb.depth) * 0.32;
        if (alpha < 0.03) continue;
        ctx.strokeStyle = `rgba(214, 178, 110, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.sxp, pa.syp);
        ctx.lineTo(pb.sxp, pb.syp);
        ctx.stroke();
      }

      // Points
      for (let i = 0; i < N; i++) {
        const p = proj[i];
        const alpha = 0.18 + p.depth * 0.82;
        const size = (0.7 + p.depth * 1.5) * p.persp;
        ctx.fillStyle = pts[i].blue
          ? `rgba(124, 192, 234, ${(alpha * 0.95).toFixed(3)})`
          : `rgba(230, 194, 124, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sxp, p.syp, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Equator ring
      ctx.strokeStyle = "rgba(230, 194, 124, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.18, R * 0.38, -0.35, 0, Math.PI * 2);
      ctx.stroke();
    };

    if (reduced) {
      draw(12000);
      ro.disconnect();
      return;
    }

    const loop = (t: number) => {
      if (running) draw(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
