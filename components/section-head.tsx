import { cn } from "@/lib/utils";

/** Two-column editorial section heading: label + big serif title, optional intro. */
export function SectionHead({
  label,
  title,
  intro,
  dark,
  className,
}: {
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16", className)}>
      <div className="reveal">
        <span className="label">{label}</span>
        <h2
          className={cn(
            "mt-6 font-serif text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02]",
            dark ? "text-cream" : "text-navy",
          )}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p
          className={cn(
            "reveal max-w-lg font-sans text-[1.05rem] leading-relaxed lg:justify-self-end lg:pb-2",
            dark ? "text-cream/65" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
