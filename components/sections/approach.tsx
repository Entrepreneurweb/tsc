import { Search, UserCheck, Lock } from "lucide-react";
import { approach } from "@/lib/site";
import { Pattern } from "@/components/pattern";
import { SectionHead } from "@/components/section-head";

const icons = [Search, UserCheck, Lock];

export function Approach() {
  return (
    <section className="relative overflow-hidden bg-sand py-28 sm:py-36">
      <Pattern variant="topo" tone="navy" className="opacity-[0.06]" />

      <div className="wrap relative">
        <SectionHead
          label="Notre méthode"
          title={
            <>
              Une approche en trois temps,{" "}
              <span className="serif-i text-clay">sans zone d&apos;ombre.</span>
            </>
          }
          intro="De l'analyse de votre dossier jusqu'à la sécurisation finale, vous savez à chaque instant où en est votre démarche."
        />

        <ol className="relative mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
          {/* connecting line */}
          <span className="absolute left-8 top-8 hidden h-px w-[calc(100%-4rem)] bg-gradient-to-r from-clay via-clay/60 to-clay/10 md:block" />
          <span className="absolute bottom-4 left-8 top-8 w-px bg-gradient-to-b from-clay via-clay/60 to-clay/10 md:hidden" />

          {approach.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.n} className="reveal relative pl-24 md:pl-0">
                <span className="absolute left-0 top-0 grid size-16 place-items-center rounded-full border border-clay bg-navy text-clay-soft shadow-lg shadow-navy/20 md:relative">
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <div className="md:mt-10">
                  <span className="font-serif text-6xl leading-none text-clay/35">{step.n}</span>
                  <h3 className="mt-3 font-serif text-[1.65rem] text-navy">{step.title}</h3>
                  <p className="mt-3 max-w-xs font-sans leading-relaxed text-ink-soft">{step.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
