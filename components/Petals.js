"use client";
import { useEffect, useRef } from "react";

// Soft falling petals; a bigger shower whenever `burst` changes.
export default function Petals({ burst }) {
  const ref = useRef(null);
  const api = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current, cx = cv.getContext("2d");
    let W, H, raf, last = performance.now();
    const P = [];
    const cols = ["#ead39a", "#f4e6c4", "#c7a052", "#dfe6ee", "#f6efe0"];
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    size();
    addEventListener("resize", size);
    const add = (y) => P.push({ x: Math.random() * W, y: y ?? -20, v: 35 + Math.random() * 55, a: 20 + Math.random() * 40, f: 0.6 + Math.random(), ph: Math.random() * 6, r: 5 + Math.random() * 6, c: cols[P.length % 5] });
    api.current = (n) => { for (let i = 0; i < n; i++) add(-Math.random() * H * 0.6); };
    const loop = (n) => {
      const dt = Math.min(0.05, (n - last) / 1000); last = n;
      if (P.length < 16 && Math.random() < 0.035) add();
      cx.clearRect(0, 0, W, H);
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.y += p.v * dt; p.ph += p.f * dt;
        if (p.y > H + 20) { P.splice(i, 1); continue; }
        cx.save(); cx.translate(p.x + p.a * Math.sin(p.ph), p.y); cx.rotate(p.ph * 1.4);
        cx.scale(1, 0.45 + 0.35 * Math.abs(Math.sin(p.ph * 2))); cx.globalAlpha = 0.9; cx.fillStyle = p.c;
        cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * 0.7, 0, 0, Math.PI * 2); cx.fill(); cx.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  useEffect(() => { if (burst && api.current) api.current(45); }, [burst]);
  return <canvas ref={ref} className="fx" aria-hidden="true" />;
}
