"use client";
import { useState } from "react";
import Seal from "./Seal";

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
  const cls = lang === "mr" ? "lang-mr" : "";
  return (
    <div className={`env ${open ? "open" : ""}`} role="dialog" aria-label="Invitation envelope">
      <div className="env-body paper" />
      <svg className="crease" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 L32 44" stroke="#ffffff" strokeWidth=".9" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 6, opacity: 0.9 }} />
        <path d="M0 60.4 L32 44.4" stroke="#00000014" style={{ strokeWidth: 3 }} vectorEffect="non-scaling-stroke" />
        <path d="M100 60 L68 44" stroke="#ffffff" style={{ strokeWidth: 6, opacity: 0.9 }} vectorEffect="non-scaling-stroke" />
        <path d="M100 60.4 L68 44.4" stroke="#00000014" style={{ strokeWidth: 3 }} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="flap"><div className="paper" /></div>
      <div className="seal-wrap">
        <button className="seal" onClick={go} aria-label={t.clickToOpen}><Seal /></button>
        <button className={`click ${cls}`} onClick={go}>{t.clickToOpen}</button>
      </div>
    </div>
  );
}
