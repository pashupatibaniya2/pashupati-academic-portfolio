"use client";
import { useEffect, useRef } from "react";

export default function Network3D() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = innerWidth < 680 ? 34 : 64;
    const pts = Array.from({ length: n }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return [r * Math.cos(a), y, r * Math.sin(a)];
    });
    const links: number[][] = [];
    pts.forEach((p, i) => pts.forEach((q, j) => {
      if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < (n > 40 ? 0.55 : 0.75)) links.push([i, j]);
    }));
    let id = 0;
    const draw = (t: number) => {
      const s = c.clientWidth, d = devicePixelRatio || 1;
      if (c.width !== Math.round(s * d)) c.width = c.height = Math.round(s * d);
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, s, s);
      const a = t / 6000, v = pts.map(([x, y, z]) => {
        const X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a);
        const k = 3 / (3.6 + Z);
        return [s / 2 + X * k * s * 0.44, s / 2 + y * k * s * 0.44, k];
      });
      links.forEach(([i, j], m) => {
        const p = v[i], q = v[j];
        g.strokeStyle = `rgba(110,190,255,${0.3 * p[2] * q[2]})`;
        g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
        if (m % 9 === 0) {
          const f = (t / 1800 + m * 0.13) % 1;
          g.fillStyle = "#fff";
          g.fillRect(p[0] + (q[0] - p[0]) * f - 1.5, p[1] + (q[1] - p[1]) * f - 1.5, 3, 3);
        }
      });
      v.forEach(([x, y, k]) => {
        g.fillStyle = `rgba(120,220,230,${k - 0.2})`;
        g.beginPath(); g.arc(x, y, 3.2 * k, 0, 7); g.fill();
      });
      if (!still) id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, []);
  return <canvas ref={ref} className="net3d" role="img" aria-label="Rotating 3D network of connected nodes" />;
}
