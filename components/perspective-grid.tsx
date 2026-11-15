import { cn } from "@/lib/utils";

/**
 * Gold land-parcel floor in perspective — echoes the grid under the TSC logo.
 * Lines draw themselves in on load (see .draw in globals.css).
 */
export function PerspectiveGrid({ className }: { className?: string }) {
  const W = 1600;
  const H = 420;
  const vp = { x: W / 2, y: -520 }; // vanishing point above the plane

  // rays from the vanishing point to the bottom edge
  const rays: string[] = [];
  for (let x = -1600; x <= W + 1600; x += 160) {
    // intersect ray with y=0 (top of plane) and y=H (bottom)
    const t0 = (0 - vp.y) / (H - vp.y);
    const x0 = vp.x + (x - vp.x) * t0;
    rays.push(`M${x0.toFixed(1)} 0L${x} ${H}`);
  }

  // horizontal lines with perspective spacing
  const rows: string[] = [];
  for (let k = 1; k <= 9; k++) {
    const y = H * (1 - 1 / (1 + k * 0.32)) * 1.35;
    if (y < H) rows.push(`M0 ${y.toFixed(1)}H${W}`);
  }

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={cn("pointer-events-none", className)}
      style={{
        maskImage: "linear-gradient(to bottom, transparent, #000 45%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 45%)",
      }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {rays.map((d, i) => (
          <path key={`r${i}`} d={d} pathLength={1} className="draw" style={{ animationDelay: `${0.3 + i * 0.04}s` }} />
        ))}
        {rows.map((d, i) => (
          <path key={`h${i}`} d={d} pathLength={1} className="draw" style={{ animationDelay: `${0.9 + i * 0.08}s` }} />
        ))}
      </g>
    </svg>
  );
}
