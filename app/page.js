"use client";
import { useEffect, useRef, useState } from "react";
import { T, CAL, MAPS_URL } from "@/lib/content";
import Envelope from "@/components/Envelope";
import ScratchTile from "@/components/ScratchTile";
import Countdown from "@/components/Countdown";
import Petals from "@/components/Petals";
import Music from "@/components/Music";
import Timeline from "@/components/Timeline";
import Marquee from "@/components/Marquee";
import { Orn, Sprig, Lotus } from "@/components/Ornaments";
import Mandala from "@/components/Mandala";

// A gold double frame that draws itself around the hero once the envelope opens
function DrawFrame() {
  return (
    <div className="drawframe" aria-hidden="true">
      {[0, 1].map((k) => (
        <div className={`df df${k}`} key={k}><i className="t" /><i className="r" /><i className="b" /><i className="l" /></div>
      ))}
    </div>
  );
}

export default function Page() {
  const [lang, setLang] = useState("mr");
  const [opened, setOpened] = useState(false);
  const [burst, setBurst] = useState(0);
  const [scratched, setScratched] = useState(0);
  const [revealAll, setRevealAll] = useState(false);
  const music = useRef(null);
  const t = T[lang];
  const L = lang === "mr" ? "lang-mr" : "";

  useEffect(() => {
    try { if (localStorage.getItem("yp-lang-v2") === "en") setLang("en"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("yp-lang-v2", lang); } catch {}
  }, [lang]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: 0.18 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => { if (scratched >= 3) { setRevealAll(true); setBurst((b) => b + 1); } }, [scratched]);

  const onOpen = () => {
    document.body.classList.remove("locked");
    music.current?.start();
    setTimeout(() => setOpened(true), 1500);
    setTimeout(() => setBurst((b) => b + 1), 1900);
  };

  return (
    <>
      <Envelope t={t} lang={lang} onOpen={onOpen} />
      <div className="lang" role="group" aria-label="Language">
        <button aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
        <button aria-pressed={lang === "mr"} onClick={() => setLang("mr")}>मराठी</button>
      </div>
      <Music ref={music} label={t.music} />
      <Petals burst={burst} />

      <header className={`hero ${opened ? "go" : ""}`}>
        <div className="glow" aria-hidden="true" />
        <Mandala className="hero-mandala" />
        <div className="card herocard">
          <DrawFrame />
          <span className="corner c1" aria-hidden="true" /><span className="corner c2" aria-hidden="true" /><span className="corner c3" aria-hidden="true" /><span className="corner c4" aria-hidden="true" />
          <p className={`kicker h1a ${L}`}>{t.ganesh}</p>
          <div className="mono h1a" style={{ "--i": 1 }} aria-hidden="true">
            <span className="mono-d"><span className="mono-t script">{lang === "mr" ? "यो" : "Y"}</span></span>
            <i />
            <span className="mono-d"><span className="mono-t script">{lang === "mr" ? "पू" : "P"}</span></span>
          </div>
          <h1 className={L}>
            <span className="ink script shimmer" style={{ "--i": 2 }}>{t.groom}</span>
            <span className="amp script shimmer h1a" style={{ "--i": 3 }}>{t.and}</span>
            <span className="ink script shimmer" style={{ "--i": 4 }}>{t.bride}</span>
          </h1>
          <p className={`sub h1a ${L}`} style={{ "--i": 6 }}>{t.gettingMarried}</p>
          <div className="std h1a" style={{ "--i": 7 }}>
            <div><small className={L}>{lang === "mr" ? "रविवार" : "Sunday"}</small><b>{lang === "mr" ? "१३" : "13"}</b><span className={L}>{lang === "mr" ? "हळदी" : "Haldi"}</span></div>
            <em aria-hidden="true" />
            <div><small className={L}>{lang === "mr" ? "डिसेंबर २०२६" : "December 2026"}</small><b className={`std-place ${L}`}>{lang === "mr" ? "खेड-दिगर" : "Khed-Digar"}</b><span className={L}>{lang === "mr" ? "ता. शहादा" : "Tal: Shahada"}</span></div>
            <em aria-hidden="true" />
            <div><small className={L}>{lang === "mr" ? "सोमवार" : "Monday"}</small><b>{lang === "mr" ? "१४" : "14"}</b><span className={L}>{lang === "mr" ? "विवाह · ११:२१" : "Wedding · 11:21"}</span></div>
          </div>
          <div className="scrollcue h1a" style={{ "--i": 8 }} aria-hidden="true"><span /></div>
        </div>
      </header>

      <Marquee text={t.marquee} L={L} />

      <main className="wrap">
        <section className="sec reveal">
          <div className="card">
            <Sprig pos="tl" /><Sprig pos="tr" />
            <p className={`kicker ${L}`}>{t.kulswamini}</p>
            <h2 className={L} style={{ marginTop: 10 }}>{t.blessingsTitle}</h2>
            <p className={L} style={{ margin: 0 }}>{t.blessingsLine}</p>
            <Orn />
            <div className="fam stagger">
              <div><b className={L}>{t.groomFamLabel}</b><span className={L}>{t.groomFam}</span></div>
              <div><b className={L}>{t.brideFamLabel}</b><span className={L}>{t.brideFam}</span></div>
            </div>
          </div>
        </section>

        <section className="sec reveal couple-sec">
          <div className="couple">
            <span className={`nm script shimmer from-l ${L}`}>{t.groomFull}</span>
            <span className={`par from-l ${L}`}>{t.groomParent}</span>
            <span className="knot" aria-hidden="true">
              <svg viewBox="0 0 120 40"><path d="M2 20H44M76 20H118" /><path className="hrt" d="M60 34C48 26 42 20 44 13c1.6-5 9-6 16 2 7-8 14.4-7 16-2 2 7-4 13-16 21Z" /></svg>
            </span>
            <span className={`with ${L}`}>{t.with}</span>
            <span className={`nm script shimmer from-r ${L}`}>{t.brideFull}</span>
            <span className={`par from-r ${L}`}>{t.brideParent}</span>
          </div>
        </section>

        <section className="sec reveal">
          <div className="card">
            <Sprig pos="tl" /><Sprig pos="br" />
            <h2 className={L}>{t.dateTitle}</h2>
            <p className={`muted ${L}`} style={{ margin: 0 }}>{t.scratch}</p>
            <div className="tiles stagger">
              <ScratchTile onDone={() => setScratched((n) => n + 1)} revealed={revealAll}><b>14</b><small className={L}>{t.day}</small></ScratchTile>
              <ScratchTile onDone={() => setScratched((n) => n + 1)} revealed={revealAll}><b className={lang === "mr" ? "lang-mr" : "sm"}>{t.monthName}</b><small className={L}>{t.month}</small></ScratchTile>
              <ScratchTile onDone={() => setScratched((n) => n + 1)} revealed={revealAll}><b>2026</b><small className={L}>{t.year}</small></ScratchTile>
            </div>
            {revealAll && <p className={`muted pop ${L}`}>{t.muhurat}</p>}
            <Countdown t={t} />
          </div>
        </section>

        <section className="sec msg reveal">
          <div className="card">
            <Sprig pos="tr" /><Sprig pos="bl" />
            <h2 className={L}>{t.invitedTitle}</h2>
            <Orn />
            <p className={L}>{t.dear}</p>
            <p className={L}>{t.message}</p>
            <p className={`sign script shimmer ${L}`}>{t.signoff}</p>
          </div>
        </section>

        <section className="sec reveal">
          <Lotus />
          <h2 className={L}>{t.scheduleTitle}</h2>
          <Orn />
          <Timeline days={t.days} L={L} addCal={t.addCal} cal={CAL} />
        </section>

        <section className="sec reveal">
          <h2 className={L}>{t.venueTitle}</h2>
          <Orn />
          <div className="venue">
            <svg className="pin" viewBox="0 0 60 70" aria-hidden="true"><ellipse cx="30" cy="64" rx="12" ry="3" fill="#0000001a" /><path d="M30 4C18 4 10 13 10 24c0 15 20 36 20 36s20-21 20-36C50 13 42 4 30 4Z" fill="#fff" stroke="#c7a052" strokeWidth="2" /><path d="M30 31c-6-4-9-7-8-11 1-3 5-3 8 1 3-4 7-4 8-1 1 4-2 7-8 11Z" fill="#c7a052" /></svg>
            <p className={`pl ${L}`}>{t.venue}</p>
            <p className={`muted ${L}`} style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>{t.venueWhen}</p>
            <a className={`btn solid shine ${L}`} href={MAPS_URL} target="_blank" rel="noopener noreferrer">{t.maps}</a>
          </div>
        </section>
      </main>

      <section className="joy reveal">
        <h2 className={L}>{t.joyTitle}</h2>
        <p className={L}>{t.joy}</p>
      </section>

      <footer className="end reveal">
        <p className={`big script shimmer ${L}`}>{t.hope}</p>
        <p className={`names ${L}`}>{t.couple}</p>
        <div className="comp"><span className={L}>{t.compliments}</span><b className={L}>{t.hosts}</b></div>
      </footer>
    </>
  );
}
