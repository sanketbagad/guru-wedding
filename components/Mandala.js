// Fine gold line mandala, built once on the server (deterministic).
const rings = [[24, 300, 26, 62], [18, 230, 22, 52], [14, 165, 18, 40], [10, 105, 14, 30], [8, 52, 10, 20]];
const parts = [];
rings.forEach(([n, o, rx, ry], k) => {
  for (let i = 0; i < n; i++) {
    const a = (i * 360) / n + k * 7, r = (a * Math.PI) / 180;
    const x = (400 + o * Math.sin(r)).toFixed(1), y = (400 - o * Math.cos(r)).toFixed(1);
    parts.push(<ellipse key={`${k}-${i}`} cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${a.toFixed(1)} ${x} ${y})`} />);
  }
});
[372, 268, 196, 132, 74, 22].forEach((r) => parts.push(<circle key={`c${r}`} cx="400" cy="400" r={r} />));
for (let i = 0; i < 36; i++) {
  const a = (i * 10 * Math.PI) / 180;
  parts.push(<rect key={`d${i}`} x={(400 + 338 * Math.sin(a) - 3).toFixed(1)} y={(400 - 338 * Math.cos(a) - 3).toFixed(1)} width="6" height="6" transform={`rotate(45 ${(400 + 338 * Math.sin(a)).toFixed(1)} ${(400 - 338 * Math.cos(a)).toFixed(1)})`} />);
}
export default function Mandala({ className }) {
  return (
    <svg className={className} viewBox="0 0 800 800" aria-hidden="true">
      <g fill="none" stroke="#c7a052" strokeWidth="1.2">{parts}</g>
    </svg>
  );
}
