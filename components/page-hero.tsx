import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Pattern } from "@/components/pattern";
import { PerspectiveGrid } from "@/components/perspective-grid";

export function PageHero({
  label,
  title,
  accent,
  intro,
  image,
  crumb,
  index,
}: {
  label: string;
  title: string;
  /** italic gold ending of the title */
  accent?: string;
  intro?: string;
  image: string;
  crumb: string;
  /** e.g. "02" — large decorative page number */
  index?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-ink text-cream">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 animate-kenburns object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-ink via-navy-ink/88 to-navy-ink/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink via-transparent to-navy-ink/70" />
      <Pattern variant="topo" tone="gold" className="-z-10 opacity-[0.08]" />
      <PerspectiveGrid className="absolute inset-x-0 bottom-0 -z-10 h-[40%] w-full text-clay/25" />

      {index && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-8 right-[4vw] -z-10 hidden font-serif text-[16rem] leading-none text-transparent lg:block"
          style={{ WebkitTextStroke: "1px rgba(194,154,60,0.28)" }}
        >
          {index}
        </span>
      )}

      <div className="wrap flex min-h-[64svh] flex-col justify-end pt-40 pb-16 sm:pb-20 lg:min-h-[70svh]">
        <nav aria-label="Fil d'Ariane" className="flex animate-rise items-center gap-2 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-cream/55">
          <Link href="/" className="transition-colors hover:text-clay-soft">Accueil</Link>
          <ChevronRight className="size-3.5 text-clay" />
          <span className="text-clay-soft">{crumb}</span>
        </nav>

        <span className="label mt-10 animate-rise [animation-delay:80ms]">{label}</span>

        <h1 className="mt-6 max-w-5xl animate-rise font-serif text-[clamp(2.6rem,6.6vw,5.8rem)] leading-[0.96] [animation-delay:160ms]">
          {title}
          {accent && (
            <>
              {" "}
              <span className="serif-i text-gilded">{accent}</span>
            </>
          )}
        </h1>

        {intro && (
          <p className="mt-8 max-w-2xl animate-rise font-sans text-lg leading-relaxed text-cream/72 [animation-delay:240ms]">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
