import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe2, Radar, ShieldCheck, Eye } from "lucide-react";
import { Pattern } from "@/components/pattern";

const points = [
  { icon: Radar, title: "Suivi à distance", desc: "Nous suivons vos biens et vos démarches au Tchad, où que vous soyez." },
  { icon: ShieldCheck, title: "Sécurisation de vos biens", desc: "Vos titres et vos droits sont vérifiés et protégés." },
  { icon: Eye, title: "Transparence totale", desc: "Un interlocuteur de confiance qui vous rend compte à chaque étape." },
];

export function Diaspora() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-ink py-28 text-cream sm:py-36">
      <Image
        src="/img/net/acacia-dusk.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-ink via-navy-ink/85 to-navy-ink/40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-ink/80 via-transparent to-navy-ink/60" />
      <Pattern variant="dots" tone="cream" className="-z-10 opacity-40" fade="edges" />

      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="reveal">
          <span className="label">
            <Globe2 className="size-4" /> Diaspora
          </span>
          <h2 className="mt-6 font-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.02]">
            Où que vous soyez dans le monde,{" "}
            <span className="serif-i text-gilded">votre terre reste protégée.</span>
          </h2>
          <p className="mt-7 max-w-xl font-sans text-lg leading-relaxed text-cream/75">
            Nous assurons le suivi et la sécurisation de vos biens fonciers au
            Tchad. Un interlocuteur de confiance pour gérer vos projets à
            distance, en toute transparence.
          </p>
          <Link
            href="/contact"
            className="group mt-10 inline-flex h-14 items-center gap-3 bg-clay px-8 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-navy-ink transition-colors hover:bg-clay-soft"
          >
            Nous contacter depuis l&apos;étranger
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="reveal border border-cream/15 bg-navy-ink/45 p-2 backdrop-blur-xl">
          <div className="border border-cream/10 p-6 sm:p-9">
            <span className="font-sans text-[0.68rem] uppercase tracking-[0.24em] text-cream/50">
              Notre engagement
            </span>
            <ul className="mt-4 divide-y divide-cream/10">
              {points.map((p) => (
                <li key={p.title} className="flex gap-5 py-6 first:pt-4 last:pb-0">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-clay/40 text-clay-soft">
                    <p.icon className="size-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-cream">{p.title}</h3>
                    <p className="mt-1.5 font-sans text-sm leading-relaxed text-cream/65">{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
