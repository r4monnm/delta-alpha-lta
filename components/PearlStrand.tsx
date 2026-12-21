type Props = {
  /** Fills the area above the hanging curve, so the strand can sit on a section's edge. */
  fill?: string;
  className?: string;
};

const WIDTH = 1440;
const SAG = 92;
const TOP = 10;

const curveY = (x: number) => TOP + SAG * (1 - ((x - WIDTH / 2) / (WIDTH / 2)) ** 2);

/** Pearls graduate in size toward the middle, like a real strand. */
const pearls = (() => {
  const out: { x: number; y: number; r: number }[] = [];
  let x = -4;
  while (x < WIDTH + 8) {
    const r = 3 + 4.5 * (1 - Math.abs(x - WIDTH / 2) / (WIDTH / 2)) ** 1.4;
    const step = Number.isFinite(r) ? r : 3;
    out.push({ x: Math.round(x * 10) / 10, y: Math.round(curveY(x) * 10) / 10, r: Math.round(step * 10) / 10 });
    x += step * 2 + 1.5;
  }
  return out;
})();

export default function PearlStrand({ fill, className = "" }: Props) {
  const id = fill ? "pearl-edge" : "pearl-strand";
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox={`0 0 ${WIDTH} 116`} className="relative left-1/2 block w-full min-w-[900px] -translate-x-1/2">
        <defs>
          <radialGradient id={id} cx="35%" cy="30%" r="75%">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.55" stopColor="#e3dfe1" />
            <stop offset="1" stopColor="#a1798c" />
          </radialGradient>
        </defs>
        {fill && <path d={`M0 0V${TOP}Q${WIDTH / 2} ${TOP + SAG * 2} ${WIDTH} ${TOP}V0Z`} fill={fill} />}
        {pearls.map((p) => (
          <circle key={p.x} cx={p.x} cy={p.y} r={p.r} fill={`url(#${id})`} />
        ))}
      </svg>
    </div>
  );
}
