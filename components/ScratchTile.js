"use client";
import { useEffect, useRef } from "react";

// A square gold-foil tile the guest scratches away to reveal what's underneath.
export default function ScratchTile({ children, onDone, revealed }) {
  const ref = useRef(null);
  const st = useRef({ down: false, done: false });

  useEffect(() => {
    const c = ref.current;
    const paint = () => {
      if (st.current.done) return;
      const r = c.getBoundingClientRect();
      if (!r.width) return;
      const d = window.devicePixelRatio || 1;
      c.width = r.width * d;
      c.height = r.height * d;
      const x = c.getContext("2d");
      x.setTransform(d, 0, 0, d, 0, 0);
      const g = x.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, "#f6e6b4");
      g.addColorStop(0.45, "#d4ae5e");
      g.addColorStop(0.7, "#f0d99b");
      g.addColorStop(1, "#b18a3b");
      x.fillStyle = g;
      x.fillRect(0, 0, r.width, r.height);
      for (let i = 0; i < 160; i++) {
        x.fillStyle = i % 2 ? "#fff6d855" : "#9c7a3344";
        x.fillRect(Math.random() * r.width, Math.random() * r.height, 1.4, 1.4);
      }
      x.fillStyle = "#8a6a2a";
      x.font = "18px serif";
      x.textAlign = "center";
      x.fillText("✦", r.width / 2, r.height / 2 + 6);
    };
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (revealed) finish();
  }, [revealed]);

  const finish = () => {
    const c = ref.current;
    if (!c || c.style.opacity === "0") return;
    st.current.done = true;
    c.style.transition = "opacity .5s";
    c.style.opacity = "0";
    c.style.pointerEvents = "none";
  };

  const scratch = (e) => {
    if (!st.current.down || st.current.done) return;
    const c = ref.current;
    const r = c.getBoundingClientRect();
    const x = c.getContext("2d");
    x.globalCompositeOperation = "destination-out";
    x.beginPath();
    x.arc(e.clientX - r.left, e.clientY - r.top, Math.max(16, r.width * 0.14), 0, Math.PI * 2);
    x.fill();
    const px = x.getImageData(0, 0, c.width, c.height).data;
    let z = 0;
    for (let i = 3; i < px.length; i += 64) if (px[i] === 0) z++;
    if (z / (px.length / 64) > 0.45) {
      finish();
      onDone();
    }
  };

  return (
    <div className="tile">
      <div className="v">{children}</div>
      <canvas
        ref={ref}
        tabIndex={0}
        aria-label="Scratch to reveal, or press Enter"
        onPointerDown={(e) => { st.current.down = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }}
        onPointerMove={scratch}
        onPointerUp={() => (st.current.down = false)}
        onPointerCancel={() => (st.current.down = false)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); finish(); onDone(); } }}
      />
    </div>
  );
}
