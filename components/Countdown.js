"use client";
import { useEffect, useState } from "react";
import { WEDDING_AT } from "@/lib/content";

const target = Date.parse(WEDDING_AT);
const pad = (n) => String(n).padStart(2, "0");

export default function Countdown({ t }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const s = now == null ? null : Math.max(0, Math.floor((target - now) / 1000));
  const vals = s == null ? ["–", "–", "–", "–"] : [String(Math.floor(s / 86400)), pad(Math.floor((s % 86400) / 3600)), pad(Math.floor((s % 3600) / 60)), pad(s % 60)];
  return (
    <>
      <div className="count">
        {vals.map((v, i) => (
          <div key={i}><b><span key={v} className="flip">{v}</span></b><span>{t.units[i]}</span></div>
        ))}
      </div>
      {s === 0 && <p className="muted">{t.arrived}</p>}
    </>
  );
}
