import Image from "next/image";
import { cn } from "@/lib/utils";

/** Rotating circular seal: text ring around the TSC emblem. */
export function Seal({
  className,
  text = "Agréé par l'État · Terre Sure Conseils · ",
  dark = true,
}: {
  className?: string;
  text?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("relative aspect-square", className)}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <text
          fill="currentColor"
          fontSize="11.5"
          letterSpacing="3.1"
          style={{ fontFamily: "var(--font-inter)", textTransform: "uppercase", fontWeight: 600 }}
        >
          {/* circumference = 2π·78 ≈ 490 → text spans the full ring */}
          <textPath href="#seal-circle" textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[31%] grid place-items-center">
        <Image
          src={dark ? "/img/logo-mark-light.png" : "/img/logo-mark.png"}
          alt=""
          width={120}
          height={110}
          className="h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}
