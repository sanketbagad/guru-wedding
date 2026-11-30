export function Orn() {
  return (
    <svg className="orn" viewBox="0 0 200 18" aria-hidden="true">
      <path d="M4 9H80M120 9H196" stroke="#c7a052" strokeWidth="1" />
      <rect x="1.5" y="6.5" width="5" height="5" transform="rotate(45 4 9)" fill="#c7a052" />
      <rect x="193.5" y="6.5" width="5" height="5" transform="rotate(45 196 9)" fill="#c7a052" />
      <path d="M100 16C92 11 88 7 90 4c1.5-2.4 6-2.6 10 1.5 4-4.1 8.5-3.9 10-1.5 2 3-2 7-10 12Z" fill="none" stroke="#c7a052" strokeWidth="1.3" />
    </svg>
  );
}

// fine gold line-art sprig for card corners
export function Sprig({ pos }) {
  const leaves = [[22, 20, 30], [40, 16, 10], [18, 42, 70], [58, 22, -10], [30, 58, 80], [76, 30, -20]];
  return (
    <svg className={`sprig ${pos}`} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M6 6C30 20 60 26 104 30M6 6C18 30 24 60 28 104" stroke="#c7a052" strokeWidth="1" fill="none" />
      {leaves.map(([x, y, a], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 0C6-6 16-6 22 0C16 6 6 6 0 0Z" fill="none" stroke="#c7a052" strokeWidth="1" />
      ))}
      <circle cx="10" cy="10" r="5" fill="none" stroke="#c7a052" strokeWidth="1" />
      <circle cx="10" cy="10" r="1.8" fill="#c7a052" />
      <circle cx="96" cy="26" r="1.6" fill="#c7a052" /><circle cx="25" cy="96" r="1.6" fill="#c7a052" />
    </svg>
  );
}

export function Lotus() {
  const petals = [-60, -35, -15, 0, 15, 35, 60];
  return (
    <svg viewBox="0 0 110 70" width="110" height="70" style={{ display: "block", margin: "0 auto 6px" }} aria-hidden="true">
      {petals.map((a, i) => {
        const h = i === 3 ? 46 : i % 3 === 0 ? 30 : 40;
        return (
          <path key={a} transform={`rotate(${a} 55 62)`} d={`M55 62C45 ${62 - h * 0.5} 48 ${62 - h} 55 ${58 - h}C62 ${62 - h} 65 ${62 - h * 0.5} 55 62Z`}
            fill={i % 2 ? "#fbf4e2" : "#f3e4bf"} stroke="#c7a052" strokeWidth="1" />
        );
      })}
      <path d="M20 64Q55 54 90 64" stroke="#c7a052" strokeWidth="1.4" fill="none" />
    </svg>
  );
}
