import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Pattern } from "@/components/pattern";
import { PerspectiveGrid } from "@/components/perspective-grid";
import { Seal } from "@/components/seal";
import { founder } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-ink text-cream">
      {/* Cinematic background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/img/net/hero-savanna.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="animate-kenburns object-cover object-[60%_60%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-ink via-navy-ink/88 to-navy-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-ink via-transparent to-navy-ink/70" />
        <Pattern variant="topo" tone="gold" className="opacity-[0.09]" />
      </div>
      <PerspectiveGrid className="absolute inset-x-0 bottom-0 -z-10 h-[42%] w-full text-clay/30" />

      <div className="wrap grid items-center gap-14 pt-36 pb-36 sm:pb-40 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 lg:pt-36 lg:pb-36">
        {/* Text */}
        <div>
          <span className="label animate-rise">Cabinet foncier agréé · N&apos;Djamena</span>

          <h1 className="mt-6 animate-rise font-serif text-[clamp(2.6rem,5.8vw,5.2rem)] leading-[0.96] [animation-delay:120ms]">
            Votre patrimoine foncier,{" "}
            <span className="serif-i text-gilded">entre de sûres mains.</span>
          </h1>

          <p className="mt-7 max-w-xl animate-rise font-sans text-[1.06rem] leading-relaxed text-cream/75 [animation-delay:240ms] sm:text-lg">
            Expertise, conseil foncier, domanial et suivi des documents
            cadastraux. Terre Sure Conseils sécurise, valorise et transmet votre
            patrimoine au Tchad — avec la rigueur d&apos;un cabinet agréé.
          </p>

          <div className="mt-9 flex animate-rise flex-col gap-4 [animation-delay:360ms] xs:flex-row xs:items-center">
            <Link
              href="/contact"
              className="group inline-flex h-14 items-center justify-center gap-3 bg-clay px-8 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-navy-ink transition-colors duration-300 hover:bg-clay-soft"
            >
              Prendre rendez-vous
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex h-14 items-center justify-center gap-3 border border-cream/30 px-8 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-navy-ink"
            >
              Nos expertises
            </Link>
          </div>
        </div>

        {/* Founder portrait */}
        <figure className="relative mx-auto w-full max-w-[420px] animate-rise lg:max-w-[370px] xl:max-w-[390px] pr-5 pb-5 [animation-delay:300ms] sm:pr-7 sm:pb-7 lg:ml-auto lg:mr-0">
          <div className="absolute bottom-0 right-0 h-[92%] w-[92%] border border-clay/70" />
          <div className="relative aspect-[4/5] overflow-hidden bg-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
            <Image
              src={founder.photo}
              alt={founder.name ? `${founder.name}, ${founder.role} de Terre Sure Conseils` : "Le fondateur de Terre Sure Conseils"}
              fill
              priority
              sizes="(max-width:1024px) 90vw, 420px"
              className="object-cover object-[45%_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-ink via-navy-ink/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
              <span className="font-sans text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-clay-soft">
                {founder.role}
              </span>
              <p className="mt-2 font-serif text-2xl leading-tight text-cream sm:text-[1.7rem]">
                {founder.name || "Terre Sure Conseils"}
              </p>
            </figcaption>
          </div>
          <div className="absolute -left-6 -top-6 rounded-full bg-navy-ink/90 p-1.5 shadow-xl backdrop-blur sm:-left-10 sm:-top-8">
            <Seal className="w-24 text-clay-soft sm:w-32" />
          </div>
        </figure>
      </div>
    </section>
  );
}
