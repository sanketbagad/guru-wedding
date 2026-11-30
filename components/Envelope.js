"use client";
import { useState } from "react";
import Seal from "./Seal";

// deterministic gold-dust positions (no Math.random → no hydration mismatch)
const DUST = Array.from({ length: 26 }, (_, i) => {
  const r = (n) => { const x = Math.sin((i + 1) * n) * 10000; return x - Math.floor(x); };
  return { l: r(12.9) * 100, t: r(78.2) * 100, s: 2 + r(3.7) * 3, d: 6 + r(5.1) * 8, dl: -r(9.3) * 10 };
});

export default function Envelope({ t, lang, onOpen }) {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  if (gone) return null;
  const go = () => {
    if (open) return;
    setOpen(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    onOpen();
    setTimeout(() => setGone(true), reduce ? 50 : 2600);
  };
  const mr = lang === "mr";
  const cls = mr ? "lang-mr" : "";
  return (
    <div className={`env ${open ? "open" : ""}`} role="dialog" aria-label="Invitation envelope">
      <div className="env-body paper" />
      <div className="env-vignette" aria-hidden="true" />
      <svg className="crease" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 L32 44" stroke="#ffffff" style={{ strokeWidth: 6, opacity: 0.9 }} vectorEffect="non-scaling-stroke" />
        <path d="M0 60.4 L32 44.4" stroke="#00000014" style={{ strokeWidth: 3 }} vectorEffect="non-scaling-stroke" />
        <path d="M100 60 L68 44" stroke="#ffffff" style={{ strokeWidth: 6, opacity: 0.9 }} vectorEffect="non-scaling-stroke" />
        <path d="M100 60.4 L68 44.4" stroke="#00000014" style={{ strokeWidth: 3 }} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="env-border" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="flap"><div className="paper" /><div className="flap-shade" /></div>
      <div className="dust" aria-hidden="true">
        {DUST.map((p, i) => (
          <i key={i} style={{ left: `${p.l}%`, top: `${p.t}%`, width: p.s, height: p.s, animationDuration: `${p.d}s`, animationDelay: `${p.dl}s` }} />
        ))}
      </div>
      <div className="env-top">
        <span className={`env-of ${cls}`}>{mr ? "शुभ विवाह" : "The wedding of"}</span>
        <span className={`env-names script shimmer ${cls}`}>{mr ? "योगेश आणि पूजा" : "Yogesh & Pooja"}</span>
      </div>
      <div className="seal-wrap">
        <button className="seal" onClick={go} aria-label={t.clickToOpen}>
          <Seal />
          <span className="seal-glint" aria-hidden="true" />
        </button>
        <button className={`click ${cls}`} onClick={go}>{t.clickToOpen}</button>
      </div>
      <div className={`env-date ${cls}`}>
        <span>{mr ? "१३ · १४ डिसेंबर २०२६" : "13 · 14 December 2026"}</span>
        <small>{mr ? "खेड-दिगर, ता. शहादा" : "Khed-Digar, Tal: Shahada"}</small>
      </div>
    </div>
  );
}
