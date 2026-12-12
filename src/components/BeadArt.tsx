import { colorById, type ColorId } from "@/lib/content";
export function BeadDefs({ id }: { id: string }) {
  return (
    <defs>
      <radialGradient id={id} cx="32%" cy="24%" r="72%">
        <stop offset="0" stopColor="white" stopOpacity=".58" />
        <stop offset=".24" stopColor="white" stopOpacity=".08" />
        <stop offset=".65" stopColor="white" stopOpacity="0" />
        <stop offset="1" stopColor="#172b45" stopOpacity=".45" />
      </radialGradient>
    </defs>
  );
}
export function Bead({
  x: rawX,
  y: rawY,
  r = 9,
  color = "emerald",
  id,
}: {
  x: number;
  y: number;
  r?: number;
  color?: ColorId;
  id: string;
}) {
  const x = Number(rawX.toFixed(3)),
    y = Number(rawY.toFixed(3));
  return (
    <g className="bead-art">
      <circle cx={x} cy={y} r={r} fill={colorById(color).hex} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
      <ellipse
        cx={x - r * 0.25}
        cy={y - r * 0.35}
        rx={r * 0.26}
        ry={r * 0.14}
        fill="white"
        opacity=".6"
        transform={`rotate(-30 ${x - r * 0.25} ${y - r * 0.35})`}
      />
      <circle cx={x} cy={y} r={r * 0.1} fill="#172b45" opacity=".35" />
    </g>
  );
}
export function StrandArt({
  type = "waist",
  id = "strand",
  className = "",
}: {
  type?: "waist" | "tie";
  id?: string;
  className?: string;
}) {
  const points =
    type === "tie"
      ? Array.from({ length: 91 }, (_, i) => {
          const row = Math.floor(i / 7),
            col = i % 7;
          return {
            x: 220 + col * 19 + Math.sin(row) * 3,
            y: 120 + row * 20,
            color: (row % 4 === 0 ? "pearl" : "emerald") as ColorId,
          };
        })
      : Array.from({ length: 65 }, (_, i) => {
          const t = (i / 64) * Math.PI * 1.7 + 0.5;
          return {
            x: 280 + Math.cos(t) * 160,
            y: 240 + Math.sin(t) * 160,
            color: (i % 7 < 2
              ? "clay"
              : i % 7 === 2
                ? "pearl"
                : "emerald") as ColorId,
          };
        });
  return (
    <svg
      viewBox="0 0 560 480"
      role="img"
      aria-label={
        type === "tie"
          ? "Illustrated beaded tie concept"
          : "Illustrated beaded waist strand concept"
      }
      className={className}
    >
      <BeadDefs id={id} />
      {type === "tie" ? (
        <path
          d="M265 105L250 70H310L295 105L325 360L280 410L235 360Z"
          fill="#2c5793"
          opacity=".2"
        />
      ) : (
        <path
          d="M420 316C500 85 90 30 112 262S380 455 430 300"
          fill="none"
          stroke="#b3926c"
          strokeWidth="1"
        />
      )}
      {points.map((p, i) => (
        <Bead key={i} {...p} id={id} r={type === "tie" ? 9 : 7} />
      ))}
    </svg>
  );
}
