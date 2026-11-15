import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { expertisePoints } from "@/lib/site";
import { Pattern } from "@/components/pattern";

export function Expertise() {
  return (
    <section className="relative overflow-hidden bg-paper py-28 sm:py-36">
      <Pattern variant="dots" tone="navy" className="opacity-50" fade="center" />

      <div className="wrap relative grid items-center gap-20 lg:grid-cols-2 lg:gap-24">
        {/* Image */}
        <div className="reveal relative mx-auto w-full max-w-[560px] pr-6 pb-6 sm:pr-10 sm:pb-10 lg:mx-0">
          <div className="absolute bottom-0 right-0 h-[88%] w-[88%] border border-clay" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/img/net/signing.jpg"
              alt="Vérification de documents fonciers"
              fill
              sizes="(max-width:1024px) 90vw, 520px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -left-3 bottom-16 flex items-center gap-4 bg-navy px-6 py-5 text-cream shadow-2xl shadow-navy/30 sm:-left-10">
            <BadgeCheck className="size-9 text-clay-soft" strokeWidth={1.3} />
            <div>
              <div className="font-serif text-xl leading-tight">Sécurité juridique</div>
              <div className="mt-1 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-cream/60">
                À chaque opération
              </div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <div className="reveal">
            <span className="label">Gestion foncière</span>
            <h2 className="mt-6 font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.03] text-navy">
              Transformer le risque juridique en{" "}
              <span className="serif-i text-clay">certitude.</span>
            </h2>
            <p className="mt-6 max-w-lg font-sans text-[1.05rem] leading-relaxed text-ink-soft">
              Les transactions foncières comportent des risques juridiques
              importants. Notre cabinet met en œuvre une expertise rigoureuse
              pour sécuriser chacune de vos opérations.
            </p>
          </div>

          <ul className="mt-10 border-t border-line">
            {expertisePoints.map((p, i) => (
              <li
                key={p}
                className="reveal group flex items-center gap-6 border-b border-line py-5 transition-colors"
              >
                <span className="font-serif text-lg text-clay">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-[1.3rem] leading-snug text-navy transition-transform duration-300 group-hover:translate-x-1">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
