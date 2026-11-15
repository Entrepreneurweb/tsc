import Link from "next/link";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { PerspectiveGrid } from "@/components/perspective-grid";

export function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-cream">
      <Pattern variant="topo" tone="gold" className="-z-10 opacity-[0.07]" />
      <PerspectiveGrid className="absolute inset-x-0 bottom-0 -z-10 h-1/2 w-full text-clay/25" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-clay/10 blur-[120px]" />

      <div className="wrap py-28 text-center sm:py-36">
        <span className="label reveal justify-center">Passons à l&apos;action</span>
        <h2 className="reveal mx-auto mt-7 max-w-4xl font-serif text-[clamp(2.5rem,6.4vw,5.4rem)] leading-[0.98]">
          Un projet foncier{" "}
          <span className="serif-i text-gilded">en tête&nbsp;?</span>
        </h2>
        <p className="reveal mx-auto mt-7 max-w-xl font-sans text-lg leading-relaxed text-cream/70">
          Contactez nos experts dès aujourd&apos;hui pour sécuriser et valoriser
          votre patrimoine en toute sérénité.
        </p>

        <div className="reveal mt-11 flex flex-col items-stretch justify-center gap-4 xs:flex-row xs:items-center">
          <Link
            href="/contact"
            className="group inline-flex h-14 items-center justify-center gap-3 bg-clay px-9 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-navy-ink transition-colors hover:bg-clay-soft"
          >
            Prendre rendez-vous
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <a
            href={`tel:${site.phones[0].replace(/\s/g, "")}`}
            className="inline-flex h-14 items-center justify-center gap-3 border border-cream/25 px-9 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-colors hover:border-cream hover:bg-cream hover:text-navy-ink"
          >
            <Phone className="size-4" /> {site.phones[0]}
          </a>
        </div>

        <a
          href={`mailto:${site.email}`}
          className="reveal mt-8 inline-flex items-center gap-2 font-sans text-sm text-cream/55 transition-colors hover:text-clay-soft"
        >
          <Mail className="size-4" /> {site.email}
        </a>
      </div>
    </section>
  );
}
