import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  TrendingUp,
  Handshake,
  Map,
  GraduationCap,
  Building2,
  KeyRound,
  Landmark,
  Leaf,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { SectionHead } from "@/components/section-head";

export const serviceIcons: Record<string, LucideIcon> = {
  ShieldCheck,
  TrendingUp,
  Handshake,
  Map,
  GraduationCap,
  Building2,
  KeyRound,
  Landmark,
  Leaf,
};

export function Services() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-cream sm:py-36">
      <Pattern variant="topo" tone="gold" className="opacity-[0.08]" />
      <div className="pointer-events-none absolute -left-40 top-20 size-[36rem] rounded-full bg-clay/10 blur-[120px]" />

      <div className="wrap relative">
        <SectionHead
          dark
          label="Nos expertises"
          title={
            <>
              Neuf métiers, une seule exigence&nbsp;:{" "}
              <span className="serif-i text-gilded">la sécurité de votre foncier.</span>
            </>
          }
          intro="Du conseil à la transaction, de l'aménagement au financement : une gamme complète de prestations pour sécuriser, valoriser et développer votre patrimoine et vos projets."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="reveal group relative isolate flex min-h-[340px] flex-col justify-between overflow-hidden border border-cream/10 p-7 sm:min-h-[380px] sm:p-8"
              >
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="-z-10 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink via-navy-ink/75 to-navy-ink/30 transition-opacity duration-500 group-hover:opacity-90" />

                <div className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center border border-clay/50 bg-navy-ink/50 text-clay-soft backdrop-blur-sm transition-colors duration-300 group-hover:bg-clay group-hover:text-navy-ink">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </span>
                  <span className="font-serif text-5xl leading-none text-cream/25 transition-colors duration-300 group-hover:text-clay-soft/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-[1.75rem] leading-tight text-cream sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-md font-sans text-[0.95rem] leading-relaxed text-cream/70">
                    {s.desc}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 font-sans text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-clay-soft">
                    En savoir plus
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-clay transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
