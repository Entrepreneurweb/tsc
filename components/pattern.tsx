import { cn } from "@/lib/utils";

type Variant = "topo" | "cadastre" | "dots";
type Tone = "gold" | "navy" | "cream";

const dotColor: Record<Tone, string> = {
  gold: "rgba(194,154,60,0.55)",
  navy: "rgba(22,36,61,0.35)",
  cream: "rgba(247,244,236,0.35)",
};

/**
 * Decorative background motif. Place inside a `relative` + `overflow-hidden` parent.
 * - topo: topographic contour lines (large, non-repeating)
 * - cadastre: repeating land-parcel plan with boundary markers
 * - dots: fine survey dot grid
 */
export function Pattern({
  variant,
  tone = "navy",
  className,
  fade,
}: {
  variant: Variant;
  tone?: Tone;
  className?: string;
  /** soften edges with a radial mask */
  fade?: "center" | "edges" | "top" | "bottom";
}) {
  const style: React.CSSProperties =
    variant === "dots"
      ? {
          backgroundImage: `radial-gradient(${dotColor[tone]} 1px, transparent 1.4px)`,
          backgroundSize: "22px 22px",
        }
      : variant === "topo"
        ? {
            backgroundImage: `url(/patterns/topo-${tone}.svg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }
        : {
            backgroundImage: `url(/patterns/cadastre-${tone}.svg)`,
            backgroundSize: "320px 320px",
          };

  const mask =
    fade === "center"
      ? "radial-gradient(ellipse at center, #000 20%, transparent 75%)"
      : fade === "edges"
        ? "radial-gradient(ellipse at center, transparent 30%, #000 85%)"
        : fade === "top"
          ? "linear-gradient(to bottom, #000, transparent)"
          : fade === "bottom"
            ? "linear-gradient(to top, #000, transparent)"
            : undefined;

  if (mask) {
    style.maskImage = mask;
    style.WebkitMaskImage = mask;
  }

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={style}
    />
  );
}
