import Image from "next/image";
import { Quote } from "lucide-react";
import { site } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { StatsBand } from "@/components/sections/stats-band";

export function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream py-28 sm:py-36">
        <Pattern variant="cadastre" tone="navy" className="opacity-[0.06]" fade="center" />

        <div className="wrap relative">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div className="reveal">
              <span className="label">Qui sommes-nous</span>
              <h2 className="mt-6 font-serif text-[clamp(2.1rem,4.4vw,3.7rem)] leading-[1.03] text-navy">
                Un cabinet agréé, engagé pour la{" "}
                <span className="serif-i text-clay">transparence</span> et la
                protection des droits de propriété.
              </h2>
            </div>
            <div className="reveal space-y-5 font-sans text-[1.05rem] leading-relaxed text-ink-soft lg:pt-16">
              <p>
                Terre Sure Conseils est un cabinet agréé par l&apos;État tchadien,
                basé à N&apos;Djamena, dans le quartier Gassi. Nous mettons notre
                expertise au service des particuliers, des entreprises et des
                institutions.
              </p>
              <p>
                Engagés pour la transparence et la protection des droits de
                propriété, nous garantissons un accompagnement rigoureux à chaque
                étape de vos démarches foncières : expertise, conseil foncier et
                domanial, suivi des documents cadastraux.
              </p>
            </div>
          </div>

          {/* Wide image with tagline */}
          <div className="reveal relative mt-20 aspect-[16/10] overflow-hidden sm:aspect-[21/9]">
            <Image
              src="/img/net/office.jpg"
              alt="Les bureaux de Terre Sure Conseils"
              fill
              sizes="(max-width:1320px) 100vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-ink/90 via-navy-ink/50 to-transparent" />
            <div className="absolute inset-0 flex items-end p-7 sm:items-center sm:p-14">
              <figure className="max-w-lg text-cream">
                <Quote className="size-9 text-clay sm:size-11" strokeWidth={1.2} />
                <blockquote className="mt-4 font-serif text-[clamp(1.5rem,3.2vw,2.6rem)] italic leading-tight">
                  {site.tagline}
                </blockquote>
                <figcaption className="mt-5 font-sans text-[0.7rem] uppercase tracking-[0.24em] text-clay-soft">
                  La devise du cabinet
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <StatsBand />
    </>
  );
}
