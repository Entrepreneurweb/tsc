import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, Scale, ShieldCheck } from "lucide-react";
import { Pattern } from "@/components/pattern";

const pillars = [
  { icon: Eye, title: "Transparence", desc: "Chaque étape est documentée et expliquée." },
  { icon: Scale, title: "Rigueur juridique", desc: "Un accompagnement exigeant, conforme au droit." },
  { icon: ShieldCheck, title: "Protection des droits", desc: "Votre propriété, sûre et légalement protégée." },
];

export function HomeIntro() {
  return (
    <section className="relative overflow-hidden bg-cream py-28 sm:py-36">
      <Pattern variant="cadastre" tone="navy" className="opacity-[0.07]" fade="center" />

      <div className="wrap relative grid items-center gap-20 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
        {/* Image composition */}
        <div className="reveal relative mx-auto w-full max-w-[540px] pb-16 pr-10 sm:pr-16 lg:mx-0">
          <div className="absolute left-6 top-6 h-[calc(100%-4rem)] w-[calc(100%-2.5rem)] border border-clay sm:w-[calc(100%-4rem)]" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/img/net/office.jpg"
              alt="Les bureaux du cabinet Terre Sure Conseils"
              fill
              sizes="(max-width:1024px) 90vw, 480px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
          </div>
          <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden border-[6px] border-cream shadow-2xl shadow-navy/25">
            <div className="relative aspect-[4/3]">
              <Image
                src="/img/net/documents.jpg"
                alt="Signature d'un acte foncier"
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -left-4 bottom-24 bg-navy px-6 py-5 text-cream shadow-xl shadow-navy/30 sm:-left-8">
            <div className="font-serif text-4xl leading-none text-gilded">10+</div>
            <div className="mt-2 font-sans text-[0.62rem] uppercase tracking-[0.2em] text-cream/70">
              Années
              <br />
              d&apos;expérience
            </div>
          </div>
        </div>

        {/* Text */}
        <div>
          <div className="reveal">
            <span className="label">Le cabinet</span>
            <h2 className="mt-6 font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.03] text-navy">
              Un cabinet agréé, au service de votre{" "}
              <span className="serif-i text-clay">sérénité foncière.</span>
            </h2>
            <p className="mt-7 font-sans text-[1.05rem] leading-relaxed text-ink-soft">
              Basé à N&apos;Djamena, dans le quartier Gassi, Terre Sure Conseils
              est agréé par l&apos;État tchadien. Nous mettons notre expertise au
              service des particuliers, des entreprises et des institutions, pour
              que chaque transaction repose sur des bases solides.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="reveal bg-paper p-6">
                <p.icon className="size-6 text-clay" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-lg text-navy">{p.title}</h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-stone">{p.desc}</p>
              </div>
            ))}
          </div>

          <Link
            href="/a-propos"
            className="group reveal mt-10 inline-flex items-center gap-4 font-sans text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-navy"
          >
            <span className="grid size-12 place-items-center rounded-full border border-navy/20 transition-all duration-300 group-hover:border-clay group-hover:bg-clay">
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
            Découvrir le cabinet
          </Link>
        </div>
      </div>
    </section>
  );
}
