// Gold wax seal with a hand-drawn heart, drawn in SVG.
const blob = (() => {
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r = 92 + 3.2 * Math.sin(a * 5 + 1) + 2 * Math.sin(a * 11);
    pts.push([100 + r * Math.cos(a), 100 + r * Math.sin(a)]);
  }
  return "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L") + " Z";
})();

const heart = (dx, dy, s) =>
  `M${100 + dx} ${148 + dy}C${70 + dx} ${126 + dy} ${52 + dx} ${104 + dy} ${56 * s + dx} ${80 + dy}C${60 + dx} ${56 + dy} ${88 + dx} ${50 + dy} ${100 + dx} ${76 + dy}C${112 + dx} ${48 + dy} ${142 + dx} ${54 + dy} ${146 + dx} ${80 + dy}C${150 + dx} ${106 + dy} ${130 + dx} ${126 + dy} ${100 + dx} ${148 + dy}Z`;

export default function Seal() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="sg" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#fbeab8" />
          <stop offset=".45" stopColor="#dcb767" />
          <stop offset=".85" stopColor="#b48c3c" />
          <stop offset="1" stopColor="#9a7630" />
        </radialGradient>
        <linearGradient id="sg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2d690" />
          <stop offset="1" stopColor="#c9a252" />
        </linearGradient>
        <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r=".9" fill="#a9853a" opacity=".55" />
          <circle cx="4.5" cy="4" r=".7" fill="#fff3cf" opacity=".6" />
        </pattern>
      </defs>
      <path d={blob} fill="url(#sg)" />
      <circle cx="100" cy="100" r="76" fill="url(#sg2)" />
      <circle cx="100" cy="100" r="76" fill="none" stroke="#a7823a" strokeWidth="2.2" />
      <circle cx="100" cy="100" r="80" fill="none" stroke="#fbe9b6" strokeWidth="1.2" opacity=".8" />
      <path d={heart(0, 0, 1)} fill="url(#grain)" />
      <path d={heart(0, 0, 1)} fill="none" stroke="#9a7630" strokeWidth="3" strokeLinejoin="round" />
      <path d={heart(-4, 3, 1.02)} fill="none" stroke="#a9853a" strokeWidth="1.6" opacity=".9" />
      <path d={heart(3, -2, 0.98)} fill="none" stroke="#fff0c4" strokeWidth="1.2" opacity=".7" />
      <path d="M96 76 Q99 86 97 92" stroke="#9a7630" strokeWidth="2" fill="none" />
    </svg>
  );
}
