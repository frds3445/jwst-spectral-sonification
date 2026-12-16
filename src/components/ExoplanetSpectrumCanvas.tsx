import { useEffect, useMemo, useRef, useState } from "react";

interface SpectrumDot {
  x: number;
  y: number;
  z: number;
  role: "core" | "cobalt" | "amber" | "crimson";
  size: number;
}

function resolveBandRole(yNorm: number, index: number): SpectrumDot["role"] {
  const absY = Math.abs(yNorm);
  if (absY < 0.08 || (absY > 0.42 && absY < 0.48)) {
    return index % 4 === 0 ? "amber" : "crimson";
  }
  if (absY > 0.22 && absY < 0.29) return "cobalt";
  return "core";
}

function buildExoplanetSpectrumDots(): SpectrumDot[] {
  const dots: SpectrumDot[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 1800; i++) {
    const yNorm = 1 - (i / 1799) * 2;
    const rSlice = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = goldenAngle * i;
    dots.push({
      x: Math.cos(theta) * rSlice * 1.24,
      y: yNorm * 1.24,
      z: Math.sin(theta) * rSlice * 1.24,
      role: resolveBandRole(yNorm, i),
      size: 1.45,
    });
  }
  appendSpectroscopicRings(dots);
  return dots;
}

function appendSpectroscopicRings(dots: SpectrumDot[]): void {
  const tilt = 0.34;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);
  for (let b = 0; b < 12; b++) {
    const r = 1.56 + (b / 11) * 1.05;
    const role: SpectrumDot["role"] = b % 3 === 0 ? "amber" : b % 2 === 0 ? "crimson" : "cobalt";
    for (let j = 0; j < 96; j++) {
      const a = (j / 96) * Math.PI * 2;
      const ry = Math.sin(a * 6 + b * 0.7) * 0.045;
      const rx = Math.cos(a) * r;
      const rz = Math.sin(a) * r;
      dots.push({
        x: rx,
        y: ry * cosT - rz * sinT,
        z: ry * sinT + rz * cosT,
        role,
        size: 1.25,
      });
    }
  }
}

function resolveDotColor(role: SpectrumDot["role"], alpha: number, boost: boolean): string {
  const a = Math.min(1, alpha + (boost ? 0.14 : 0)).toFixed(3);
  if (role === "amber") return `rgba(180, 83, 9, ${a})`;
  if (role === "crimson") return `rgba(158, 27, 50, ${a})`;
  if (role === "cobalt") return `rgba(22, 50, 100, ${a})`;
  return `rgba(8, 20, 44, ${a})`;
}

export function ExoplanetSpectrumCanvas(props: { boost: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dots = useMemo(() => buildExoplanetSpectrumDots(), []);
  const [dragYaw, setDragYaw] = useState(0);
  const dragStartRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let angle = 0;

    const renderFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      angle += props.boost ? 0.015 : 0.004;
      const yaw = angle + dragYaw;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const scale = Math.min(w, h) * 0.24;

      for (const dot of dots) {
        const z = -dot.x * sinY + dot.z * cosY;
        const depth = 5.4 - z;
        if (depth <= 1.0) continue;
        const xProj = (dot.x * cosY + dot.z * sinY) * (scale / depth) * 3.4;
        const yProj = dot.y * (scale / depth) * 3.4;
        const alpha = Math.max(0.2, Math.min(0.95, (6.5 - depth) / 3.2));
        ctx.fillStyle = resolveDotColor(dot.role, alpha, props.boost);
        ctx.beginPath();
        ctx.arc(w / 2 + xProj, h / 2 - yProj, dot.size * (props.boost ? 1.15 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [dots, dragYaw, props.boost]);

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={(e) => {
        dragStartRef.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (dragStartRef.current === null) return;
        const delta = e.clientX - dragStartRef.current;
        dragStartRef.current = e.clientX;
        setDragYaw((prev) => prev + delta * 0.008);
      }}
      onPointerUp={() => {
        dragStartRef.current = null;
      }}
      onPointerLeave={() => {
        dragStartRef.current = null;
      }}
      className="w-full h-full cursor-grab active:cursor-grabbing"
    />
  );
}
