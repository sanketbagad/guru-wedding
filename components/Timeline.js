"use client";
import { useEffect, useRef } from "react";

const Haldi = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24h32c0 9-7 15-16 15S8 33 8 24Z" fill="#f6e3a6" stroke="#9c7a33" strokeWidth="1.5"/><path d="M14 24c2-5 6-7 10-7s8 2 10 7" fill="#e9b93f" stroke="#9c7a33" strokeWidth="1.5"/><path d="M30 10c3 2 4 5 2 8" fill="none" stroke="#9c7a33" strokeWidth="1.5"/><circle cx="31" cy="9" r="2" fill="#c7a052"/></svg>
);
const Kalash = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 22c0-4 4-6 10-6s10 2 10 6c4 3 5 7 3 11-2 5-7 8-13 8s-11-3-13-8c-2-4-1-8 3-11Z" fill="#fbf1d6" stroke="#9c7a33" strokeWidth="1.5"/><path d="M18 16c-3-4-1-8 2-9M30 16c3-4 1-8-2-9M24 15V5" fill="none" stroke="#7d8f69" strokeWidth="1.5"/><circle cx="24" cy="5" r="3" fill="#c7a052"/><path d="M14 29h20" stroke="#c7a052" strokeWidth="1.5"/></svg>
);

export default function Timeline({ days, L, addCal, cal }) {
  const ref = useRef(null);
  const seen = useRef(false);
  // re-run when the language changes so every item is (re)observed and stays visible
  useEffect(() => {
    const el = ref.current;
    const items = el.querySelectorAll(".tl-item");
    if (seen.current) items.forEach((i) => i.classList.add("in"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.current = true; } }), { threshold: 0.2 });
    items.forEach((i) => io.observe(i));
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect(), vh = innerHeight;
        const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, [L]);
  return (
    <div className="tline" ref={ref}>
      <div className="tl-line"><div className="tl-fill" /></div>
      {days.map((d, i) => (
        <div className="tl-item" key={d.cal} style={{ "--d": `${i * 0.12}s` }}>
          <div className="tl-node">{d.cal === "haldi" ? <Haldi /> : <Kalash />}</div>
          <div className="tl-card">
            <div className="dhead"><b className={L}>{d.label}</b><span className={L}>{d.date}</span></div>
            {d.events.map((e) => (
              <div className="ev" key={e.name}>
                <div className={`t ${L}`}>{e.time}</div>
                <div><h3 className={L}>{e.name}</h3><p className={L}>{e.place}</p></div>
              </div>
            ))}
            <a className={`btn shine ${L}`} href={cal[d.cal]} target="_blank" rel="noopener noreferrer">{addCal}</a>
          </div>
        </div>
      ))}
    </div>
  );
}
