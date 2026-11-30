"use client";
// Background music.
// 1) If you add your own song at /public/music.mp3, that file is played.
// 2) Otherwise an original instrumental (tanpura drone, santoor, bansuri-style
//    flute and soft tabla in Raag Yaman) is synthesised live in the browser.
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const SA = 261.63; // C4
const f = (semi) => SA * Math.pow(2, semi / 12);
// Raag Yaman: S R G M# P D N
const MELODY = [
  [-1, 1], [2, 1], [4, 2],
  [6, 1], [4, 1], [2, 1], [0, 1],
  [-1, 1], [2, 1], [4, 1], [7, 1],
  [6, 2], [4, 2],
  [4, 1], [6, 1], [7, 1], [9, 1],
  [11, 1], [9, 1], [7, 2],
  [6, 1], [4, 1], [2, 1], [4, 1],
  [0, 4],
];
const ARPS = [[0, 7, 12, 16], [-1, 4, 7, 11], [2, 6, 9, 14], [0, 4, 7, 12]];
const BPM = 76;
const BEAT = 60 / BPM;
const LOOP = 32;

class Synth {
  constructor() {
    const C = (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
    this.master = C.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(C.destination);
    // simple reverb from a decaying noise impulse
    const len = C.sampleRate * 2.4, ir = C.createBuffer(2, len, C.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    this.rev = C.createConvolver(); this.rev.buffer = ir;
    const rg = C.createGain(); rg.gain.value = 0.35;
    this.rev.connect(rg).connect(this.master);
    this.dry = C.createGain(); this.dry.gain.value = 0.8; this.dry.connect(this.master);
    this.delay = C.createDelay(); this.delay.delayTime.value = BEAT * 0.75;
    const fb = C.createGain(); fb.gain.value = 0.28;
    this.delay.connect(fb).connect(this.delay);
    this.delay.connect(this.rev);
    this.noise = C.createBuffer(1, C.sampleRate * 0.3, C.sampleRate);
    const nd = this.noise.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.next = C.currentTime + 0.1; this.step = 0; this.mel = 0; this.melAt = 0;
  }
  out(node, wet = 0.5) { node.connect(this.dry); const w = this.ctx.createGain(); w.gain.value = wet; node.connect(w).connect(this.rev); }
  env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  tanpura(freq, t) {
    const C = this.ctx, o = C.createOscillator(), lp = C.createBiquadFilter(), g = C.createGain();
    o.type = "sawtooth"; o.frequency.value = freq; lp.type = "lowpass"; lp.frequency.value = 1100; lp.Q.value = 3;
    this.env(g, t, 0.02, 0.045, 3.2); o.connect(lp).connect(g); this.out(g, 0.7); o.start(t); o.stop(t + 3.4);
  }
  santoor(freq, t) {
    const C = this.ctx, o = C.createOscillator(), o2 = C.createOscillator(), g = C.createGain();
    o.type = "triangle"; o.frequency.value = freq; o2.type = "sine"; o2.frequency.value = freq * 2.01;
    this.env(g, t, 0.004, 0.06, 0.7); o.connect(g); o2.connect(g); this.out(g, 0.5); g.connect(this.delay);
    o.start(t); o2.start(t); o.stop(t + 0.8); o2.stop(t + 0.8);
  }
  flute(freq, t, dur) {
    const C = this.ctx, o = C.createOscillator(), v = C.createOscillator(), vg = C.createGain(), g = C.createGain(), lp = C.createBiquadFilter();
    o.type = "sine"; o.frequency.setValueAtTime(freq * 0.985, t); o.frequency.exponentialRampToValueAtTime(freq, t + 0.09);
    v.frequency.value = 5.2; vg.gain.value = freq * 0.006; v.connect(vg).connect(o.frequency);
    lp.type = "lowpass"; lp.frequency.value = 2600;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + 0.08);
    g.gain.setValueAtTime(0.1, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25);
    o.connect(lp).connect(g); this.out(g, 0.6); g.connect(this.delay);
    o.start(t); v.start(t); o.stop(t + dur + 0.3); v.stop(t + dur + 0.3);
  }
  dha(t, gain) {
    const C = this.ctx, o = C.createOscillator(), g = C.createGain();
    o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.25);
    this.env(g, t, 0.005, gain, 0.35); o.connect(g); this.out(g, 0.25); o.start(t); o.stop(t + 0.45);
  }
  na(t, gain) {
    const C = this.ctx, s = C.createBufferSource(), bp = C.createBiquadFilter(), g = C.createGain();
    s.buffer = this.noise; bp.type = "bandpass"; bp.frequency.value = 3200; bp.Q.value = 6;
    this.env(g, t, 0.002, gain, 0.09); s.connect(bp).connect(g); this.out(g, 0.3); s.start(t); s.stop(t + 0.12);
  }
  schedule() {
    const C = this.ctx;
    while (this.next < C.currentTime + 0.25) {
      const t = this.next, s = this.step % (LOOP * 2), beat = s / 2, bar = Math.floor(beat / 4);
      if (s % 2 === 0) {
        const tp = [f(-5), f(0), f(0), f(-12)][beat % 4];
        this.tanpura(tp, t);
        if (beat % 4 === 0) this.dha(t, 0.16); else if (beat % 4 === 2) this.dha(t, 0.09);
      } else this.na(t, beat % 4 === 3.5 ? 0.05 : 0.03);
      const arp = ARPS[bar % 4];
      this.santoor(f(arp[s % 4] + 12), t);
      if (beat === this.melAt) {
        const [n, d] = MELODY[this.mel];
        this.flute(f(n + 12), t, d * BEAT * 0.95);
        this.melAt += d; this.mel++;
        if (this.mel >= MELODY.length) { this.mel = 0; this.melAt = 0; }
      }
      this.next += BEAT / 2; this.step++;
      if (this.step % (LOOP * 2) === 0) this.melAt = 0;
    }
  }
  play() {
    this.ctx.resume();
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0.55, this.ctx.currentTime, 0.8);
    if (!this.timer) this.timer = setInterval(() => this.schedule(), 60);
  }
  pause() {
    this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
    setTimeout(() => { clearInterval(this.timer); this.timer = null; this.ctx.suspend(); }, 700);
  }
}

const Music = forwardRef(function Music({ label }, ref) {
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const eng = useRef(null);

  const getEngine = async () => {
    if (eng.current) return eng.current;
    let file = false;
    try { const r = await fetch("/music.mp3", { method: "HEAD" }); file = r.ok; } catch {}
    if (file) {
      const a = new Audio("/music.mp3"); a.loop = true; a.volume = 0.6;
      eng.current = { play: () => a.play().catch(() => {}), pause: () => a.pause() };
    } else {
      const s = new Synth();
      eng.current = { play: () => s.play(), pause: () => s.pause() };
    }
    return eng.current;
  };
  const start = async () => { setReady(true); try { (await getEngine()).play(); setOn(true); } catch {} };
  const toggle = async () => {
    const e = await getEngine(); setReady(true);
    if (on) { e.pause(); setOn(false); } else { e.play(); setOn(true); }
  };
  useImperativeHandle(ref, () => ({ start }));

  return (
    <button className={`music ${on ? "on" : ""} ${ready ? "ready" : ""}`} onClick={toggle} aria-pressed={on} aria-label={label}>
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="mlabel">{on ? "♪" : "♪ off"}</span>
    </button>
  );
});
export default Music;
