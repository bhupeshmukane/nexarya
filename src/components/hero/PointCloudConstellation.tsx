import React, { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  isBrass: boolean;
}

export default function PointCloudConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const NODE_COUNT = 44;
    const nodes: NodePoint[] = Array.from({ length: NODE_COUNT }, (_, i) => {
      const inFocalCluster = i >= 28;
      return {
        x: inFocalCluster
          ? 0.62 + (((i * 37) % 100) / 100) * 0.28
          : ((i * 73) % 100) / 100,
        y: inFocalCluster
          ? 0.22 + (((i * 53 + 11) % 100) / 100) * 0.56
          : ((i * 41 + 17) % 100) / 100,
        vx: ((i % 5) - 2) * 0.00032 + 0.00016,
        vy: (((i + 2) % 5) - 2) * 0.00032 - 0.00014,
        r: i % 4 === 0 ? 3.2 : 2.1,
        isBrass: i % 3 === 0 || inFocalCluster,
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const draw = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      // Sculptural focal core glow & concentric orbital hairline rings on the right half
      const focusX = width * 0.76;
      const focusY = height * 0.48;
      const baseRadius = Math.min(width, height) * 0.24;

      const coreGlow = ctx.createRadialGradient(
        focusX,
        focusY,
        4,
        focusX,
        focusY,
        baseRadius * 2.05
      );
      coreGlow.addColorStop(0, "rgba(229, 181, 59, 0.20)");
      coreGlow.addColorStop(0.45, "rgba(201, 154, 46, 0.07)");
      coreGlow.addColorStop(1, "rgba(8, 14, 23, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(focusX, focusY, baseRadius * 2.05, 0, Math.PI * 2);
      ctx.fill();

      [baseRadius * 0.75, baseRadius * 1.25, baseRadius * 1.75].forEach((radius, rIdx) => {
        ctx.save();
        if (rIdx === 2) ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(focusX, focusY, radius, 0, Math.PI * 2);
        ctx.strokeStyle =
          rIdx === 1
            ? "rgba(229, 181, 59, 0.18)"
            : "rgba(148, 163, 184, 0.10)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      });

      // Subtle orbital reticle tick marks on the focal ring
      const tickRadius = baseRadius * 1.25;
      ctx.strokeStyle = "rgba(229, 181, 59, 0.30)";
      ctx.lineWidth = 1;
      for (let a = 0; a < 4; a++) {
        const angle = (a * Math.PI) / 2;
        const inner = tickRadius - 5;
        const outer = tickRadius + 5;
        ctx.beginPath();
        ctx.moveTo(focusX + Math.cos(angle) * inner, focusY + Math.sin(angle) * inner);
        ctx.lineTo(focusX + Math.cos(angle) * outer, focusY + Math.sin(angle) * outer);
        ctx.stroke();
      }

      // Update positions if motion is allowed
      if (!prefersReduced) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0.06 || n.x > 0.94) n.vx *= -1;
          if (n.y < 0.08 || n.y > 0.92) n.vy *= -1;

          if (pointerRef.current.active) {
            const px = n.x * width;
            const py = n.y * height;
            const dx = px - pointerRef.current.x;
            const dy = py - pointerRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 4 && dist < 110) {
              const force = ((110 - dist) / 110) * 0.0014;
              n.x += (dx / dist) * force;
              n.y += (dy / dist) * force;
            }
          }
        }
      }

      // Draw edges
      const maxDist = Math.min(width, height) * 0.34;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const ax = nodes[i].x * width;
          const ay = nodes[i].y * height;
          const bx = nodes[j].x * width;
          const by = nodes[j].y * height;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.42;
            const brassEdge = nodes[i].isBrass && nodes[j].isBrass;
            ctx.strokeStyle = brassEdge
              ? `rgba(229, 181, 59, ${Math.min(0.65, alpha * 1.4)})`
              : `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = brassEdge ? 1.3 : 0.95;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        const cx = n.x * width;
        const cy = n.y * height;
        ctx.beginPath();
        ctx.arc(cx, cy, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.isBrass
          ? "rgba(229, 181, 59, 0.98)"
          : "rgba(203, 213, 225, 0.85)";
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive architectural node constellation"
      className="w-full h-full block cursor-crosshair"
    />
  );
}
