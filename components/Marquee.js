export default function Marquee({ text, L }) {
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className={L}>{text}<i aria-hidden="true">✦</i></span>
  ));
  return (
    <div className="marquee" aria-label={text}>
      <div className="mq-track" aria-hidden="true">{items}{items}</div>
    </div>
  );
}
