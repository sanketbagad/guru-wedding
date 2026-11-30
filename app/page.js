"use client";
import { useEffect, useState } from "react";
import { T, CAL, MAPS_URL } from "@/lib/content";
import Envelope from "@/components/Envelope";
import ScratchTile from "@/components/ScratchTile";
import Countdown from "@/components/Countdown";
import Petals from "@/components/Petals";
import { Orn, Sprig, Lotus } from "@/components/Ornaments";

export default function Page() {
  const [lang, setLang] = useState("en");
  const [burst, setBurst] = useState(0);
  const [scratched, setScratched] = useState(0);
  const [revealAll, setRevealAll] = useState(false);
  const t = T[lang];
  const L = lang === "mr" ? "lang-mr" : "";

  useEffect(() => {
    try { const s = localStorage.getItem("yp-lang"); if (s === "mr") setLang("mr"); } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("yp-lang", lang); } catch {}
  }, [lang]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  useEffect(() => { if (scratched >= 3) { setRevealAll(true); setBurst((b) => b + 1); } }, [scratched]);

  const opened = () => {
    document.body.classList.remove("locked");
    setTimeout(() => setBurst((b) => b + 1), 1800);
  };
  const tileDone = () => setScratched((n) => n + 1);

  return (
    <>
      <Envelope t={t} lang={lang} onOpen={opened} />
      <div className="lang" role="group" aria-label="Language">
        <button aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
        <button aria-pressed={lang === "mr"} onClick={() => setLang("mr")}>मराठी</button>
      </div>
      <Petals burst={burst} />

      <header className="hero">
        <div className="card">
          <Sprig pos="tl" /><Sprig pos="br" />
          <p className={`kicker ${L}`}>{t.ganesh}</p>
          <Orn />
          <h1 className={`script ${L}`}>{t.groom}<span className="amp">{t.and}</span>{t.bride}</h1>
          <p className={`sub ${L}`}>{t.gettingMarried}</p>
          <p className={`when ${L}`}>{t.heroDate}</p>
        </div>
      </header>

      <main className="wrap">
        <section className="sec reveal">
          <div className="card">
            <Sprig pos="tl" /><Sprig pos="tr" />
            <p className={`kicker ${L}`}>{t.kulswamini}</p>
            <h2 className={L} style={{ marginTop: 10 }}>{t.blessingsTitle}</h2>
            <p className={L} style={{ margin: 0 }}>{t.blessingsLine}</p>
            <Orn />
            <div className="fam">
              <div><b className={L}>{t.groomFamLabel}</b><span className={L}>{t.groomFam}</span></div>
              <div><b className={L}>{t.brideFamLabel}</b><span className={L}>{t.brideFam}</span></div>
            </div>
          </div>
        </section>

        <section className="sec reveal">
          <div className="couple">
            <span className={`nm script ${L}`}>{t.groomFull}</span>
            <span className={`par ${L}`}>{t.groomParent}</span>
            <span className={`with ${L}`}>{t.with}</span>
            <span className={`nm script ${L}`}>{t.brideFull}</span>
            <span className={`par ${L}`}>{t.brideParent}</span>
          </div>
        </section>

        <section className="sec reveal">
          <div className="card">
            <Sprig pos="tl" /><Sprig pos="br" />
            <h2 className={L}>{t.dateTitle}</h2>
            <p className={`muted ${L}`} style={{ margin: 0 }}>{t.scratch}</p>
            <div className="tiles">
              <ScratchTile onDone={tileDone} revealed={revealAll}><b>14</b><small className={L}>{t.day}</small></ScratchTile>
              <ScratchTile onDone={tileDone} revealed={revealAll}><b className={lang === "mr" ? "lang-mr" : "sm"}>{t.monthName}</b><small className={L}>{t.month}</small></ScratchTile>
              <ScratchTile onDone={tileDone} revealed={revealAll}><b>2026</b><small className={L}>{t.year}</small></ScratchTile>
            </div>
            {revealAll && <p className={`muted ${L}`}>{t.muhurat}</p>}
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
            <p className={`sign script ${L}`}>{t.signoff}</p>
          </div>
        </section>

        <section className="sec reveal">
          <Lotus />
          <h2 className={L}>{t.scheduleTitle}</h2>
          {t.days.map((d) => (
            <div className="day" key={d.label}>
              <div className="dhead"><b className={L}>{d.label}</b><span className={L}>{d.date}</span></div>
              {d.events.map((e) => (
                <div className="ev" key={e.name}>
                  <div className={`t ${L}`}>{e.time}</div>
                  <div><h3 className={L}>{e.name}</h3><p className={L}>{e.place}</p></div>
                </div>
              ))}
              <a className={`btn ${L}`} href={CAL[d.cal]} target="_blank" rel="noopener noreferrer">{t.addCal}</a>
            </div>
          ))}
        </section>

        <section className="sec reveal">
          <h2 className={L}>{t.venueTitle}</h2>
          <Orn />
          <div className="venue">
            <p className={`pl ${L}`}>{t.venue}</p>
            <p className={`muted ${L}`} style={{ margin: "6px 0 0", whiteSpace: "pre-wrap" }}>{t.venueWhen}</p>
            <a className={`btn solid ${L}`} href={MAPS_URL} target="_blank" rel="noopener noreferrer">{t.maps}</a>
          </div>
        </section>
      </main>

      <section className="joy reveal">
        <h2 className={L}>{t.joyTitle}</h2>
        <p className={L}>{t.joy}</p>
      </section>

      <footer className="end reveal">
        <p className={`big script ${L}`}>{t.hope}</p>
        <p className={`names ${L}`}>{t.couple}</p>
        <div className="comp"><span className={L}>{t.compliments}</span><b className={L}>{t.hosts}</b></div>
      </footer>
    </>
  );
}
